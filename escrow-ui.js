"use strict";
/* Only synthetic, single-browser demo order. Never persists or contacts a PG. */
(()=>{
 const E=Escrow,by=id=>document.getElementById(id),fmt=n=>n.toLocaleString("ko-KR")+"원";
 let selected=null,order=null,seq=0;
 const logLabels={quote_created:"가상 견적 생성",payment_success:"가상 결제 확인",payment_fail:"가상 결제 실패",cancel:"미결제 취소",dispatch:"가상 출고 증빙",receive:"가상 수령 증빙",confirm:"가상 구매확정",dispute:"분쟁 보류",resolve_confirm:"가상 분쟁 해결·확정",refund:"가상 전액 환불",request_payout:"가상 지급 요청",payout_success:"가상 입금 확인",payout_fail:"가상 지급 실패"};
 const controls={
  draft:[["payment_success","모의 결제 확인"],["payment_fail","결제 실패 시험"],["cancel","주문 취소"]],
  payment_failed:[["payment_success","모의 결제 재시도"],["payment_fail","재실패 시험"],["cancel","주문 취소"]],
  paid:[["dispatch","모의 출고 확인"],["refund","출고 전 전액 환불"]],
  shipped:[["receive","모의 고객 수령"],["dispute","분쟁 보류 시험"]],
  received:[["confirm","모의 구매확정"],["dispute","분쟁 보류 시험"]],
  disputed:[["resolve_confirm","분쟁 해결 후 구매확정"],["refund","분쟁 해결 후 전액 환불"]],
  confirmed:[["request_payout","공급사 지급 요청"]],
  payout_pending:[["payout_success","모의 계좌 입금 확인"],["payout_fail","지급 실패 시험"]],
  payout_failed:[["request_payout","모의 지급 재요청"]]
 };
 const steps=[["견적","draft"],["결제","paid"],["출고","shipped"],["수령","received"],["구매확정","confirmed"],["입금","settled"]];
 function node(tag,text,cl){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cl)n.className=cl;return n}
 function message(txt){by("escrow-msg").textContent=txt}
 function storeFor(id){return stores.find(s=>s.id===id)}
 function go(){by("escrow").scrollIntoView({behavior:"smooth"})}
 document.addEventListener("escrow:offer",ev=>{
  if(order&&!E.terminal(order.status)){message("진행 중인 모의 주문을 먼저 완료하거나 취소·환불하세요.");go();return}
  if(order){message("현재 검증 결과를 저장하고 ‘완료 후 새 거래 시작’을 누르세요.");go();return}
  const d=ev.detail,s=storeFor(d.storeId),p=E.validOffer(s,d.sku,d.qty,d.mode);
  if(!p){message("예시 재고가 변경됐습니다. 조건을 다시 조회하세요.");return}
  selected={...d};by("escrow-empty").hidden=true;by("escrow-create-form").hidden=false;
  by("escrow-selection").textContent=s.name+" · "+p.name+" "+p.spec+" · "+d.qty+" "+p.unit+" · "+d.mode+" · 상품금액 "+fmt(p.sale_price_vat_included*d.qty);
  by("escrow-shipping").value="0";by("escrow-shipping").disabled=d.mode==="직접수령";message("");go();
 });
 by("escrow-create-form").addEventListener("submit",ev=>{
  ev.preventDefault();if(!selected||order)return;
  try{
   const rate=Number(by("escrow-fee").value);
   if(!Number.isFinite(rate)||Math.abs(rate*100-Math.round(rate*100))>1e-7)throw Error("수수료는 소수점 둘째 자리까지 입력하세요.");
   order=E.create({id:"DEMO-"+(++seq),store:storeFor(selected.storeId),sku:selected.sku,qty:selected.qty,mode:selected.mode,shipping:by("escrow-shipping").disabled?0:Number(by("escrow-shipping").value),feeBps:Math.round(rate*100)});
   selected=null;by("escrow-create-form").hidden=true;by("escrow-order").hidden=false;message("모의 주문이 확정됐습니다. 실제 돈은 이동하지 않습니다.");render();
  }catch(e){message(e.message)}
 });
 function render(){
  if(!order)return;
  const o=order,l=E.ledger(o);by("escrow-order-id").textContent=o.id+" · 시뮬레이션";
  by("escrow-order-title").textContent=o.pname+" "+o.spec+" × "+o.qty+" "+o.unit;
  by("escrow-order-detail").textContent=o.store+" · "+o.mode+" · 가상 배송비 "+fmt(o.shipping)+" · 가상 결제 수수료 "+(o.feeBps/100).toFixed(2)+"%";
  const badge=by("escrow-status");badge.textContent=E.labels[o.status];badge.dataset.kind=["payment_failed","disputed","payout_failed","refunded","cancelled"].includes(o.status)?"exception":"normal";
  const history=new Set(o.events.map(e=>e.to));const timeline=by("escrow-timeline");timeline.replaceChildren();
  for(const [name,state] of steps){const n=node("li",name);n.dataset.step=o.status===state?"active":history.has(state)?"done":"waiting";if(o.status===state)n.setAttribute("aria-current","step");timeline.append(n)}
  const values=[["상품금액",o.subtotal],["고객 결제 예정",o.total],["가상 예치 잔액",l.held],["예상 공급사 정산액",o.net],["정산 단계 가상 지급 예정액",l.expectedPayout],["모의 확인 입금액",l.paidOut],["모의 공제 수수료",l.fee],["모의 환불액",l.refunded],["모의 고객 결제 확인액",l.buyerPaid]];
  const grid=by("escrow-ledger");grid.replaceChildren();
  values.forEach(([key,val])=>{const d=node("div",undefined,"escrow-amount"+(key==="모의 확인 입금액"?" final":""));d.append(node("span",key),node("strong",fmt(val)));grid.append(d)});
  const buttons=by("escrow-actions");buttons.replaceChildren();
  (controls[o.status]||[]).forEach(([event,label],i)=>{const b=node("button",label,i===0?"primary":"secondary");b.type="button";b.addEventListener("click",()=>{
   try{order=E.transition(order,event,{store:storeFor(order.storeId)});render();message(logLabels[event]+" 처리됨 · 실제 거래 없음");}catch(e){message(e.message)}
  });buttons.append(b)});
  const lines=by("escrow-events");lines.replaceChildren();o.events.forEach(e=>lines.append(node("li",new Date(e.at).toLocaleString("ko-KR",{timeZone:"Asia/Seoul"})+" · "+logLabels[e.event]+" · "+E.labels[e.to])));
  by("escrow-reset").disabled=!E.terminal(o.status);
 }
 by("escrow-reset").addEventListener("click",()=>{if(!order||!E.terminal(order.status))return;order=null;selected=null;by("escrow-order").hidden=true;by("escrow-create-form").hidden=true;by("escrow-empty").hidden=false;message("새 모의 거래를 시작할 수 있습니다. 이전 기록은 저장한 파일에서 확인하세요.")});
 by("escrow-export").addEventListener("click",()=>{
  if(!order)return;const data={kind:"SIMULATION_ONLY",realPayment:false,realSettlement:false,order,ledger:E.ledger(order)};
  const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json;charset=utf-8"}));const a=node("a");a.href=url;a.download=order.id+"-만물상-모의검증.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
 });
})();
