"use strict";
const SupplierImport=(()=>{
 const fields={sku:"상품코드",barcode:"바코드 (선택)",name:"상품명",spec:"규격",unit:"판매 단위",qty:"판매 가능 수량",price:"판매가 (부가세 포함 원)"};
 const aliases={sku:["sku","상품코드","품목코드","품번","품목번호","제품코드","product_code"],barcode:["barcode","바코드","상품바코드"],name:["name","상품명","품목명","제품명","product_name"],spec:["spec","규격","사이즈"],unit:["unit","단위","판매단위"],qty:["available_qty","판매가능수량","가용재고","재고수량","현재고","재고","수량"],price:["sale_price_vat_included","판매가부가세포함","판매가vat포함","판매가","소매가","판매단가","sale_price_krw"]};
 const required=Object.keys(fields).filter(k=>k!=="barcode");
 const norm=x=>String(x).toLowerCase().replace(/[\s()·_-]/g,"");
 function parse(text){
  if(typeof text!=="string"||text.length>1000000)throw Error("파일 크기 제한은 1MB입니다.");
  text=text.replace(/^\uFEFF/,"");const rows=[];let row=[],v="",quoted=false,closed=false;
  function end(){row.push(v);v="";closed=false}
  for(let i=0;i<text.length;i++){const c=text[i];
   if(quoted){if(c==='"'&&text[i+1]==='"'){v+='"';i++}else if(c==='"'){quoted=false;closed=true}else v+=c;continue}
   if(c==='"'){if(v||closed)throw Error("CSV 따옴표 형식 오류");quoted=true;continue}
   if(c===","||c==="\r"||c==="\n"){end();if(c!==","){if(c==="\r"&&text[i+1]==="\n")i++;if(row.some(x=>x.trim()))rows.push(row);row=[]}continue}
   if(closed)throw Error("CSV 따옴표 뒤 형식 오류");v+=c;
  }
  if(quoted)throw Error("CSV 따옴표가 닫히지 않았습니다.");if(v||row.length||closed){end();if(row.some(x=>x.trim()))rows.push(row)}
  if(rows.length<2||rows.length>1001)throw Error("CSV는 제목 행과 상품 1~1,000개가 필요합니다.");
  const headers=rows.shift().map(x=>x.trim());if(headers.length>100||headers.some(x=>!x||x.length>160)||new Set(headers.map(norm)).size!==headers.length)throw Error("중복·빈 열 이름 또는 너무 많은 열이 있습니다.");
  if(headers.some(h=>/매입가|매입단가|원가|고객|거래처|카드|비밀번호|password|secret|api.?key|cost_price|customer|purchase_price/i.test(h)))throw Error("원가·고객·거래처·인증정보로 보이는 열이 있습니다. 해당 열을 제거한 CSV를 사용하세요.");
  if(rows.some(r=>r.length!==headers.length||r.some(x=>x.length>300)))throw Error("CSV의 열 수 또는 값 길이를 확인하세요.");
  return {headers,rows}
 }
 function guess(headers){return Object.fromEntries(Object.keys(fields).map(k=>[k,headers.findIndex(h=>aliases[k].some(a=>norm(a)===norm(h)))]))}
 function int(value,max,min){const s=String(value??"").trim().replace(/^(\d{1,3})(,\d{3})+$/,m=>m.replace(/,/g,""));if(!/^\d+$/.test(s)||!Number.isSafeInteger(Number(s))||Number(s)<min||Number(s)>max)throw Error("수량 또는 판매가가 올바른 정수 범위가 아닙니다.");return Number(s)}
 function row(raw){const p={};for(const [k,max] of Object.entries({sku:100,barcode:100,name:160,spec:120,unit:30})){p[k]=String(raw[k]??"").trim();if((k!=="barcode"&&!p[k])||p[k].length>max||/[\x00-\x1f]/.test(p[k]))throw Error(fields[k]+"을(를) 확인해 주세요.")}p.qty=int(raw.qty,999999,0);p.price=int(raw.price,100000000,1);return p}
 function convert(data,map){const indices=Object.keys(fields).map(k=>map[k]);if(required.some(k=>!Number.isInteger(map[k])||map[k]<0||map[k]>=data.headers.length)||indices.some(v=>!Number.isInteger(v)||v< -1||v>=data.headers.length)||new Set(indices.filter(i=>i>=0)).size!==indices.filter(i=>i>=0).length)throw Error("필수 열 6개를 서로 다른 파일 열과 연결하세요.");
  const seen=new Set();return data.rows.map((r,i)=>{try{const p=row(Object.fromEntries(Object.keys(fields).map(k=>[k,map[k]<0?"":r[map[k]]])));if(seen.has(p.sku))throw Error("상품코드가 중복되었습니다.");seen.add(p.sku);return p}catch(e){throw Error((i+2)+"행: "+e.message)}})}
 function merge(old,add){const values=new Map(old.map(p=>[p.sku,p]));add.forEach(p=>values.set(p.sku,p));if(values.size>1000)throw Error("상품은 한 번에 최대 1,000개까지 준비할 수 있습니다.");return [...values.values()]}
 return {fields,required,parse,guess,row,convert,merge};
})();
if(typeof module!=="undefined")module.exports=SupplierImport;
if(typeof document!=="undefined")(()=>{
 const $=id=>document.getElementById(id), U=SupplierImport;let shop=null,stock=[],parsed=null,editing=null,stage=1;
 const status=(id,msg,err=false)=>{const el=$(id);el.textContent=msg;el.classList.toggle("error",err)};
 function go(n){stage=n;for(let i=1;i<=3;i++){ $("stage-"+i).hidden=i!==n;const s=$("step-"+i);if(i===n)s.setAttribute("aria-current","step");else s.removeAttribute("aria-current")}if(n===3){$("summary").textContent=[shop.store,shop.district,shop.category,"상품 관리: "+shop.pos+(shop.software?" ("+shop.software+")":""),"출고: "+shop.shipping.join(", "),"공유 의향: "+shop.willingness,"상품 "+stock.length+"개",...(stock.some(p=>p.sku.startsWith("DEMO-"))?["※ 예시 상품 포함 — 실제 재고로 사용하지 마세요."]:[]),"※ 접수·연동·계약 미완료"].join("\n");$("final-check").checked=false;$("download").disabled=true;status("save-status","")} $("stage-"+n).querySelector("h2").focus();window.scrollTo({top:0,behavior:"instant"})}
 function download(content,filename,type){const url=URL.createObjectURL(new Blob([type.startsWith("text")?"\uFEFF":"",content],{type}));const a=document.createElement("a");a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}
 $("shop-form").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.currentTarget),shipping=f.getAll("ship");if(!shipping.length){status("shop-status","출고 방식 또는 협의 필요를 선택해 주세요.",true);return}if(!String(f.get("store")).trim()){status("shop-status","매장명을 입력해 주세요.",true);return}shop={store:String(f.get("store")).trim(),district:f.get("district"),category:f.get("category"),pos:f.get("pos"),software:String(f.get("software")).trim(),shipping,willingness:f.get("willingness")};status("shop-status","");go(2)});
 function render(){ $("stock-count").textContent="준비한 상품 "+stock.length+"개";$("stock-table").hidden=!stock.length;const body=$("stock-body");body.replaceChildren();
  for(const p of stock){const tr=document.createElement("tr");for(const s of [p.sku,p.name+" · "+p.spec,p.unit,p.qty.toLocaleString("ko-KR"),p.price.toLocaleString("ko-KR")]){const td=document.createElement("td");td.textContent=s;tr.append(td)}const td=document.createElement("td"),edit=document.createElement("button"),del=document.createElement("button");for(const [b,t] of [[edit,"수정"],[del,"삭제"]]){b.type="button";b.className="text-button";b.textContent=t;b.setAttribute("aria-label",p.sku+" "+t)}edit.addEventListener("click",()=>{editing=p.sku;const f=$("manual-form");for(const k of Object.keys(U.fields))f.elements[k].value=p[k];$("manual-save").textContent="수정 저장";$("manual-cancel").hidden=false;f.elements.sku.focus()});del.addEventListener("click",()=>{stock=stock.filter(x=>x.sku!==p.sku);if(editing===p.sku)resetManual();render()});td.append(edit,del);tr.append(td);body.append(tr)}
 }
 function resetManual(){editing=null;$("manual-form").reset();$("manual-save").textContent="상품 추가";$("manual-cancel").hidden=true}
 $("manual-form").addEventListener("submit",e=>{e.preventDefault();try{const p=U.row(Object.fromEntries(new FormData(e.currentTarget)));if(stock.some(x=>x.sku===p.sku&&x.sku!==editing))throw Error("이미 존재하는 상품코드입니다. 수정 버튼으로 변경해 주세요.");stock=U.merge(stock.filter(x=>x.sku!==editing),[p]);resetManual();render();status("manual-status","상품이 준비 목록에 반영되었습니다.")}catch(err){status("manual-status",err.message,true)}});
 $("manual-cancel").addEventListener("click",()=>{resetManual();status("manual-status","")});
 $("sample").addEventListener("click",()=>download("상품코드,바코드,상품명,규격,단위,판매가능수량,판매가부가세포함\nDEMO-001,,앙카볼트,M8,개,50,1100\nDEMO-002,,볼밸브,15A,개,20,7700\n","K-만물상_상품등록_예시.csv","text/csv;charset=utf-8"));
 $("load-csv").addEventListener("click",async()=>{parsed=null;$("mapping").hidden=true;$("map-confirm").checked=false;status("map-status","");try{const f=$("csv-file").files[0];if(!f||f.size>1000000)throw Error("1MB 이하 CSV 파일을 선택하세요.");const txt=new TextDecoder($("encoding").value,{fatal:true}).decode(await f.arrayBuffer());parsed=U.parse(txt);const guesses=U.guess(parsed.headers),box=$("map-fields");box.replaceChildren();for(const [k,label] of Object.entries(U.fields)){const l=document.createElement("label"),select=document.createElement("select");l.textContent=label;select.id="map-"+k;let opts=[["-1",k==="barcode"?"사용하지 않음":"열 선택"],...parsed.headers.map((h,i)=>[String(i),h])];for(const [v,s] of opts){const o=document.createElement("option");o.value=v;o.textContent=s;select.append(o)}select.value=String(guesses[k]);l.append(select);box.append(l)}$("mapping").hidden=false;status("csv-status",parsed.rows.length+"개 상품을 읽었습니다. 아래 열 연결을 검토해 주세요.")}catch(err){status("csv-status",err.message+" (엑셀은 UTF-8 CSV로 저장해 보세요.)",true)}});
 $("apply-csv").addEventListener("click",()=>{try{if(!parsed)throw Error("CSV 파일을 먼저 읽어 주세요.");if(!$("map-confirm").checked)throw Error("판매 가능 재고 및 부가세 포함 가격임을 확인해 주세요.");const m=Object.fromEntries(Object.keys(U.fields).map(k=>[k,Number($("map-"+k).value)])),add=U.convert(parsed,m);if(add.some(p=>p.sku.startsWith("DEMO-")))status("map-status","예시 상품이 포함되어 있습니다. 실제 자료로 전달하지 마세요.");const collisions=add.filter(p=>stock.some(s=>s.sku===p.sku)).length;if(collisions)throw Error("기존 상품코드 "+collisions+"개가 중복됩니다. 기존 항목을 수정하거나 삭제한 뒤 가져오세요.");stock=U.merge(stock,add);render();status("csv-status",add.length+"개 상품을 준비 목록에 추가했습니다."+(add.some(p=>p.sku.startsWith("DEMO-"))?" 예시 상품 포함: 실제 재고로 전달하지 마세요.":""));parsed=null;$("csv-file").value="";$("mapping").hidden=true}catch(err){status("map-status",err.message,true)}});
 $("back-1").addEventListener("click",()=>go(1));$("back-2").addEventListener("click",()=>go(2));$("next-3").addEventListener("click",()=>go(3));
 $("final-check").addEventListener("change",()=>{$("download").disabled=!$("final-check").checked});
 $("download").addEventListener("click",()=>{if(!shop||!$("final-check").checked)return;const payload={schema:"k-manmulsang-pilot-preparation-v1",created_at:new Date().toISOString(),status:"draft_not_submitted",notices:["실제 접수, 계약, POS 연동, 상품 공개가 완료된 것이 아님","매장별 검토 및 서면 공유 승낙 필요","수량·가격은 작성자 자료이며 실거래 전 확인 필요"],shop,products:stock.map(p=>({sku:p.sku,barcode:p.barcode,name:p.name,spec:p.spec,unit:p.unit,available_qty:p.qty,sale_price_vat_included:p.price})),contains_example:stock.some(p=>p.sku.startsWith("DEMO-"))};download(JSON.stringify(payload,null,2),"K-만물상_실증참여_준비자료.json","application/json;charset=utf-8");status("save-status","준비 파일을 다운로드했습니다. 대표님에게 직접 전달해 주세요. 온라인 접수는 되지 않았습니다.")});
 $("restart").addEventListener("click",()=>{if(!window.confirm("현재 작성한 내용을 모두 지우고 새로 작성할까요? 저장하지 않은 내용은 사라집니다."))return;shop=null;stock=[];parsed=null;editing=null;$("shop-form").reset();resetManual();$("csv-file").value="";$("mapping").hidden=true;for(const id of ["shop-status","csv-status","map-status","manual-status","save-status"])status(id,"");render();go(1)});
 render();
})();
