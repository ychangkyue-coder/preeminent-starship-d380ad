"use strict";
const products=[
 {id:"EX-TOOL-01",name:"충전 임팩트 드라이버",cat:"철물·공구",spec:"18V · 본체",keywords:"전동공구 임팩 전기드릴"},
 {id:"EX-TOOL-02",name:"충전 해머드릴",cat:"철물·공구",spec:"18V · 본체",keywords:"전동공구 드릴"},
 {id:"EX-HARD-01",name:"스테인리스 앙카볼트",cat:"철물·공구",spec:"M8 × 70mm · 포장 수량 문의",keywords:"앵커 화스너 체결"},
 {id:"EX-ELEC-01",name:"배선용 차단기",cat:"전기자재",spec:"3P 50A · 제조사 문의",keywords:"MCCB 분전반 전력"},
 {id:"EX-ELEC-02",name:"절연 전선",cat:"전기자재",spec:"2.5㎟ · 길이 문의",keywords:"전기 케이블 배선"},
 {id:"EX-PIPE-01",name:"PVC 배관 엘보",cat:"배관·건축",spec:"50mm · 90도",keywords:"수도 배수 연결"},
 {id:"EX-BUILD-01",name:"건축용 실란트",cat:"배관·건축",spec:"300mL · 색상 문의",keywords:"실리콘 우레탄"},
 {id:"EX-SAFE-01",name:"산업용 안전모",cat:"산업안전",spec:"현장용 · 안전인증 확인 필요",keywords:"헬멧 보호구 머리"},
 {id:"EX-SAFE-02",name:"절단방지 작업장갑",cat:"산업안전",spec:"사이즈·보호 등급 문의",keywords:"절단 장갑 보호구"},
 {id:"EX-FIRE-01",name:"분말소화기",cat:"소방·시설관리",spec:"3.3kg · 인증 확인 필요",keywords:"소방 안전 시설"},
 {id:"EX-FAC-01",name:"LED 방습 조명",cat:"소방·시설관리",spec:"20W · 설치 방식 문의",keywords:"시설 등기구 조명"}
];
const categories=["전체","철물·공구","전기자재","배관·건축","산업안전","소방·시설관리"];
const $=id=>document.getElementById(id);
let category="전체", basket=[], seq=0, toastTimer;
function node(tag,className,text){const e=document.createElement(tag);if(className)e.className=className;if(text!==undefined)e.textContent=text;return e}
function toast(message){const t=$("toast");t.textContent=message;t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{t.hidden=true},2400)}
function setCategory(value){category=value;for(const b of $("category-tabs").children)b.setAttribute("aria-pressed",String(b.dataset.category===value));renderCatalog()}
for(const name of categories){const b=node("button","tab",name);b.type="button";b.dataset.category=name;b.setAttribute("aria-pressed",String(name===category));b.addEventListener("click",()=>setCategory(name));$("category-tabs").append(b)}
function renderCatalog(){
 const q=$("catalog-search").value.trim().toLocaleLowerCase("ko"), terms=q.split(/\s+/).filter(Boolean);
 const result=products.filter(p=>(category==="전체"||p.cat===category)&&terms.every(t=>[p.name,p.id,p.cat,p.spec,p.keywords].join(" ").toLocaleLowerCase("ko").includes(t)));
 $("result-count").textContent="예시 품목 "+result.length+"개";$("catalog-grid").replaceChildren();
 if(!result.length){$("catalog-grid").append(node("p","catalog-empty","해당 품목이 없습니다. 견적 요청서에서 직접 입력해 주세요."));return}
 for(const p of result){const card=node("article","product"),meta=node("div","product-meta");meta.append(node("span","",p.cat),node("span","",p.id));
 const bottom=node("div","product-bottom"),b=node("button","secondary","견적함에 담기");b.type="button";b.addEventListener("click",()=>{if(addItem(p.name+" ("+p.spec+")",1,p.id))toast(p.name+" 견적함에 추가됨")});
 bottom.append(node("span","price-label","판매가 견적 문의"),b);card.append(meta,node("h3","",p.name),node("p","",p.spec),bottom);$("catalog-grid").append(card)}
}
function addItem(name,qty,productId=null){name=name.trim().slice(0,200);qty=Number(qty);if(!name||!Number.isSafeInteger(qty)||qty<1||qty>999999)return false;
 const existing=basket.find(x=>x.name===name&&x.productId===productId);if(existing){if(existing.qty+qty>999999){toast("수량은 최대 999,999개입니다.");return false}existing.qty+=qty}else{if(basket.length>=100){toast("견적함은 최대 100개 품목입니다.");return false}basket.push({key:++seq,name,qty,productId})}renderBasket();return true}
