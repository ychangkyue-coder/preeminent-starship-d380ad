
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>만물상 PRO - 대한민국 No.1 공구·산업자재 B2B 유통 플랫폼</title>
  
  <!-- 네이버 서치어드바이저 및 구글 웹마스터도구 사이트 소유확인 메타태그 -->
  <meta name="naver-site-verification" content="manmulsang_naver_verification_token_key" />
  <meta name="google-site-verification" content="manmulsang_google_verification_token" />
  
  <!-- SEO 메타 태그 & 오픈그래프(카카오톡/SNS 공유) -->
  <meta name="description" content="전국 3,420개 철물·공구 거점 도매상 실시간 재고 연동. 1시간 현장 특급 배송, B2B 대량 견적, 공공기관 e호조 후불제 지원.">
  <meta name="keywords" content="만물상, 공구쇼핑몰, 산업자재, 철물점, 전동공구, 디월트, 밀워키, 안전용품, 볼트너트, 퀵배송, e호조">
  <meta property="og:title" content="만물상 PRO - 대한민국 No.1 공구·산업자재 유통 플랫폼">
  <meta property="og:description" content="현장 긴급 배송 34분! 전국 3,420개 철물점 재고 실시간 즉시 퀵 매칭">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://manmulsangnetwork.com/">

  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- 구글 폰트 Noto Sans KR -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
  <!-- 머티리얼 심볼 아이콘 -->
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" />

  <style>
    body {
      font-family: 'Noto Sans KR', sans-serif;
      background-color: #f8f9fc;
      color: #0f172a;
    }
    .material-symbols-outlined {
      font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
      vertical-align: middle;
    }
  </style>
