"use strict";
// DOM event simulation: intentionally not a real browser/render test.
const vm=require("node:vm"),fs=require("node:fs"),a=require("node:assert/strict"),path=require("node:path");
const root=path.join(__dirname,".."),html=fs.readFileSync(path.join(root,"pilot.html"),"utf8");
class Element {
 constructor(tag="div"){this.tagName=tag;this.children=[];this.dataset={};this.attrs={};this.events={};this.value="";this.checked=false;this.hidden=false;this.textContent="";this.disabled=false}
 append(...nodes){this.children.push(...nodes)}
 replaceChildren(...nodes){this.children=nodes}
 addEventListener(k,fn){this.events[k]=fn}
 setAttribute(k,v){this.attrs[k]=v}
 querySelectorAll(sel){return this.children.filter(x=>sel==="input"?x.tagName==="input":sel==="input:checked"?x.tagName==="input"&&x.checked:false)}
 scrollIntoView(){}
 click(){this.events.click?.({target:this,preventDefault(){}})}
}
const els={},get=id=>{a.ok(html.includes('id="'+id+'"'),"missing HTML id "+id);return els[id]??(els[id]=new Element())};
const docEvents={};
const document={getElementById:get,createElement:t=>new Element(t),addEventListener:(n,fn)=>docEvents[n]=fn,dispatchEvent:e=>docEvents[e.type]?.(e)};
for(const [id,v] of Object.entries({"buyer-qty":"1","buyer-mode":"","product-search":"","store-select":"","escrow-fee":"2","escrow-shipping":"0"}))get(id).value=v;
get("mode-box").children=["퀵배송","화물","택배","직접수령","직접배송"].map(v=>{const e=new Element("input");e.value=v;return e});
const c=vm.createContext({document,console,CustomEvent:class{constructor(type,{detail}){this.type=type;this.detail=detail}},URL,Blob,setTimeout:()=>1});
for(const file of ["pilot-core.js","escrow-core.js","pilot.js","escrow-ui.js"])vm.runInContext(fs.readFileSync(path.join(root,file),"utf8"),c,{filename:file});
get("quick-demo").click();a.equal(get("buyer-results").children.length,3);
get("product-search").value="전선";get("buyer-qty").value="2";get("product-search").events.input();
const offer=get("buyer-results").children[0],form=offer.children[1],sel=form.children[0].children[0];sel.value="퀵배송";form.children[1].click();
a.equal(get("escrow-create-form").hidden,false);get("escrow-shipping").value="12000";get("escrow-create-form").events.submit({preventDefault(){}});
a.match(get("escrow-order-title").textContent,/전선/);
const btn=(s)=>{const entry=get("escrow-actions").children.find(x=>x.textContent===s);a.ok(entry,s);entry.click()};
const status=(s)=>a.equal(get("escrow-status").textContent,s);
const net=()=>get("escrow-ledger").children.find(x=>x.children[0].textContent==="모의 확인 입금액").children[1].textContent;
btn("결제 실패 시험");status("모의 결제 실패");btn("모의 결제 재시도");status("모의 결제 확인");
btn("모의 출고 확인");btn("모의 고객 수령");btn("모의 구매확정");btn("공급사 지급 요청");btn("지급 실패 시험");status("모의 지급 실패");a.equal(net(),"0원");btn("모의 지급 재요청");btn("모의 계좌 입금 확인");a.equal(net(),"98,000원");status("모의 입금 확인");a.equal(get("escrow-reset").disabled,false);
get("escrow-reset").click();a.equal(get("escrow-empty").hidden,false);get("buyer-results").children[0].children[1].children[0].children[0].value="직접수령";
get("buyer-results").children[0].children[1].children[1].click();a.equal(get("escrow-shipping").disabled,true);get("escrow-create-form").events.submit({preventDefault(){}});btn("모의 결제 확인");btn("출고 전 전액 환불");status("모의 전액 환불");a.equal(net(),"0원");
console.log("PASS: actual HTML ids and UI event simulation — quick POS sample, offer, payment/payout failure recovery, 98,000원, reset/pickup/refund (not browser render)");
