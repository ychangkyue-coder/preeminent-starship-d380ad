"use strict";
const $=id=>document.getElementById(id);
function download(text,filename,type="text/plain"){const url=URL.createObjectURL(new Blob(["\uFEFF",text],{type:type+";charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}
$("partner-form").addEventListener("submit",e=>{
 e.preventDefault();
 const data=new FormData(e.currentTarget);
 if(!data.getAll("category").length){$("partner-status").textContent="취급 품목을 한 개 이상 선택해 주세요.";return}
 const labels={store:"매장명 또는 내부 관리명",region:"지역",district:"시·군·구",category:"취급 품목",pos:"POS/ERP 사용 여부",software:"솔루션명",code:"상품관리 기준",export:"CSV·엑셀 내보내기",willingness:"관리자 공유 의향",shipping:"출고 가능 방식",notes:"추가 확인 사항"};
 const result=["K-만물상 실증 판매점 사전조사표 (초안)","작성일: "+new Date().toLocaleDateString("ko-KR"),"※ 제출·접수·입점 또는 데이터 제공 동의가 완료된 것이 아닙니다."];
 for(const [key,label] of Object.entries(labels)){result.push(label+": "+(data.getAll(key).map(x=>x.trim()).filter(Boolean).join(", ")||"미입력"))}
 download(result.join("\n"),"K-만물상_실증판매점_사전조사표.txt");
 $("partner-status").textContent="사전조사표 초안을 다운로드했습니다. 실제 접수 및 데이터 공유는 별도 확인이 필요합니다.";
});
$("sample-csv").addEventListener("click",()=>download("store_code,product_code,barcode,product_name,spec,unit,available_qty,sale_price_krw,updated_at\nDEMO-001,SAMPLE-001,,예시 안전모,예시 규격,EA,10,15000,2026-01-01T09:00:00+09:00\n","K-만물상_POS_예시양식.csv","text/csv"));
function calc(){const a=$("order-count"),b=$("order-price"),x=Number(a.value),y=Number(b.value),target=$("calc-result");target.replaceChildren();if(!a.validity.valid||!b.validity.valid||!a.value||!b.value||!Number.isSafeInteger(x)||!Number.isSafeInteger(y)){target.textContent="정수 범위 내 금액과 건수를 입력하세요.";return}const amount=x*y;if(!Number.isSafeInteger(amount)){target.textContent="입력 금액이 계산 범위를 초과했습니다.";return}const strong=document.createElement("strong");strong.textContent=amount.toLocaleString("ko-KR")+"원";target.append("월 추가 총매출 가정",strong,"이익·수익 보장이 아닌 입력값의 곱입니다.")}
$("order-count").addEventListener("input",calc);$("order-price").addEventListener("input",calc);calc();
