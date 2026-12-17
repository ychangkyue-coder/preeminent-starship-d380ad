const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
(async()=>{
 // DB provider를 연결하지 않고 순수 validation/crypto/disabled-state 검사. SQL 실행 검증은 별도 통합 환경 필요.
 const src=fs.readFileSync(path.join(__dirname,"../api/pilot.mjs"),"utf8").replace('import {neon} from "@neondatabase/serverless";','const neon=()=>{throw Error("unexpected DB access")};');
 const api=await import("data:text/javascript;base64,"+Buffer.from(src).toString("base64"));
 const good={email:"SHOP@example.test",shop:"가명 사업장",district:"성남 중원구",category:"철물·공구",pos:"가상 POS",shipping:["퀵배송","택배","퀵배송"],code:"a".repeat(43),password:"longpassword123!",consent:true};
 assert.equal(api.validateJoin(good).email,"shop@example.test");assert.equal(api.validateJoin(good).shipping.length,2);
 for(const x of [{consent:false},{password:"short"},{code:"123"},{shipping:["미확인"]},{email:"invalid"},{district:"다른 지역"}]) assert.throws(()=>api.validateJoin({...good,...x}));
 const h=await api.passwordHash(good.password);assert.equal(await api.matchPassword(good.password,h),true);assert.equal(await api.matchPassword("wrong-password-123",h),false);assert.notEqual(await api.passwordHash(good.password),h);
 const disabled=await api.GET(new Request("https://example.test/api/pilot?action=status"));assert.equal((await disabled.json()).ready,false);assert.equal(disabled.headers.get("cache-control"),"no-store");
 const rejected=await api.POST(new Request("https://example.test/api/pilot",{method:"POST",headers:{origin:"https://other.test","content-type":"application/json"},body:"{}"}));assert.equal(rejected.status,403);
 const unconfigured=await api.POST(new Request("https://example.test/api/pilot",{method:"POST",headers:{origin:"https://example.test","content-type":"application/json"},body:"{}"}));assert.equal(unconfigured.status,503);
 const html=fs.readFileSync(path.join(__dirname,"../account.html"),"utf8");assert.match(html,/id="auth-ready" hidden/);assert.match(html,/autocomplete="new-password"/);
 console.log("PASS: registration validation, salt/hash/password verification, disabled gate, cross-origin rejection, no-store, hidden form");
})().catch(e=>{console.error(e);process.exit(1)});
