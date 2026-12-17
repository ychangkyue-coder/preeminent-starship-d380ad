# K-만물상 (기존 manmulsangnetwork.com 홈페이지)
전국 철물·전기·배관·건축·산업안전·소방/시설관리 자재 검색 및 견적 중심 중개형 MVP.

## 실행
별도 설치나 빌드 없이 `index.html`을 열 수 있습니다. 개발 서버: `python -m http.server 8000`. 판매점 화면은 `partner.html`.

## 구현
- 예시 카탈로그 검색/카테고리 필터, 견적함 품목 추가·수량 수정·삭제
- 복수 자재 입력, 수령지역·희망배송·요청사항 입력, 견적서 초안 텍스트 다운로드/복사
- 실증 판매점 사전조사표 및 예시 POS CSV 다운로드, 단순 매출 가정 계산
- 순수 HTML/CSS/JS, 외부 화면 라이브러리 의존성 없음. 입력 값을 HTML로 삽입하지 않음.

## 중요한 운영 제한
- **시제품**: 예시 상품은 실제 재고·판매가·인증·대리점 연결 사실을 나타내지 않는다.
- 실제 판매점 발송, 실시간 재고·가격, POS/ERP, 인증, 배송사, PG/에스크로/정산, 공공조달은 미연동이다.
- 실제 사업자 정보·파트너 수·배송 약속·수수료를 운영 근거 확인 전 공개하지 않는다. 개인 연락처나 로그인 정보 입력을 요청하지 않는다.
- 초안 데이터는 브라우저 메모리에서만 처리하고 다운로드한다. 서버 저장/전송 없음.
- 정식 판매점 실증은 관리자 승인, 공유 범위·철회·로그·보안, 상품코드 표준화와 데이터 갱신 주기 합의 후 진행한다. CSV 파일부터 테스트 후 확인 가능한 POS API로 확대한다.
- 기존 Vercel 팀 일시정지 및 도메인 연결 문제는 별개: 재개 및 DNS 확인 필요. 비용 결제와 DNS 변경은 이 코드 변경에 포함되지 않는다.

## 다음 개발
서버/DB에서 판매점 승인·상품/공급오퍼·재고 스냅샷·RFQ/견적 응답을 구현하고, 실제 판매가격 및 배송 가능 조건을 비교한다. 인증과 접근권한, 데이터 처리 정책, 보안 검증을 거친 뒤 결제·정산·출고를 실증한다.

## 검증
`node --check app.js`, `node --check partner.js`, `node tests/smoke.cjs`로 문법과 기능 로직을 점검한다. 실제 브라우저 렌더링 및 실기기 테스트는 별도로 진행한다.

## 고객·입점주 업무센터 실증
`quote-workspace.html`에서 예시 견적 비교 및 판매점 회신 초안을 같은 화면에서 시험한다. 실제 요청/통신/저장/결제는 아님. Stitch 설계 기준과 개발 절차는 [docs/stitch-github-workflow.md](docs/stitch-github-workflow.md)에 정리한다.

## 성남권 실증 운영센터
`pilot.html`: 후보 CSV 불러오기, POS/승인/공급 방식 초안, 가명 테스트 재고 CSV 검증, 구매자 품목/수량/배송방식 필터 및 공급방식 선택. 실제 후보는 구매 미리보기에서 차단. 실제 정보·서비스는 미연동. 절차와 후속 서버 설계: [docs/seongnam-pilot.md](docs/seongnam-pilot.md). 테스트: `node tests/pilot-smoke.cjs`.

## 에스크로·정산 모의 거래 (2026-12-17)
`pilot.html`에서 **가명 실증점 바로 시작** → 품목/수량/배송 선택 → 모의 거래 준비를 선택합니다. 결제 확인, 출고, 수령, 구매확정, 지급 요청, 입금 확인을 단계별 검증합니다. 결제 실패·지급 실패 재시도·분쟁·환불·취소도 시험할 수 있습니다. 금액은 예시이며 실제 결제·송금·정산·재고 차감·운송은 없습니다. 결과는 가상 거래 JSON으로 다운로드할 수 있습니다.
- 운영 및 서버 전환 계획: [docs/escrow-pilot.md](docs/escrow-pilot.md)
- 검증: `for f in tests/smoke.cjs tests/quote-workspace-smoke.cjs tests/pilot-smoke.cjs tests/escrow-smoke.cjs tests/escrow-ui-smoke.cjs; do node "$f" || exit 1; done` (파일명은 tests 디렉터리 참조)
- 브라우저 검증 환경에서 Playwright와 Chromium을 설치하고 `node tests/escrow-browser.cjs` 실행. 선택적으로 `CHROMIUM_PATH`, `QA_OUTPUT` 지정. 현재 로직/DOM 이벤트 테스트는 통과, 실제 브라우저 실행은 별도 환경에서 수행해야 함.

## 공급사 간편 실증 참여 준비 v0.2
`supplier-start.html`: 매장 정보, 배송방식, 공유 의향, POS CSV 열 매핑 및 수기 입력, 검증된 준비용 JSON 다운로드. **실제 신청 접수, 계약, 실시간 POS 연동, 상품 공개는 미구현**. 파일은 외부로 전송되지 않으며 원가·개인정보·POS 인증정보를 받지 않는다. 기존 사전조사표를 유지한다. 실행·후속 운영: [docs/supplier-onboarding.md](docs/supplier-onboarding.md).

## 공급사 회원가입·입점 신청 v0.3
`account.html`은 초대 기반 모바일 가입/로그인/입점 진행 상태 화면, `pilot-admin.html`은 승인·중지/초대 발급 관리자 화면입니다. `api/pilot.mjs`는 Vercel Node.js 함수이며 Neon DB, 서버 환경변수, 개인정보 처리 안내 및 운영자 초기 설정 전에는 실제 회원 접수를 열지 않습니다. v0.2의 상품 준비 화면은 별도 로컬 시제품입니다. 운영 전 설정·제약: [docs/member-registration.md](docs/member-registration.md).
