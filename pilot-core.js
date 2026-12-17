"use strict";
const Pilot=(()=>{
 const districts=["중원구","수정구","분당구"],categories=["철물·공구","전기자재","배관자재","산업안전"],modes=["퀵배송","화물","택배","직접수령","직접배송"];
 const candHeader="name,district,category,address,phone,source,checked_date";
 const stockHeader="sku,barcode,name,spec,unit,available_qty,sale_price_vat_included,updated_at";
 function parseCSV(input,header,limit=1000){
  if(typeof input!=="string"||input.length>1000000)throw Error("파일 크기 제한: 1MB");
  const rows=[];let row=[],field="",quoted=false,closed=false;
  input=input.replace(/^\uFEFF/,"");
  for(let i=0;i<input.length;i++){const c=input[i];
   if(quoted){if(c==='"'&&input[i+1]==='"'){field+='"';i++}else if(c==='"'){quoted=false;closed=true}else field+=c;continue}
   if(c==='"'){if(field||closed)throw Error("CSV 따옴표 형식 오류");quoted=true;continue}
   if(c===","||c==="\n"||c==="\r"){row.push(field);field="";closed=false;if(c!==","){if(c==="\r"&&input[i+1]==="\n")i++;if(row.some(v=>v!==""))rows.push(row);row=[]}continue}
   if(closed)throw Error("CSV 따옴표 뒤 형식 오류");field+=c;
  }
  if(quoted)throw Error("CSV 따옴표가 닫히지 않았습니다.");if(field||row.length||closed){row.push(field);if(row.some(v=>v!==""))rows.push(row)}
  if(!rows.length||rows.shift().join(",")!==header)throw Error("CSV 헤더가 지정 양식과 다릅니다.");
  if(!rows.length||rows.length>limit)throw Error("CSV 데이터 행 수를 확인하세요.");
  const keys=header.split(",");return rows.map((r,i)=>{if(r.length!==keys.length||r.some(v=>v.length>300))throw Error((i+2)+"행: 열 수 또는 길이 오류");return Object.fromEntries(keys.map((k,j)=>[k,r[j].trim()]))});
 }
 function candidates(input){return parseCSV(input,candHeader,100).map((r,i)=>{if(!r.name||!districts.includes(r.district)||!categories.includes(r.category)||!r.address||!r.source||!/^\d{4}-\d{2}-\d{2}$/.test(r.checked_date))throw Error((i+2)+"행: 후보 필수 정보 오류");return r})}
 const integer=(s,max)=>/^\d+$/.test(s)&&Number.isSafeInteger(Number(s))&&Number(s)<=max;
 function stock(input,now=Date.now()){const seen=new Set();return parseCSV(input,stockHeader).map((r,i)=>{
  if(!r.sku||!r.name||!r.spec||!r.unit||seen.has(r.sku)||!integer(r.available_qty,999999)||!integer(r.sale_price_vat_included,100000000)||Number(r.sale_price_vat_included)<=0||!/^(?:\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2}))$/.test(r.updated_at)||!Number.isFinite(Date.parse(r.updated_at))||Date.parse(r.updated_at)>now+300000)throw Error((i+2)+"행: 상품코드 중복, 필수값, 수량·가격 또는 갱신시각 오류");
  seen.add(r.sku);return {...r,available_qty:Number(r.available_qty),sale_price_vat_included:Number(r.sale_price_vat_included)};
 })}
 const fresh=(p,now=Date.now())=>now-Date.parse(p.updated_at)<=86400000&&Date.parse(p.updated_at)<=now+300000;
 const eligible=s=>Boolean(s.demo===true&&s.settings?.owner&&s.settings?.scope&&s.settings?.ref&&s.settings?.pos&&s.settings?.connection==="csv"&&s.settings?.modes?.length&&s.settings.modes.every(m=>modes.includes(m)));
 function search(stores,{query="",mode="",qty=1,now=Date.now()}={}){if(!Number.isSafeInteger(qty)||qty<1||qty>999999)return [];const q=query.trim().toLowerCase();
 return stores.filter(s=>eligible(s)&&(!mode||s.settings.modes.includes(mode))).flatMap(s=>(s.stock||[]).filter(p=>fresh(p,now)&&p.available_qty>=qty&&[p.sku,p.barcode,p.name,p.spec].join(" ").toLowerCase().includes(q)).map(p=>({store:s.name,storeId:s.id,qty,product:p,modes:s.settings.modes,note:s.settings.note,total:p.sale_price_vat_included*qty}))).sort((a,b)=>a.total-b.total)}
 function example(now=Date.now()){const t=new Date(now).toISOString();return stockHeader+"\nDEMO-A,,앙카볼트,M8,개,50,1100,"+t+"\nDEMO-E,,전선,2.5SQ,롤,10,44000,"+t+"\nDEMO-P,,볼밸브,15A,개,20,7700,"+t+"\n"}
 return {districts,categories,modes,candHeader,stockHeader,candidates,stock,fresh,eligible,search,example};
})();
if(typeof module!=="undefined")module.exports=Pilot;