function renderBasket(){
 $("basket-count").textContent=String(basket.length);$("basket-summary").textContent=basket.length+"개 품목";$("basket-items").replaceChildren();
 if(!basket.length){$("basket-items").append(node("div","empty","아직 담은 품목이 없습니다."));return}
 for(const item of basket){const row=node("div","basket-row"),qty=node("input");qty.type="number";qty.min="1";qty.max="999999";qty.step="1";qty.value=String(item.qty);qty.setAttribute("aria-label",item.name+" 수량");
 qty.addEventListener("change",()=>{const n=Number(qty.value);if(Number.isSafeInteger(n)&&n>=1&&n<=999999){item.qty=n}else{qty.value=String(item.qty);toast("1~999,999 사이의 정수를 입력해 주세요.")}});
 const remove=node("button","remove","×");remove.type="button";remove.setAttribute("aria-label",item.name+" 삭제");remove.addEventListener("click",()=>{basket=basket.filter(x=>x.key!==item.key);renderBasket()});row.append(node("span","basket-name",item.name),qty,remove);$("basket-items").append(row)}
}
function addBulk(){
 const lines=$("bulk").value.split(/[\n,]+/).map(x=>x.trim()).filter(Boolean);if(!lines.length){toast("품목을 먼저 입력해 주세요.");return}
 let added=0,remaining=[];
 for(const line of lines){const m=line.match(/^(.+?)\s*\/\s*(\d+)\s*$/);if(addItem(m?m[1]:line,m?Number(m[2]):1))added++;else remaining.push(line)}
 $("bulk").value=remaining.join("\n");toast(added+"개 품목을 추가했습니다."+(remaining.length?" 일부 품목은 수량·개수 제한으로 추가하지 못했습니다.":""));
}
function quoteText(){
 if(!$("quote-form").reportValidity())return null;
 if($("bulk").value.trim()){toast("직접 입력한 품목을 견적함에 추가한 후 진행해 주세요.");$("bulk").focus();return null}
 if(!basket.length){toast("견적함에 품목을 담아 주세요.");return null}
 const isTimed=$("delivery-type").value==="희망 날짜·시간 지정";
 const rows=["K-만물상 견적 요청서 초안","※ 판매점에 접수되지 않은 문서입니다. 실제 가격·재고·배송은 판매점 확인 후 확정됩니다.","작성일: "+new Date().toLocaleDateString("ko-KR"),"수령 지역: "+$("region").value,"구매 유형: "+$("buyer-type").value,"희망 수령 방식: "+$("delivery-type").value];
 if(isTimed)rows.push("희망일시: "+$("delivery-date").value+" "+$("delivery-time").value);
 rows.push("","요청 품목");
 basket.forEach((p,i)=>rows.push((i+1)+". "+p.name+" / 수량 "+p.qty+(p.productId?" / 예시코드 "+p.productId:"")));
 rows.push("","추가 요청사항: "+($("notes").value.trim()||"없음"),"판매점 회신 시 단가·부가세·배송비·납기·재고·인증 여부를 함께 확인해 주세요.");
 return rows.join("\n");
}
function download(text,filename){const url=URL.createObjectURL(new Blob(["\uFEFF",text],{type:"text/plain;charset=utf-8"}));const a=node("a");a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}
$("quote-form").addEventListener("submit",e=>{e.preventDefault();const s=quoteText();if(!s)return;download(s,"K-만물상_견적요청서_초안.txt");$("quote-status").textContent="견적 요청서 초안을 다운로드했습니다. 판매점에 자동 전송되지 않았습니다."});
$("copy-quote").addEventListener("click",async()=>{const s=quoteText();if(!s)return;try{await navigator.clipboard.writeText(s);$("quote-status").textContent="견적 초안을 복사했습니다. 판매점에 전송되지 않았습니다."}catch{$("quote-status").textContent="복사 권한이 없어 다운로드 기능을 이용해 주세요."}});
$("delivery-type").addEventListener("change",()=>{const show=$("delivery-type").value==="희망 날짜·시간 지정";$("time-fields").hidden=!show;$("delivery-date").required=show;$("delivery-time").required=show;let now=new Date();$("delivery-date").min=[now.getFullYear(),String(now.getMonth()+1).padStart(2,"0"),String(now.getDate()).padStart(2,"0")].join("-")});
$("add-bulk").addEventListener("click",addBulk);$("catalog-search").addEventListener("input",renderCatalog);$("clear-search").addEventListener("click",()=>{$("catalog-search").value="";setCategory("전체")});
renderCatalog();renderBasket();
