"use strict";
const $=id=>document.getElementById(id);
const requested=10;
const offers=[
 {id:1,supplier:"예시 판매점 A",unit:15000,tax:15000,shipping:5000,stock:15,delivery:"익일 오전 가능 (예시)",checked:"예시 확인 시각",valid:"예시 유효일",memo:"안전인증 확인 필요"},
 {id:2,supplier:"예시 판매점 B",unit:14000,tax:14000,shipping:12000,stock:10,delivery:"익일 오후 가능 (예시)",checked:"예시 확인 시각",valid:"예시 유효일",memo:"동일 규격 확인 필요"},
 {id:3,supplier:"예시 판매점 C",unit:13500,tax:13500,shipping:4000,stock:5,delivery:"직접 수령 가능 (예시)",checked:"예시 확인 시각",valid:"예시 유효일",memo:"요청 수량 부족 — 추가 확보 문의"}
];let selected=null,nextId=3;
const num=new Intl.NumberFormat("ko-KR");const total=o=>o.unit*requested+o.tax+o.shipping;
function el(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n}
function showPanel(which){for(const n of ["buyer","supplier"]){$(n+"-panel").hidden=n!==which;$(n+"-tab").setAttribute("aria-pressed",String(n===which))}}
function offerDetails(o){return [[ "단가 (부가세 별도)",num.format(o.unit)+"원"],["부가세 합계",num.format(o.tax)+"원"],["배송비",num.format(o.shipping)+"원"],["판매 가능 수량",num.format(o.stock)+"개 / 요청 10개"],["수령 조건",o.delivery],["재고 확인",o.checked],["유효일",o.valid],["인증·대체품",o.memo||"확인 필요"]]}
function render(){const list=$("offer-list");list.replaceChildren();const view=[...offers];const sort=$("sort").value;view.sort(sort==="stock"?(a,b)=>Number(b.stock>=requested)-Number(a.stock>=requested)||total(a)-total(b):sort==="name"?(a,b)=>a.supplier.localeCompare(b.supplier,"ko"):(a,b)=>total(a)-total(b));
 for(const o of view){const card=el("article","offer-card");const tag=el("span","status-tag",o.id>3?"회신 초안":"설계 예시");const name=el("h3","",o.supplier);const sum=el("strong","offer-total",num.format(total(o))+"원");const caption=el("p","hint","요청 10개 기준 전체 금액 예시");const table=el("dl","offer-details");for(const[k,v]of offerDetails(o)){const group=el("div");group.append(el("dt","",k),el("dd","",v));table.append(group)}const btn=el("button","secondary",selected===o.id?"선택됨":o.stock<requested?"수량 부족":"비교 선택");btn.type="button";btn.disabled=o.stock<requested;btn.addEventListener("click",()=>{selected=o.id;$("selection").hidden=false;$("selection-text").textContent=o.supplier+" · "+num.format(total(o))+"원 · "+o.delivery+" — 비교 선택일 뿐 실제 주문이 아닙니다.";render()});if(selected===o.id)card.classList.add("selected");card.append(tag,name,sum,caption,table,btn);list.append(card)}
}
const form=$("offer-form");
function readDraft(){const d=new FormData(form);return {supplier:String(d.get("supplier")||"").trim(),code:String(d.get("code")||"").trim(),stock:Number(d.get("stock")),unit:Number(d.get("unit")),tax:Number(d.get("tax")),shipping:Number(d.get("shipping")),delivery:String(d.get("delivery")||""),checked:String(d.get("checked")||"").replace("T"," "),valid:String(d.get("valid")||""),memo:String(d.get("memo")||"").trim()}}
function calc(){const d=readDraft();const amounts=[d.unit,d.tax,d.shipping];$("offer-total").textContent=form.elements.unit.value&&amounts.every(n=>Number.isSafeInteger(n)&&n>=0&&n<=100000000)?num.format(total(d))+"원":"금액 입력 대기";$("stock-warning").textContent=form.elements.stock.value&&d.stock<requested?"요청 수량보다 적습니다. 비교 선택은 불가능합니다.":"";}
form.addEventListener("input",calc);
form.addEventListener("submit",e=>{e.preventDefault();if(!form.reportValidity())return;const d=readDraft();if(!d.supplier||![d.stock,d.unit,d.tax,d.shipping].every(n=>Number.isSafeInteger(n)&&n>=0)||d.stock>999999||[d.unit,d.tax,d.shipping].some(n=>n>100000000)){ $("offer-status").textContent="표시명과 유효한 숫자를 입력해 주세요.";return}if(offers.length>=15){$("offer-status").textContent="시제품 회신은 최대 15개입니다.";return}offers.push({id:++nextId,...d,memo:[d.code?"상품코드: "+d.code:"",d.memo].filter(Boolean).join(" · ")});$("offer-status").textContent="현재 화면에 회신 초안을 추가했습니다. 실제 판매점 회신이나 전송은 아닙니다.";render();showPanel("buyer")});
$("buyer-tab").addEventListener("click",()=>showPanel("buyer"));$("supplier-tab").addEventListener("click",()=>showPanel("supplier"));$("sort").addEventListener("change",render);$("clear-selection").addEventListener("click",()=>{selected=null;$("selection").hidden=true;render()});
showPanel(location.hash==="#supplier"?"supplier":"buyer");render();calc();
