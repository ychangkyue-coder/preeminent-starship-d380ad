"use strict";
/* Local-only simulator. No network, real payment identifiers or live secrets. */
const Escrow=(()=>{
 const P=typeof module!=="undefined"?require("./pilot-core.js"):Pilot;
 const labels={draft:"견적 확정 대기",payment_failed:"모의 결제 실패",paid:"모의 결제 확인",shipped:"모의 출고",received:"모의 수령",disputed:"분쟁 보류",confirmed:"모의 구매확정",payout_pending:"모의 지급 요청",payout_failed:"모의 지급 실패",settled:"모의 입금 확인",refunded:"모의 전액 환불",cancelled:"모의 주문 취소"};
 const terminal=s=>["settled","refunded","cancelled"].includes(s);
 const integer=(v,min,max)=>Number.isSafeInteger(v)&&v>=min&&v<=max;
 function validOffer(store,sku,qty,mode,now=Date.now()){
   if(!store||!P.eligible(store)||!integer(qty,1,999999)||!P.modes.includes(mode)||!store.settings.modes.includes(mode))return null;
   return store.stock?.find(p=>p.sku===sku&&P.fresh(p,now)&&p.available_qty>=qty&&integer(p.sale_price_vat_included,1,100000000))||null;
 }
 function stamp(now){if(!Number.isFinite(now))throw Error("시각 오류");return new Date(now).toISOString()}
 function create({id,store,sku,qty,mode,shipping,feeBps},now=Date.now()){
   const p=validOffer(store,sku,qty,mode,now);
   if(!p)throw Error("가명 판매점 승인·최신 재고·공급 조건을 다시 확인하세요.");
   if(typeof id!=="string"||!/^DEMO-[0-9]+$/.test(id)||!integer(shipping,0,1000000)||!integer(feeBps,0,1000)||(mode==="직접수령"&&shipping!==0))throw Error("가상 운임·수수료를 확인하세요. 매장 수령 운임은 0원입니다.");
   const subtotal=p.sale_price_vat_included*qty,total=subtotal+shipping;
   // Limits keep multiplication exact even at the maximum hypothetical rate.
   if(!integer(total,1,1000000000))throw Error("모의 주문 한도는 10억원입니다.");
   const fee=Math.round(total*feeBps/10000);
   const q={id,storeId:String(store.id),store:store.name,sku,pname:p.name,spec:p.spec,unit:p.unit,qty,unitPrice:p.sale_price_vat_included,stockUpdatedAt:p.updated_at,mode,subtotal,shipping,total,feeBps,fee,net:total-fee};
   return {...q,status:"draft",paymentAttempts:0,payoutAttempts:0,events:[{at:stamp(now),event:"quote_created",from:null,to:"draft"}]};
 }
 function canPay(o,store,now){
   const p=validOffer(store,o.sku,o.qty,o.mode,now);
   return Boolean(p&&String(store.id)===o.storeId&&p.sale_price_vat_included===o.unitPrice&&p.updated_at===o.stockUpdatedAt&&p.name===o.pname&&p.spec===o.spec&&p.unit===o.unit);
 }
 function transition(o,event,{store,now=Date.now()}={}){
   const s=o.status;let next,paymentAttempts=o.paymentAttempts,payoutAttempts=o.payoutAttempts;
   switch(event){
    case "payment_success":case "payment_fail":
      if(!["draft","payment_failed"].includes(s))break;
      if(!canPay(o,store,now))throw Error("동의·재고·가격이 바뀌었거나 정보가 오래되었습니다. 취소 후 새 견적을 확인하세요.");
      paymentAttempts++;next=event==="payment_success"?"paid":"payment_failed";break;
    case "cancel":if(["draft","payment_failed"].includes(s))next="cancelled";break;
    case "dispatch":if(s==="paid"){if(!canPay(o,store,now))throw Error("출고 전 공급 조건을 다시 확인하세요. 조건 변경 시 모의 환불을 진행할 수 있습니다.");next="shipped"}break;
    case "receive":if(s==="shipped")next="received";break;
    case "confirm":if(s==="received")next="confirmed";break;
    case "dispute":if(["shipped","received"].includes(s))next="disputed";break;
    case "resolve_confirm":if(s==="disputed")next="confirmed";break;
    case "refund":if(["paid","disputed"].includes(s))next="refunded";break;
    case "request_payout":if(["confirmed","payout_failed"].includes(s)){next="payout_pending";payoutAttempts++}break;
    case "payout_success":if(s==="payout_pending")next="settled";break;
    case "payout_fail":if(s==="payout_pending")next="payout_failed";break;
   }
   if(!next)throw Error("현재 상태에서 실행할 수 없는 단계입니다. 중복 처리도 허용하지 않습니다.");
   return {...o,status:next,paymentAttempts,payoutAttempts,events:[...o.events,{at:stamp(now),event,from:s,to:next}]};
 }
 function ledger(o){
   const state=o.status;
   const held=["paid","shipped","received","disputed"].includes(state)?o.total:0;
   const payable=["confirmed","payout_pending","payout_failed"].includes(state)?o.total:0;
   const paidOut=state==="settled"?o.net:0,fee=state==="settled"?o.fee:0,refunded=state==="refunded"?o.total:0;
   const buyerPaid=["draft","payment_failed","cancelled"].includes(state)?0:o.total;
   return {buyerPaid,held,settlementPool:payable,expectedPayout:payable?o.net:0,paidOut,fee,refunded,balanced:buyerPaid===held+payable+paidOut+fee+refunded};
 }
 return {labels,terminal,validOffer,create,canPay,transition,ledger};
})();
if(typeof module!=="undefined")module.exports=Escrow;
