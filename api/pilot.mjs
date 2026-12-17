import {neon} from "@neondatabase/serverless";
import {createHash, randomBytes, scrypt, timingSafeEqual} from "node:crypto";
import {promisify} from "node:util";
const derive=promisify(scrypt);
const COOKIE="__Host-kpilot";
const categories=["철물·공구","전기자재","배관·건축자재","산업안전용품","소방·시설관리","제조·기타"];
const districts=["성남 중원구","성남 수정구","성남 분당구","성남 외 지역"];
const deliveries=["퀵배송","화물","택배","매장 수령","직접 배송","협의 필요"];
const hash=s=>createHash("sha256").update(s).digest("hex");
const random=()=>randomBytes(32).toString("base64url");
const secretEq=(a,b)=>timingSafeEqual(Buffer.from(hash(a)),Buffer.from(hash(b)));
const configured=()=>Boolean(process.env.DATABASE_URL);
const active=()=>configured()&&process.env.PILOT_REGISTRATION_ENABLED==="true"&&Boolean(process.env.PILOT_PRIVACY_CONTACT);
const db=()=>neon(process.env.DATABASE_URL);
const answer=(data,status=200,cookie)=>new Response(JSON.stringify(data),{status,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff",...(cookie?{"Set-Cookie":cookie}:{})}});
const fail=(message,status=400)=>answer({ok:false,message},status);
const cookie=t=>COOKIE+"="+t+"; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=604800";
const expire=()=>COOKIE+"=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0";
function sessionToken(req){const p=(req.headers.get("cookie")||"").split(";").map(x=>x.trim()).find(x=>x.startsWith(COOKIE+"="));return p?.slice(COOKIE.length+1)||""}
const authorized=(req)=>{const key=process.env.PILOT_ADMIN_TOKEN||"",given=(req.headers.get("authorization")||"").replace(/^Bearer /,"");return key.length>=32&&given.length<=256&&secretEq(given,key)};
function checkedOrigin(req){const origin=req.headers.get("origin");return origin===new URL(req.url).origin&&req.headers.get("sec-fetch-site")!=="cross-site"}
const text=(v,max)=>typeof v==="string"&&v.trim().length<=max&&!/[\x00-\x1f\x7f]/.test(v)?v.trim():"";
const email=v=>{const x=text(v,254).toLowerCase();return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x)?x:""};
const goodPassword=v=>typeof v==="string"&&v.length>=12&&v.length<=128&&Buffer.byteLength(v,"utf8")<=512;
export function validateJoin(v){const a={email:email(v.email),shop:text(v.shop,100),district:text(v.district,30),category:text(v.category,30),pos:text(v.pos,100),shipping:Array.isArray(v.shipping)?[...new Set(v.shipping)]:[],code:text(v.code,60),consent:v.consent===true};
 if(!a.email||!a.shop||!districts.includes(a.district)||!categories.includes(a.category)||!a.shipping.length||a.shipping.length>6||!a.shipping.every(x=>deliveries.includes(x))||!/^[-_A-Za-z0-9]{43}$/.test(a.code)||!a.consent||!goodPassword(v.password))throw new Error("필수 정보, 초대코드, 비밀번호(12자 이상), 자료 처리 확인을 다시 확인하세요.");
 return a;
}
export async function passwordHash(password){const salt=randomBytes(16).toString("hex"),digest=await derive(password,salt,64,{N:32768,r:8,p:1,maxmem:64*1024*1024});return salt+":"+digest.toString("hex")}
export async function matchPassword(password,stored){if(!goodPassword(password)||typeof stored!=="string"||!/^([a-f0-9]{32}):([a-f0-9]{128})$/.test(stored))return false;const [salt,want]=stored.split(":");const have=await derive(password,salt,64,{N:32768,r:8,p:1,maxmem:64*1024*1024});return timingSafeEqual(have,Buffer.from(want,"hex"))}
async function initialize(sql){
 await sql.transaction([
  sql`CREATE TABLE IF NOT EXISTS km_pilot_invite (code_hash text PRIMARY KEY, created_at timestamptz DEFAULT now(), expires_at timestamptz NOT NULL, used_at timestamptz, revoked_at timestamptz)`,
  sql`CREATE TABLE IF NOT EXISTS km_pilot_seller (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), email text UNIQUE NOT NULL, pw_hash text NOT NULL, shop text NOT NULL, district text NOT NULL, category text NOT NULL, pos text NOT NULL, shipping text[] NOT NULL, state text DEFAULT 'pending' CHECK (state IN ('pending','approved','suspended')), consent_version text NOT NULL, consent_at timestamptz DEFAULT now(), created_at timestamptz DEFAULT now(), reviewed_at timestamptz)`,
  sql`CREATE TABLE IF NOT EXISTS km_pilot_session (token_hash text PRIMARY KEY, seller_id uuid NOT NULL REFERENCES km_pilot_seller(id) ON DELETE CASCADE, expires_at timestamptz NOT NULL)`,
  sql`CREATE TABLE IF NOT EXISTS km_pilot_rate (key_hash text PRIMARY KEY, window_start timestamptz NOT NULL, hits integer NOT NULL)`
 ]);
}
async function throttle(sql,scope,key,max){
 const rows=await sql`WITH counter AS (INSERT INTO km_pilot_rate(key_hash,window_start,hits) VALUES (${hash(scope+":"+key)},now(),1) ON CONFLICT(key_hash) DO UPDATE SET hits=CASE WHEN km_pilot_rate.window_start < now()-interval '15 minutes' THEN 1 ELSE km_pilot_rate.hits+1 END,window_start=CASE WHEN km_pilot_rate.window_start < now()-interval '15 minutes' THEN now() ELSE km_pilot_rate.window_start END RETURNING hits) SELECT hits FROM counter`;
 return Number(rows[0].hits)<=max
}
async function getSeller(sql,req){const tok=sessionToken(req);if(!/^[-_A-Za-z0-9]{43}$/.test(tok))return null;const rows=await sql`SELECT p.id,p.email,p.shop,p.district,p.category,p.pos,p.shipping,p.state,p.created_at FROM km_pilot_session s JOIN km_pilot_seller p ON p.id=s.seller_id WHERE s.token_hash=${hash(tok)} AND s.expires_at>now()`;return rows[0]||null}
async function startSession(sql,id){const tok=random();await sql`INSERT INTO km_pilot_session(token_hash,seller_id,expires_at) VALUES(${hash(tok)},${id},now()+interval '7 days')`;return cookie(tok)}
export async function GET(req){
 const u=new URL(req.url),action=u.searchParams.get("action")||"status";
 try {
 if(action==="status"){let ready=false;if(active()){const x=await db()`SELECT to_regclass('public.km_pilot_seller') IS NOT NULL AND to_regclass('public.km_pilot_session') IS NOT NULL AND to_regclass('public.km_pilot_invite') IS NOT NULL AND to_regclass('public.km_pilot_rate') IS NOT NULL AS initialized`;ready=x[0]?.initialized===true}return answer({ready,contact:ready?process.env.PILOT_PRIVACY_CONTACT:"",adminReady:configured()&&Boolean(process.env.PILOT_ADMIN_TOKEN)})}
 if(action==="me"){if(!configured())return answer({seller:null});return answer({seller:await getSeller(db(),req)})}
 if(action==="admin-list"){if(!authorized(req))return fail("관리자 인증이 필요합니다.",401);if(!configured())return fail("DB 연결 준비 중입니다.",503);const rows=await db()`SELECT id,email,shop,district,category,pos,shipping,state,created_at,reviewed_at FROM km_pilot_seller ORDER BY created_at DESC LIMIT 100`;return answer({ok:true,sellers:rows})}
 return fail("지원하지 않는 요청입니다.",404)
 }catch{return fail("서비스 준비 또는 일시적 오류입니다. 잠시 뒤 다시 시도해 주세요.",503)}
}
export async function POST(req){
 if(!checkedOrigin(req))return fail("허용되지 않은 요청입니다.",403);
 if(!configured())return fail("실제 접수 시스템 준비 중입니다. 개인정보를 입력하지 마세요.",503);
 if(!/^application\/json(?:;|$)/i.test(req.headers.get("content-type")||""))return fail("요청 형식 오류",415);
 let v;try{const raw=await req.text();if(raw.length>12000)return fail("요청이 너무 큽니다.",413);v=JSON.parse(raw);if(!v||typeof v!=="object"||Array.isArray(v))return fail("요청 형식 오류")}catch{return fail("요청 형식 오류")}
 const action=v.action,sql=db();
 try{
  if(action?.startsWith("admin-")){
   if(!authorized(req))return fail("관리자 인증이 필요합니다.",401);
   if(action==="admin-init"){await initialize(sql);return answer({ok:true})}
   if(action==="admin-invite"){const code=random();await sql`INSERT INTO km_pilot_invite(code_hash,expires_at) VALUES(${hash(code)},now()+interval '7 days')`;return answer({ok:true,code})}
   if(action==="admin-review"){if(!/^[a-f0-9-]{36}$/i.test(v.id||"")||!["approved","suspended"].includes(v.state))return fail("승인 또는 중지 대상이 올바르지 않습니다.");const rows=await sql`WITH reviewed AS (UPDATE km_pilot_seller SET state=${v.state},reviewed_at=now() WHERE id=${v.id} RETURNING id,state), revoked AS (DELETE FROM km_pilot_session WHERE seller_id IN (SELECT id FROM reviewed WHERE state='suspended')) SELECT id FROM reviewed`;return rows.length?answer({ok:true}):fail("대상 없음",404)}
   return fail("지원하지 않는 관리자 요청입니다.",404)
  }
  if(action==="logout"){const tok=sessionToken(req);if(tok)await sql`DELETE FROM km_pilot_session WHERE token_hash=${hash(tok)}`;return answer({ok:true},200,expire())}
  if(!active())return fail("실제 접수 준비 중입니다. 실제 정보는 입력하지 마세요.",503);
  if(action==="join"){
   let a;try{a=validateJoin(v)}catch(e){return fail(e.message)}
   const ip=req.headers.get("x-vercel-forwarded-for")||"unknown";
   if(!await throttle(sql,"join-ip",ip,12)||!await throttle(sql,"join-invite",a.code,4))return fail("시도 횟수가 많습니다. 15분 후 다시 시도해 주세요.",429);
   const digest=await passwordHash(v.password);
   try{const rows=await sql`WITH claim AS (UPDATE km_pilot_invite SET used_at=now() WHERE code_hash=${hash(a.code)} AND used_at IS NULL AND revoked_at IS NULL AND expires_at>now() RETURNING code_hash) INSERT INTO km_pilot_seller(email,pw_hash,shop,district,category,pos,shipping,consent_version) SELECT ${a.email},${digest},${a.shop},${a.district},${a.category},${a.pos},${a.shipping}::text[],'pilot-v1' FROM claim RETURNING id`;
   if(!rows.length)return fail("가입 정보를 확인할 수 없습니다. 초대코드 만료·사용 여부를 대표님에게 확인해 주세요.",400);
   return answer({ok:true,message:"입점 신청 접수 완료. 승인 심사 중입니다."},201,await startSession(sql,rows[0].id));
   }catch(e){if(e.code==="23505")return fail("가입 정보를 확인할 수 없습니다. 이미 가입했다면 로그인해 주세요.");throw e}
  }
  if(action==="login"){
   const e=email(v.email);if(!e||!goodPassword(v.password))return fail("이메일과 비밀번호를 확인하세요.",401);
   const ip=req.headers.get("x-vercel-forwarded-for")||"unknown";
   if(!await throttle(sql,"login-ip",ip,25)||!await throttle(sql,"login-email",e,8))return fail("시도 횟수가 많습니다. 15분 후 다시 시도해 주세요.",429);
   const rows=await sql`SELECT id,pw_hash,state FROM km_pilot_seller WHERE email=${e}`;
   const item=rows[0];const dummy="0".repeat(32)+":"+"0".repeat(128);const good=await matchPassword(v.password,item?.pw_hash||dummy);if(!item||!good||item.state==="suspended")return fail("로그인 정보를 확인해 주세요. 신청이 중지된 경우 대표님에게 문의해 주세요.",401);
   return answer({ok:true},200,await startSession(sql,item.id))
  }
  return fail("지원하지 않는 요청입니다.",404)
 }catch{return fail("저장 또는 인증 서비스가 아직 준비되지 않았거나 일시적 오류가 있습니다. 다시 시도해 주세요.",503)}
}