</head>
<body class="flex flex-col min-h-screen">

  <!-- 1. 최상단 공식 도메인 인증 및 유틸리티 공지 바 -->
  <aside class="bg-slate-900 text-slate-300 text-xs px-4 py-2 border-b border-slate-800">
    <div class="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
      <div class="flex items-center gap-3">
        <span class="inline-flex items-center gap-1.5 bg-emerald-950/80 text-emerald-400 font-semibold px-2.5 py-0.5 rounded border border-emerald-500/30">
          <span class="material-symbols-outlined text-[14px]">verified</span>
          공식 인증 도메인: manmulsangnetwork.com
        </span>
        <span class="hidden sm:inline-flex items-center gap-1 text-slate-400">
          <span class="material-symbols-outlined text-[14px]">schedule</span>
          오후 3시 이전 주문 시 전국 당일 퀵·직배송 출발 보장
        </span>
      </div>
      <div class="flex items-center gap-4 text-slate-300">
        <a href="#gov-section" class="hover:text-white transition">관공서·군부대 후불제</a>
        <span class="text-slate-700">|</span>
        <a href="partner.html" class="text-amber-400 hover:text-amber-300 font-bold transition flex items-center gap-1">
          도매상 파트너 입점
        </a>
        <span class="text-slate-700">|</span>
        <span class="flex items-center gap-1 font-bold text-white">
          <span class="material-symbols-outlined text-[14px] text-amber-500">call</span>
          1588-4900
        </span>
      </div>
    </div>
  </aside>

  <!-- 2. 공식 헤더 & 메인 검색 영역 -->
  <header class="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
    <div class="max-w-7xl mx-auto px-4 py-3.5 flex items-center justify-between gap-6">
      
      <!-- 로고 -->
      <a href="index.html" class="flex items-center gap-2.5 flex-shrink-0 group">
        <div class="w-10 h-10 bg-amber-600 rounded-lg flex items-center justify-center text-white font-black text-xl shadow-md group-hover:bg-amber-500 transition">
          만
        </div>
        <div class="flex flex-col">
          <div class="flex items-center gap-1.5">
            <span class="font-black text-2xl tracking-tight text-slate-900 leading-none">만물상</span>
            <span class="bg-slate-900 text-amber-400 text-[10px] font-black px-1.5 py-0.5 rounded tracking-wide">PRO</span>
          </div>
          <span class="text-[10px] font-semibold text-slate-700 tracking-wider">산업자재·공구 B2B 전국 네트워크</span>
        </div>
      </a>

      <!-- 통합 검색 바 -->
      <div class="flex-1 max-w-2xl">
        <div class="flex items-center border-2 border-amber-600 rounded-lg overflow-hidden bg-white shadow-inner">
          <input type="text" id="mainSearchInput" placeholder="품번, 규격(M8, 18V), 브랜드(디월트, 밀워키, LS), 자재명 검색" 
                 class="w-full px-4 py-2.5 text-sm text-slate-800 placeholder-slate-700 focus:outline-none">
          <button type="button" class="px-2 text-slate-700 hover:text-slate-600" title="바코드/도면 이미지 스캔">
            <span class="material-symbols-outlined text-xl">qr_code_scanner</span>
          </button>
          <button type="button" onclick="handleSearch()" class="bg-amber-600 hover:bg-amber-500 text-white px-5 py-2.5 font-bold text-sm transition flex items-center gap-1 flex-shrink-0">
            검색
          </button>
        </div>
        <div class="flex items-center gap-2 mt-1.5 text-[11px] text-slate-700 overflow-x-auto whitespace-nowrap">
          <span class="text-amber-600 font-bold flex items-center gap-0.5">
            <span class="material-symbols-outlined text-[13px]">local_fire_department</span>인기:
          </span>
          <button onclick="setSearch('#육각볼트 M6')" class="hover:text-amber-600">#육각볼트 M6</button>
          <button onclick="setSearch('#CV전선 2.5sq')" class="hover:text-amber-600">#CV전선 2.5sq</button>
          <button onclick="setSearch('#실리콘 실란트')" class="hover:text-amber-600">#실리콘 실란트</button>
          <button onclick="setSearch('#임팩트드라이버 18V')" class="hover:text-amber-600">#임팩트드라이버 18V</button>
          <button onclick="setSearch('#단열재 방수포')" class="hover:text-amber-600">#단열재 방수포</button>
        </div>
      </div>

      <!-- 우측 액션 & 장바구니 -->
      <div class="flex items-center gap-4 flex-shrink-0">
        <div class="hidden lg:flex flex-col text-right">
          <span class="text-[11px] text-slate-700 font-medium">현재 출고 거점</span>
          <span class="text-xs font-bold text-slate-800 flex items-center justify-end gap-1">
            <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            경기 화성 동탄물류
          </span>
        </div>
        <button type="button" onclick="openCart()" class="relative p-2.5 text-slate-700 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition" title="장바구니 확인">
          <span class="material-symbols-outlined text-2xl">shopping_cart</span>
          <span id="cartCountBadge" class="absolute -top-1 -right-1 bg-amber-600 text-white font-black text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow">
            3
          </span>
        </button>
        <button type="button" class="border border-slate-300 hover:border-slate-400 bg-white text-slate-700 px-3.5 py-2 rounded-lg text-xs font-bold transition">
          기업/관공서 로그인
        </button>
      </div>
    </div>

    <!-- GNB 내비게이션 -->
    <nav class="bg-slate-900 text-white border-t border-slate-800">
      <div class="max-w-7xl mx-auto px-4 flex items-center justify-between text-xs font-semibold overflow-x-auto">
        <div class="flex items-center">
          <button type="button" class="bg-amber-600 text-white px-4 py-3 flex items-center gap-2 font-bold hover:bg-amber-500 transition">
            <span class="material-symbols-outlined text-base">menu</span>
            전체 산업 카테고리
          </button>
          <a href="#quick-order" class="px-4 py-3 text-amber-400 hover:text-white transition flex items-center gap-1 font-bold">
            <span class="material-symbols-outlined text-base">bolt</span>
            1시간 현장 퀵배송
          </a>
          <a href="#bulk-quote" class="px-4 py-3 hover:text-amber-400 transition flex items-center gap-1">
            <span class="material-symbols-outlined text-base">precision_manufacturing</span>
            공장·현장 대량견적
          </a>
          <a href="#gov-section" class="px-4 py-3 hover:text-amber-400 transition flex items-center gap-1">
            <span class="material-symbols-outlined text-base">account_balance</span>
            관공서·조달 e호조 전용관
          </a>
          <a href="partner.html" class="px-4 py-3 hover:text-amber-400 transition flex items-center gap-1 text-slate-300">
            <span class="material-symbols-outlined text-base">store</span>
            전국 도매상 입점
          </a>
        </div>
        <div class="hidden md:flex items-center gap-2 text-slate-400 text-[11px] pr-2">
          <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
          수도권·영남권 긴급배송 관제망 정상가동 (평균 배차 14분)
        </div>
      </div>
    </nav>
  </header>

  <!-- 3. 메인 배너 및 현장 즉시 퀵 매칭기 -->
  <main class="flex-1 max-w-7xl mx-auto px-4 py-6 w-full space-y-8">

    <section class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      
      <!-- 좌측: 프로모션 메인 히어로 배너 -->
      <div class="lg:col-span-7 bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 rounded-2xl p-6 sm:p-8 text-white flex flex-col justify-between shadow-xl relative overflow-hidden border border-slate-700/50">
        <div class="absolute -right-10 -bottom-10 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div>
          <div class="flex items-center justify-between mb-4">
            <span class="bg-amber-600 text-white text-[11px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider">
              디월트 & 밀워키 공식 인증관
            </span>
            <span class="text-xs text-slate-400 font-mono">DISPATCH SLA 35-MIN</span>
          </div>
          <h2 class="text-2xl sm:text-3xl font-black leading-tight tracking-tight mb-2">
            18V 브러시리스 파워 라인업<br>
            <span class="text-amber-400">현장 특가 긴급 공급전</span>
          </h2>
          <p class="text-slate-300 text-xs sm:text-sm mb-6 font-normal">
            전국 3,420개 거점 도매상 실시간 재고 연동. 현장 출고 즉시 사은 배터리 증정 및 1시간 내 현장 도착!
          </p>
          <div class="grid grid-cols-3 gap-3 mb-6 bg-slate-800/80 p-3 rounded-xl border border-slate-700 text-center">
            <div>
              <span class="text-[10px] text-slate-400 block">라인업 특가</span>
              <span class="text-amber-400 font-black text-sm sm:text-base">최대 38% 할인</span>
            </div>
            <div class="border-x border-slate-700">
              <span class="text-[10px] text-slate-400 block">수도권 퀵 평균</span>
              <span class="text-white font-black text-sm sm:text-base">34분 도착</span>
            </div>
            <div>
              <span class="text-[10px] text-slate-400 block">결제 보증</span>
              <span class="text-emerald-400 font-black text-sm sm:text-base">100% 에스크로</span>
            </div>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-3 pt-2">
          <button type="button" onclick="scrollToOrder()" class="bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-lg shadow-md transition flex items-center gap-1.5">
            <span class="material-symbols-outlined text-base">bolt</span>
            현장 긴급 발주서 작성
          </button>
          <button type="button" class="bg-slate-700/80 hover:bg-slate-700 text-slate-200 font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-lg transition">
            기획전 전체보기
          </button>
        </div>
      </div>

      <!-- 우측: 인터랙티브 현장 즉시 퀵 매칭 발주 콘솔 -->
      <div id="quick-order" class="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-200 shadow-md flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
              <h3 class="font-black text-base text-slate-900">현장 즉시 매칭 발주기</h3>
            </div>
            <span class="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              LIVE GEO-MATCH
            </span>
          </div>

          <!-- 주문 유형 선택 탭 -->
          <div class="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-lg mb-4 text-xs font-bold text-slate-600 text-center">
            <button type="button" class="bg-white text-slate-900 py-1.5 rounded shadow-sm flex items-center justify-center gap-1">
              <span class="material-symbols-outlined text-[15px] text-amber-600">bolt</span>1시간 퀵
            </button>
            <button type="button" class="hover:bg-slate-200 py-1.5 rounded transition flex items-center justify-center gap-1">
              <span class="material-symbols-outlined text-[15px]">local_shipping</span>당일 화물
            </button>
            <button type="button" class="hover:bg-slate-200 py-1.5 rounded transition flex items-center justify-center gap-1">
              <span class="material-symbols-outlined text-[15px]">account_balance</span>관공서 견적
            </button>
          </div>

          <!-- 현장 위치 입력 -->
          <div class="space-y-3 text-xs">
            <div>
              <div class="flex justify-between items-center mb-1">
                <label class="font-bold text-slate-700">현장 위치 (사무소/공구·하역지점)</label>
                <button type="button" onclick="getCurrentLocation()" class="text-amber-600 hover:underline flex items-center gap-0.5 text-[11px]">
                  <span class="material-symbols-outlined text-[13px]">my_location</span>현재 GPS 자동지정
                </button>
              </div>
              <div class="relative">
                <span class="material-symbols-outlined absolute left-2.5 top-2.5 text-slate-400 text-base">location_on</span>
                <input type="text" id="siteLocation" value="경기 화성시 동탄첨단산업1로 현장사무소 2번게이트" 
                       class="w-full pl-8 pr-3 py-2 border border-slate-300 rounded-lg text-xs text-slate-800 bg-slate-50 font-medium focus:bg-white focus:outline-none focus:border-amber-500">
              </div>
            </div>

            <!-- 자재 품목 및 수량 입력 -->
            <div>
              <label class="font-bold text-slate-700 block mb-1">필요 자재명, 브랜드, 규격 (쉼표 구분 일괄 입력 가능)</label>
              <textarea id="bulkMaterialInput" rows="3" placeholder="예: 보쉬 18V 임팩트베어툴 1대, 3M 6인치 안전화 2족, PVC 절연테이프 5묶음"
                        class="w-full p-2.5 border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-amber-500 resize-none font-sans"></textarea>
            </div>

            <div class="flex items-center justify-between text-[11px] text-slate-700">
              <label class="flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" checked class="rounded text-amber-600 focus:ring-0">
                반경 10km 이내 거점 철물점 우선 배차
              </label>
              <span class="font-semibold text-amber-600">예상 매칭 3분 내</span>
            </div>
          </div>
        </div>

        <button type="button" onclick="triggerQuickMatch()" class="mt-4 w-full bg-amber-600 hover:bg-amber-500 text-white font-black text-sm py-3 rounded-xl shadow-md transition flex items-center justify-center gap-1.5">
          <span class="material-symbols-outlined text-lg">near_me</span>
          즉시 주변 거점 매칭 & 재고 파악
        </button>
      </div>

    </section>

    <!-- 4. 자재별 전문 카테고리 바로가기 -->
    <section>
      <div class="flex items-center justify-between mb-4">
        <div>
          <span class="text-amber-600 text-xs font-black uppercase tracking-wider">STANDARD CATALOGUE</span>
          <h3 class="font-black text-lg text-slate-900">자재별 전문 카테고리</h3>
        </div>
        <a href="#all-cats" class="text-xs text-slate-700 hover:text-amber-600 font-semibold flex items-center">
          전체보기 <span class="material-symbols-outlined text-sm">chevron_right</span>
        </a>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-3 text-center">
        <a href="#cat1" class="bg-white p-3.5 rounded-xl border border-slate-200 hover:border-amber-500 hover:shadow-md transition group">
          <div class="w-12 h-12 mx-auto mb-2 bg-amber-50 text-amber-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition">
            <span class="material-symbols-outlined text-2xl">home_repair_service</span>
          </div>
          <span class="text-xs font-bold text-slate-800 block">전동공구</span>
          <span class="text-[10px] text-slate-700">SKU 4,810</span>
        </a>
        <a href="#cat2" class="bg-white p-3.5 rounded-xl border border-slate-200 hover:border-amber-500 hover:shadow-md transition group">
          <div class="w-12 h-12 mx-auto mb-2 bg-slate-50 text-slate-700 rounded-lg flex items-center justify-center group-hover:scale-110 transition">
            <span class="material-symbols-outlined text-2xl">build</span>
          </div>
          <span class="text-xs font-bold text-slate-800 block">수공구</span>
          <span class="text-[10px] text-slate-700">SKU 6,290</span>
        </a>
        <a href="#cat3" class="bg-white p-3.5 rounded-xl border border-slate-200 hover:border-amber-500 hover:shadow-md transition group">
          <div class="w-12 h-12 mx-auto mb-2 bg-amber-50 text-amber-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition">
            <span class="material-symbols-outlined text-2xl">bolt</span>
          </div>
          <span class="text-xs font-bold text-slate-800 block">전기·조명</span>
          <span class="text-[10px] text-slate-700">SKU 12,400</span>
        </a>
        <a href="#cat4" class="bg-white p-3.5 rounded-xl border border-slate-200 hover:border-amber-500 hover:shadow-md transition group">
          <div class="w-12 h-12 mx-auto mb-2 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition">
            <span class="material-symbols-outlined text-2xl">water_drop</span>
          </div>
          <span class="text-xs font-bold text-slate-800 block">배관·설비</span>
          <span class="text-[10px] text-slate-700">SKU 9,150</span>
        </a>
        <a href="#cat5" class="bg-white p-3.5 rounded-xl border border-slate-200 hover:border-amber-500 hover:shadow-md transition group">
          <div class="w-12 h-12 mx-auto mb-2 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition">
            <span class="material-symbols-outlined text-2xl">health_and_safety</span>
          </div>
          <span class="text-xs font-bold text-slate-800 block">안전·보호구</span>
          <span class="text-[10px] text-slate-700">SKU 5,120</span>
        </a>
        <a href="#cat6" class="bg-white p-3.5 rounded-xl border border-slate-200 hover:border-amber-500 hover:shadow-md transition group">
          <div class="w-12 h-12 mx-auto mb-2 bg-purple-50 text-purple-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition">
            <span class="material-symbols-outlined text-2xl">hardware</span>
          </div>
          <span class="text-xs font-bold text-slate-800 block">소모·체결재</span>
          <span class="text-[10px] text-slate-700">SKU 18,300</span>
        </a>
        <a href="#cat7" class="bg-white p-3.5 rounded-xl border border-slate-200 hover:border-amber-500 hover:shadow-md transition group">
          <div class="w-12 h-12 mx-auto mb-2 bg-rose-50 text-rose-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition">
            <span class="material-symbols-outlined text-2xl">square_foot</span>
          </div>
          <span class="text-xs font-bold text-slate-800 block">측정·레벨기</span>
          <span class="text-[10px] text-slate-700">SKU 3,420</span>
        </a>
        <a href="partner.html" class="bg-amber-50/70 p-3.5 rounded-xl border border-amber-300 hover:border-amber-600 hover:shadow-md transition group">
          <div class="w-12 h-12 mx-auto mb-2 bg-amber-600 text-white rounded-lg flex items-center justify-center group-hover:scale-110 transition shadow-sm">
            <span class="material-symbols-outlined text-2xl">request_quote</span>
          </div>
          <span class="text-xs font-black text-amber-700 block">대량발주견적</span>
          <span class="text-[10px] text-amber-600 font-bold">최대 35% 할인</span>
        </a>
      </div>
    </section>

    <!-- 5. 오늘만 반짝 특가 & 실시간 인기 베스트 -->
    <section>
      <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div class="flex items-center gap-2">
          <span class="bg-rose-600 text-white text-[11px] font-black px-2 py-0.5 rounded flex items-center gap-1">
            <span class="material-symbols-outlined text-sm">flash_on</span>플래시 특
          </span>
          <h3 class="font-black text-lg text-slate-900">오늘만 반짝 특가 & 실시간 인기 베스트</h3>
          <span class="text-xs font-mono font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
            🕒 14:18:09 남음
          </span>
        </div>
        <div class="flex items-center gap-2 text-xs">
          <button type="button" class="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-3 py-1 rounded transition">전체 실시간 순위</button>
          <button type="button" class="text-slate-700 hover:text-slate-700">1시간 퀵 가능 품목만</button>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <!-- 상품 1: 보쉬 임팩드라이버 -->
        <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:shadow-md transition flex flex-col justify-between">
          <div>
            <div class="relative bg-slate-100 rounded-lg aspect-square mb-3 flex items-center justify-center overflow-hidden">
              <span class="absolute top-2 left-2 bg-amber-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">당일출발</span>
              <span class="absolute top-2 right-2 bg-slate-900/80 text-white text-[10px] px-1.5 py-0.5 rounded">잔여 14개</span>
              <span class="material-symbols-outlined text-5xl text-slate-300">electric_bolt</span>
            </div>
            <div class="text-[11px] text-slate-700 font-semibold">보쉬 (BOSCH) · SKU: GDR-18V</div>
            <h4 class="font-bold text-sm text-slate-900 mt-1 leading-snug">18V 충전 임팩트 드라이버 키트 (GDR 18V-200)</h4>
            <div class="text-[11px] text-emerald-600 font-medium mt-1 flex items-center gap-1">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>동탄·기흥 거점 즉시 출고 가능
            </div>
          </div>
          <div class="mt-4 pt-3 border-t border-slate-100">
            <div class="flex items-baseline justify-between mb-2">
              <span class="text-xs font-bold text-rose-600">24%</span>
              <div class="text-right">
                <span class="text-[11px] text-slate-700 line-through">249,000원</span>
                <span class="font-black text-base text-slate-900 block">189,000원</span>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-2 text-xs font-bold">
              <button onclick="addToCart('보쉬 18V 임팩트 드라이버', 189000)" class="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 py-2 rounded transition">담기</button>
              <button onclick="orderQuick('보쉬 18V 임팩트 드라이버', 189000)" class="w-full bg-amber-600 hover:bg-amber-500 text-white py-2 rounded transition">즉시 퀵발주</button>
            </div>
          </div>
        </div>

        <!-- 상품 2: 3M 안전화 -->
        <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:shadow-md transition flex flex-col justify-between">
          <div>
            <div class="relative bg-slate-100 rounded-lg aspect-square mb-3 flex items-center justify-center overflow-hidden">
              <span class="absolute top-2 left-2 bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">KCs안전인증완료</span>
              <span class="absolute top-2 right-2 bg-slate-900/80 text-white text-[10px] px-1.5 py-0.5 rounded">잔여 32족</span>
              <span class="material-symbols-outlined text-5xl text-slate-300">footprint</span>
            </div>
            <div class="text-[11px] text-slate-700 font-semibold">3M 안전공학 · SKU: 3M-SG60</div>
            <h4 class="font-bold text-sm text-slate-900 mt-1 leading-snug">6인치 방수 절연 안전화 (Super-Grip 에디션)</h4>
            <div class="text-[11px] text-slate-700 font-medium mt-1">10족 이상 주문 시 화물운임 무료 지원</div>
          </div>
          <div class="mt-4 pt-3 border-t border-slate-100">
            <div class="flex items-baseline justify-between mb-2">
              <span class="text-xs font-bold text-rose-600">18%</span>
              <div class="text-right">
                <span class="text-[11px] text-slate-700 line-through">76,000원</span>
                <span class="font-black text-base text-slate-900 block">62,000원</span>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-2 text-xs font-bold">
              <button onclick="addToCart('3M 6인치 절연 안전화', 62000)" class="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 py-2 rounded transition">담기</button>
              <button onclick="orderQuick('3M 6인치 절연 안전화', 62000)" class="w-full bg-amber-600 hover:bg-amber-500 text-white py-2 rounded transition">즉시 퀵발주</button>
            </div>
          </div>
        </div>

        <!-- 상품 3: PVC 절연테이프 번들 -->
        <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:shadow-md transition flex flex-col justify-between">
          <div>
            <div class="relative bg-slate-100 rounded-lg aspect-square mb-3 flex items-center justify-center overflow-hidden">
              <span class="absolute top-2 left-2 bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">대량할인</span>
              <span class="absolute top-2 right-2 bg-slate-900/80 text-white text-[10px] px-1.5 py-0.5 rounded">재고여유</span>
              <span class="material-symbols-outlined text-5xl text-slate-300">tape</span>
            </div>
            <div class="text-[11px] text-slate-700 font-semibold">삼화전기 · SKU: SH-T10</div>
            <h4 class="font-bold text-sm text-slate-900 mt-1 leading-snug">PVC 난연 절연테이프 10개입 번들 (흑/청/적)</h4>
            <div class="text-[11px] text-slate-700 font-medium mt-1">KC안전인증 / 전선 배선 마감용</div>
          </div>
          <div class="mt-4 pt-3 border-t border-slate-100">
            <div class="flex items-baseline justify-between mb-2">
              <span class="text-xs font-bold text-rose-600">10%</span>
              <div class="text-right">
                <span class="text-[11px] text-slate-700 line-through">5,000원</span>
                <span class="font-black text-base text-slate-900 block">4,500원</span>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-2 text-xs font-bold">
              <button onclick="addToCart('PVC 절연테이프 10개입', 4500)" class="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 py-2 rounded transition">담기</button>
              <button onclick="orderQuick('PVC 절연테이프 10개입', 4500)" class="w-full bg-amber-600 hover:bg-amber-500 text-white py-2 rounded transition">즉시 퀵발주</button>
            </div>
          </div>
        </div>

        <!-- 상품 4: 스탠리 8M 줄자 -->
        <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:shadow-md transition flex flex-col justify-between">
          <div>
            <div class="relative bg-slate-100 rounded-lg aspect-square mb-3 flex items-center justify-center overflow-hidden">
              <span class="absolute top-2 left-2 bg-amber-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">당일출발</span>
              <span class="absolute top-2 right-2 bg-slate-900/80 text-white text-[10px] px-1.5 py-0.5 rounded">잔여 8개</span>
              <span class="material-symbols-outlined text-5xl text-slate-300">straighten</span>
            </div>
            <div class="text-[11px] text-slate-700 font-semibold">스탠리 (STANLEY) · SKU: ST-8M</div>
            <h4 class="font-bold text-sm text-slate-900 mt-1 leading-snug">8M 고강도 마그네틱 줄자 (오토락 시스템)</h4>
            <div class="text-[11px] text-emerald-600 font-medium mt-1 flex items-center gap-1">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>수도권 전지역 1시간 퀵 출고 가능
            </div>
          </div>
          <div class="mt-4 pt-3 border-t border-slate-100">
            <div class="flex items-baseline justify-between mb-2">
              <span class="text-xs font-bold text-rose-600">12%</span>
              <div class="text-right">
                <span class="text-[11px] text-slate-700 line-through">16,900원</span>
                <span class="font-black text-base text-slate-900 block">14,800원</span>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-2 text-xs font-bold">
              <button onclick="addToCart('스탠리 8M 마그네틱 줄자', 14800)" class="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 py-2 rounded transition">담기</button>
              <button onclick="orderQuick('스탠리 8M 마그네틱 줄자', 14800)" class="w-full bg-amber-600 hover:bg-amber-500 text-white py-2 rounded transition">즉시 퀵발주</button>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- 6. B2B 인프라 서비스 안내 (관공서 / 에스크로 / 도매상 파트너) -->
    <section id="gov-section" class="bg-gradient-to-r from-slate-100 via-white to-slate-100 rounded-2xl p-6 border border-slate-200">
      <div class="mb-4">
        <span class="text-amber-600 text-xs font-black uppercase tracking-wider">ENTERPRISE SOLUTION</span>
        <h3 class="font-black text-lg text-slate-900">건설사·관공서·유통 도매상을 위한 B2B 특화 인프라</h3>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div class="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mb-3">
              <span class="material-symbols-outlined text-2xl">account_balance</span>
            </div>
            <h4 class="font-bold text-sm text-slate-900 mb-1">관공서·공공조달 원스톱 서비스</h4>
            <p class="text-xs text-slate-600 leading-relaxed mb-3">
              나라장터 물품식별번호 100% 매핑. 행정안전부 e호조 지출원인행위 후불정산 협약 및 승인서류 4종 즉시발급 지원.
            </p>
            <ul class="text-[11px] text-slate-700 space-y-1 mb-4">
              <li class="flex items-center gap-1.5">
                <span class="material-symbols-outlined text-emerald-500 text-sm">check_circle</span>
                서류 4종(사업자, 통장, 견적, 승낙사항) ZIP 자동 생성
              </li>
              <li class="flex items-center gap-1.5">
                <span class="material-symbols-outlined text-emerald-500 text-sm">check_circle</span>
                행정안전부·지자체 e호조 시스템 후불결제 공식지원
              </li>
            </ul>
          </div>
          <button type="button" class="w-full py-2 bg-slate-50 hover:bg-slate-100 text-blue-700 font-bold text-xs rounded-lg border border-blue-200 transition">
            공공조달 전용 계정 등록 &rarr;
          </button>
        </div>

        <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div class="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
              <span class="material-symbols-outlined text-2xl">verified_user</span>
            </div>
            <h4 class="font-bold text-sm text-slate-900 mb-1">100% 에스크로 & 불량 긴급재출고</h4>
            <p class="text-xs text-slate-600 leading-relaxed mb-3">
              현장 인수 모바일 PIN 서명 완료 시 대금 지급. 오배송·파손 발생 시 30분 내 인근 거점 재출고 지원.
            </p>
            <ul class="text-[11px] text-slate-700 space-y-1 mb-4">
              <li class="flex items-center gap-1.5">
                <span class="material-symbols-outlined text-emerald-500 text-sm">check_circle</span>
                현장 반장 스마트폰 PIN 인증 에스크로 정산 (미수금 0원)
              </li>
              <li class="flex items-center gap-1.5">
                <span class="material-symbols-outlined text-emerald-500 text-sm">check_circle</span>
                규격 불일치 시 직송 배차비 플랫폼 100% 부담
              </li>
            </ul>
          </div>
          <button type="button" class="w-full py-2 bg-slate-50 hover:bg-slate-100 text-emerald-700 font-bold text-xs rounded-lg border border-emerald-200 transition">
            보증 정책 규정집 열람 &rarr;
          </button>
        </div>

        <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div class="w-10 h-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center mb-3">
              <span class="material-symbols-outlined text-2xl">storefront</span>
            </div>
            <h4 class="font-bold text-sm text-slate-900 mb-1">전국 철물·공구 도매 파트너스</h4>
            <p class="text-xs text-slate-600 leading-relaxed mb-3">
              보유 재고 POS 바코드 연동으로 지역 건설 현장 자동 매칭. 3,420개 거점 실시간 재고 공유망 참여.
            </p>
            <ul class="text-[11px] text-slate-700 space-y-1 mb-4">
              <li class="flex items-center gap-1.5">
                <span class="material-symbols-outlined text-emerald-500 text-sm">check_circle</span>
                신규 입점 1개월 판매 수수료 0% 프로모션
              </li>
              <li class="flex items-center gap-1.5">
                <span class="material-symbols-outlined text-emerald-500 text-sm">check_circle</span>
                대신·한진 B2B 화물 송장 원클릭 자동 연동
              </li>
            </ul>
          </div>
          <a href="partner.html" class="w-full py-2 bg-amber-50 hover:bg-amber-100 text-amber-700 font-bold text-xs rounded-lg border border-amber-300 transition text-center block">
            파트너 입점 가이드 확인 &rarr;
          </a>
        </div>

      </div>
    </section>

    <!-- 7. 긴급 기술 및 배차 고객센터 배너 -->
    <section class="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
      <div class="flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-amber-600 text-white flex items-center justify-center flex-shrink-0 shadow-md">
          <span class="material-symbols-outlined text-2xl">support_agent</span>
        </div>
        <div>
          <span class="text-[11px] font-bold text-amber-600">만물상 기업지원 전담팀</span>
          <h4 class="font-black text-base text-slate-900">현장 기술상담 센터</h4>
          <p class="text-xs text-slate-700">평일 07:00 ~ 18:00 (새벽 현장 직출고 대응) / 도면 기반 소요 자재 일괄 산출 및 맞춤형 현장 하차 배치 지원</p>
        </div>
      </div>
      <div class="flex items-center gap-3">
        <a href="tel:1588-4900" class="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow transition">
          <span class="material-symbols-outlined text-base text-amber-400">call</span>
          1588-4900
        </a>
        <button type="button" onclick="alert('카카오톡 채널 @만물상PRO 1:1 상담창으로 연결됩니다.')" class="flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-950 px-5 py-2.5 rounded-xl font-bold text-sm shadow transition">
          <span class="material-symbols-outlined text-base">chat</span>
          실시간 카카오톡 현장상담
        </button>
      </div>
    </section>

  </main>

  <!-- 8. 법적 사업자 정보 및 푸터 -->
  <footer class="bg-slate-950 text-slate-400 text-xs mt-12 border-t border-slate-800">
    <div class="max-w-7xl mx-auto px-4 py-10">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 pb-8 border-b border-slate-800">
        
        <div>
          <h5 class="text-white font-bold text-sm mb-3">고객감동 직통센터</h5>
          <div class="text-2xl font-black text-amber-500 mb-1">1588-4900</div>
          <p class="text-[11px] text-slate-700 leading-relaxed mb-3">
            평일 07:00 ~ 18:00 (새벽 배송 관제팀 상시대기)<br>
            점심시간: 12:00 ~ 13:00 (공휴일 긴급배차 가능)
          </p>
          <div class="flex gap-2">
            <button class="bg-slate-900 hover:bg-slate-800 text-slate-300 text-[11px] px-2.5 py-1.5 rounded border border-slate-700 transition">1:1 실시간 카톡상담</button>
            <button class="bg-slate-900 hover:bg-slate-800 text-slate-300 text-[11px] px-2.5 py-1.5 rounded border border-slate-700 transition">화물 배차조회</button>
          </div>
        </div>

        <div>
          <h5 class="text-white font-bold text-sm mb-3">B2B 기업 및 관공서 서비스</h5>
          <ul class="space-y-1.5 text-[11px] text-slate-700">
            <li><a href="#" class="hover:text-slate-300">대량 자재 발주·견적의뢰서</a></li>
            <li><a href="#" class="hover:text-slate-300">나라장터·공공조달 e호조 상담</a></li>
            <li><a href="#" class="hover:text-slate-300">법인 결제 전용 후불 결제신청</a></li>
            <li><a href="#" class="hover:text-slate-300">전자세금계산서 발행 내역조회</a></li>
          </ul>
        </div>

        <div>
          <h5 class="text-white font-bold text-sm mb-3">파트너 및 제조사 협력</h5>
          <ul class="space-y-1.5 text-[11px] text-slate-700">
            <li><a href="partner.html" class="text-amber-400 font-semibold hover:underline">전국 거점 철물·공구점 입점안내</a></li>
            <li><a href="#" class="hover:text-slate-300">만물상 통합 재고공유 API 시스템</a></li>
            <li><a href="#" class="hover:text-slate-300">대신·한진 B2B 직송 화물연계 규정</a></li>
            <li><a href="#" class="hover:text-slate-300">공구 및 설비자재 납품제안</a></li>
          </ul>
        </div>

        <div>
          <div class="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <div class="flex items-center gap-2 text-emerald-400 font-bold text-xs mb-1.5">
              <span class="material-symbols-outlined text-base">security</span>
              에스크로 구매안전 인증사업장
            </div>
            <p class="text-[11px] text-slate-700 leading-relaxed mb-3">
              고객님의 결제대금은 현장 PIN 수령 확인 시까지 에스크로 서비스에 의해 안전하게 보관됩니다.
            </p>
            <div class="flex items-center gap-3 text-[10px] text-slate-700">
              <span class="flex items-center gap-1"><span class="material-symbols-outlined text-[13px] text-emerald-500">check</span>ISO 9001 인증</span>
              <span class="flex items-center gap-1"><span class="material-symbols-outlined text-[13px] text-emerald-500">check</span>KC 인증 정품보증</span>
            </div>
          </div>
        </div>

      </div>

      <!-- 전자상거래법 법적 표기 고시 -->
      <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-[11px] text-slate-700">
        <div>
          <div class="flex flex-wrap gap-x-3 gap-y-1 text-slate-400 mb-1">
            <span>(주)만물상네트워크</span>
            <span>대표이사: 박숙경</span>
            <span>사업자등록번호: 120-88-99412</span>
            <span>통신판매업신고: 제2024-경기화성-0812호</span>
          </div>
          <div class="text-slate-700">
            본사 및 물류관제센터: 경기도 수원시 팔달구 권광로205 삼성화재 사옥 14층 | 개인정보보호책임자: 박자재
          </div>
          <div class="mt-1 text-slate-700">
            공식 도메인: <a href="https://manmulsangnetwork.com" class="text-emerald-400 underline">https://manmulsangnetwork.com</a>
          </div>
        </div>
        <div class="flex items-center gap-4 text-xs text-slate-400 flex-shrink-0">
          <a href="#" class="hover:text-white">이용약관</a>
          <span class="text-slate-800">|</span>
          <a href="#" class="text-slate-200 font-bold hover:underline">개인정보처리방침</a>
          <span class="text-slate-800">|</span>
          <a href="#" class="hover:text-white">기업구매약관</a>
          <span class="text-slate-800">|</span>
          <a href="#" class="hover:text-white">안전보건관리방침</a>
        </div>
      </div>

      <div class="text-center text-[10px] text-slate-700 mt-6 pt-6 border-t border-slate-900">
        Copyright © 2025 MANMULSANG Industrial Network Corp. All Rights Reserved. 산업자재 및 공구 전자상거래 표준 시스템 준수
      </div>
    </div>
  </footer>

  <!-- 장바구니/퀵발주 인터랙션 스크립트 -->
  <script>
    let cartCount = 3;

    function handleSearch() {
      const query = document.getElementById('mainSearchInput').value.trim();
      if(!query) {
        alert('검색어를 입력해 주세요 (예: 18V 임팩트, 볼트, 전선 등)');
        return;
      }
      alert(`[만물상 PRO] 전국 3,420개 거점 도매상에서 '${query}' 자재 실시간 재고를 조회합니다.`);
    }

    function setSearch(tag) {
      document.getElementById('mainSearchInput').value = tag.replace('#', '');
      handleSearch();
    }

    function getCurrentLocation() {
      document.getElementById('siteLocation').value = '경기 수원시 팔달구 권광로205 현장인근';
      alert('현재 위치가 GPS 기반으로 자동 설정되었습니다: 경기 수원시 팔달구 권광로205');
    }

    function triggerQuickMatch() {
      const location = document.getElementById('siteLocation').value;
      const materials = document.getElementById('bulkMaterialInput').value;
      if(!materials.trim()) {
        alert('발주하실 자재 품목을 입력해 주세요.');
        document.getElementById('bulkMaterialInput').focus();
        return;
      }
      alert(`[즉시 매칭 시작]\n배송지: ${location}\n요청자재: ${materials}\n\n반경 10km 이내 최우선 도매상 3곳에 즉시 출고 알림이 전송되었습니다.`);
    }

    function addToCart(title, price) {
      cartCount++;
      document.getElementById('cartCountBadge').innerText = cartCount;
      alert(`장바구니에 [${title}] 담겼습니다! (현재 ${cartCount}개 품목)`);
    }

    function orderQuick(title, price) {
      const confirmOrder = confirm(`[1시간 특급 퀵발주]\n품목: ${title}\n금액: ${price.toLocaleString()}원\n\n현재 위치로 즉시 배차를 호출하시겠습니까?`);
      if(confirmOrder) {
        alert('가장 가까운 파트너 도매상에 오더가 접수되어 배민/오토바이 라이더가 호출되었습니다!');
      }
    }

    function openCart() {
      alert(`장바구니에 총 ${cartCount}개의 현장 자재가 담겨 있습니다.\n결제창으로 이동하시겠습니까?`);
    }

    function scrollToOrder() {
      document.getElementById('quick-order').scrollIntoView({ behavior: 'smooth' });
    }
  </script>
</body>
</html>

