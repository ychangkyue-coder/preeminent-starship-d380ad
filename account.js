"use strict";
const $=id=>document.getElementById(id);
async function api(action,data){const response=await fetch("/api/pilot"+(data?"":"?action="+encodeURIComponent(action)),data?{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action,...data}),cache:"no-store"}:{cache:"no-store"});const body=await response.json();if(!response.ok)throw Error(body.message||"요청을 처리할 수 없습니다.");return body}
const message=(id,s,error=false)=>{const el=$(id);el.textContent=s;el.classList.toggle("error",error)};
function tab(showJoin){$("join-form").hidden=!showJoin;$("login-form").hidden=showJoin;$("join-tab").setAttribute("aria-pressed",String(showJoin));$("login-tab").setAttribute("aria-pressed",String(!showJoin))}
$("join-tab").onclick=()=>tab(true);$("login-tab").onclick=()=>tab(false);
function showSeller(s){$("account-block").hidden=!!s;$("seller-block").hidden=!s;if(!s)return;const approved=s.state==="approved",pending=s.state==="pending";const state=$("seller-state");state.className=approved?"status-ok":"status-wait";state.textContent=approved?"입점 승인 완료":pending?"입점 신청 접수 완료 · 승인 대기":"실증 참여 중지";$("seller-summary").textContent=[s.shop,s.district,s.category,"출고: "+(s.shipping||[]).join(", "),"POS: "+(s.pos||"확인 필요")].join("\n");$("seller-note").textContent=approved?"이제 공유할 상품 준비를 시작할 수 있습니다. 상품 파일은 현재 기기 저장 방식이며, 실제 공개 및 POS 연동은 별도 협약 이후 진행합니다.":pending?"운영자가 사업주 확인 및 실증 협약을 검토한 뒤 승인합니다. 상품은 공개되지 않습니다.":"대표님에게 문의해 주세요. 상품은 공개되지 않습니다.";$("seller-next").hidden=!approved}
async function refresh(){
 try{const status=await api("status");if(status.ready){$("availability").hidden=true;$("auth-ready").hidden=false;$("draft-link").hidden=true;$("privacy-contact").textContent=status.contact;const result=await api("me");showSeller(result.seller)}
 else{throw Error("아직 실제 가입 접수 준비 중입니다.")}
 }catch{ $("availability").hidden=false;$("availability").textContent="실제 회원가입 접수 준비 중입니다. 실제 이메일, 비밀번호 등 개인정보를 입력하지 마세요.";$("auth-ready").hidden=true;$("draft-link").hidden=false}
}
const invite=new URLSearchParams(location.hash.slice(1)).get("invite");
if(invite&&/^[-_A-Za-z0-9]{43}$/.test(invite)){$("invite").value=invite;history.replaceState(null,"",location.pathname+location.search)}
async function submit(form,action,data,id){const btn=form.querySelector('button[type=submit]');btn.disabled=true;btn.setAttribute("aria-busy","true");message(id,"처리 중입니다.");try{await api(action,data);form.reset();await refresh()}catch(e){message(id,e.message,true)}finally{btn.disabled=false;btn.removeAttribute("aria-busy")}}
$("join-form").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.currentTarget);const shipping=f.getAll("shipping");if(!shipping.length)return message("join-status","출고 방식을 한 개 이상 선택해 주세요.",true);submit(e.currentTarget,"join",{...Object.fromEntries(f),shipping,consent:f.has("consent")},"join-status")});
$("login-form").addEventListener("submit",e=>{e.preventDefault();submit(e.currentTarget,"login",Object.fromEntries(new FormData(e.currentTarget)),"login-status")});
$("logout").onclick=async()=>{try{await api("logout",{});showSeller(null);tab(false);message("seller-status","")}catch(e){message("seller-status",e.message,true)}};
refresh();
