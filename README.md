# 요구 사항 명세서 (PRD): 지역 기반 날씨 정보 웹 서비스

## 1. 프로젝트 개요
* **프로젝트명:** (가칭) SimpleWeather
* **목적:** 사용자가 원하는 지역을 선택하여 직관적이고 정확한 실시간 및 주간 날씨 정보를 확인할 수 있는 모던 웹 애플리케이션 제공
* **주요 기술 스택:** Next.js, Tailwind CSS, shadcn/ui

## 2. 사용자 기능 요구 사항 (Functional Requirements)
* **지역 검색 및 선택 기능:**
  * 검색창을 통한 국내/해외 지역 검색 (자동 완성 및 추천 검색어 지원)
  * 주요 도시(서울, 부산, 제주 등) 퀵 버튼 제공
  * 사용자의 현재 위치를 파악하여 기본 날씨 정보 제공 (Geolocation API 활용)
* **날씨 정보 표시 기능:**
  * **현재 날씨:** 현재 온도, 체감 온도, 날씨 상태(맑음, 흐림, 비 등 아이콘), 습도, 풍속 표시
  * **시간대별 예보:** 오늘 하루 동안의 시간당 온도 및 날씨 변화 (가로 스크롤 형태)
  * **주간 예보:** 향후 7일간의 최저/최고 온도 및 날씨 상태 리스트
* **사용자 설정 및 편의 기능:**
  * 즐겨찾는 지역 추가 및 삭제 (Local Storage 활용하여 비로그인 상태에서도 유지)
  * 다크 모드 / 라이트 모드 테마 전환 (시스템 설정 동기화 포함)

## 3. 비기능 및 기술 요구 사항 (Non-Functional Requirements)
* **프론트엔드 프레임워크:** Next.js (App Router 기반, 빠른 초기 로딩과 SEO 최적화를 위해 SSR/SSG 및 CSR을 적절히 혼용)
* **스타일링 및 UI 구성:** * Tailwind CSS를 활용한 반응형/유틸리티 클래스 기반 스타일링
  * shadcn/ui를 활용하여 접근성 높고 일관된 UI 컴포넌트(Card, Input, Button, ScrollArea 등) 구축
* **반응형 웹 (Responsive Web):** 모바일, 태블릿, 데스크톱 환경 모두에 최적화된 레이아웃 제공 (Mobile-first 디자인 원칙 적용)
* **API 연동 및 상태 관리:** * 외부 날씨 API(예: OpenWeatherMap, 기상청 API 등) 연동
  * 로딩 상태(Skeleton UI) 및 에러 상태 처리를 통한 사용자 경험(UX) 방어

## 4. UI/UX 디자인 요구 사항
* **디자인 컨셉:** 모던(Modern), 심플(Simple), 여백의 미(Minimalism)
* **색상 팔레트:** 콘텐츠를 방해하지 않는 무채색 베이스에, 날씨 상태를 직관적으로 나타내는 포인트 컬러만 제한적으로 사용
* **타이포그래피:** 가독성이 높고 깔끔한 산세리프 폰트(Pretendard 등) 적용
* **아이콘:** UI 요소 전반에 일관된 굵기의 라인 아이콘(Lucide Icons 등)을 적용하여 세련미 강조

## 5. 2차 업데이트 고려 사항 (Phase 2)
* 대기질(미세먼지/초미세먼지) 지수 정보 추가
* 현재 온도 및 날씨에 따른 간단한 옷차림 추천 텍스트 제공
* PWA(Progressive Web App) 설정으로 모바일 네이티브 앱과 유사한 사용 경험 제공

---

## 6. 상세 구현 단계 (Implementation Plan)

### Phase 0: 개발 환경 및 기반 설정 ✅
- [x] shadcn/ui 설치 및 초기화 (Button, Card, Input, ScrollArea, Skeleton)
- [x] Lucide Icons 설치
- [x] Pretendard 폰트 적용
- [x] 다크모드 설정 (next-themes + ThemeProvider)
- [x] 환경변수 설정 (.env.local)

### Phase 1: 프로젝트 구조 및 타입 정의 ✅
- [x] 폴더 구조 생성 (components, hooks, lib, services, types)
- [x] TypeScript 타입 정의 (날씨 데이터, 지역 정보, API 응답)

### Phase 2: API 연동 레이어 ✅
- [x] OpenWeatherMap API 2.5 연동 (무료 티어)
- [x] API 서비스 모듈 구현 (현재 날씨, 시간별/주간 예보)
- [x] 지역 검색 Geocoding API 연동

### Phase 3: 핵심 UI 컴포넌트 개발 ✅
- [x] Header 컴포넌트 (로고, 테마 토글)
- [x] SearchBar 컴포넌트 (자동완성 드롭다운)
- [x] QuickCityButtons 컴포넌트
- [x] CurrentWeatherCard 컴포넌트
- [x] HourlyForecast 컴포넌트 (가로 스크롤)
- [x] WeeklyForecast 컴포넌트
- [x] Skeleton UI 컴포넌트

### Phase 4: 상태 관리 및 기능 구현 ✅
- [x] Geolocation 훅 구현
- [x] 즐겨찾기 기능 (LocalStorage CRUD)
- [x] 테마 전환 기능 (시스템 설정 동기화)

### Phase 5: 페이지 조립 및 반응형 적용 ✅
- [x] 메인 페이지 레이아웃 구성
- [x] 반응형 스타일링 (Mobile-first)
- [x] 에러/빈 상태 UI

### Phase 6: 최적화 및 마무리 ✅
- [x] SEO 메타데이터 설정
- [x] 에러/404/로딩 페이지 추가
- [x] 린트 검사 통과
- [x] 프로덕션 빌드 테스트 완료

---

## 7. 실행 방법

```bash
# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start
```

브라우저에서 http://localhost:3000 접속
