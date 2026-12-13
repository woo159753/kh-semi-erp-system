### ERP 통합 관리 시스템

React 기반의 웹 ERP 프로젝트로, 프로젝트와 일정부터 고객, 이커머스, 커뮤니티, 재무, 인사, 품질 보증까지 여러 업무를 한 화면에서 관리할 수 있도록 구성했습니다.



##### 주요기능

|영역|주요 기능|
|-|-|
|로그인 / 회원가입|로그인, 회원가입, 로그인 정보의 세션 저장 및 관리자 분기|
|프로젝트|프로젝트 등록·수정, 업무 관리, 내 프로젝트·내 업무 및 체크리스트|
|일정 관리|일정 현황, 프로젝트 일정, 내 일정, 일정 등록·수정|
|고객 관리|고객 정보, 문의, 프로젝트 요청 관리|
|이커머스|상품, 주문, 리뷰, 홈페이지 레이아웃 편집 및 미리보기|
|커뮤니티|게시글 목록·상세·작성·수정, 내 글, 댓글|
|재무 관리|예산, 거래 내역, 재무 현황|
|인사 관리|사원, 근태, 휴가 관리 및 대시보드|
|품질 관리|테스트, 테스트 결과, 결함 관리|

##### 

##### 기술 구성

프론트엔드: React, JavaScript, CSS

라우팅: React Router (BrowserRouter, Routes, Route)

HTTP 통신: Axios 및 Fetch API

날짜 처리: Day.js (사용 컴포넌트 기준)

상태 관리: React Hooks (useState, useEffect 등), 커스텀 useFetch Hook

로그인 정보: sessionStorage 사용



##### 프론트엔드 구조

src/

├── index.js, index.css

├── App.js, App.css

├── css/				# 공통 및 기능별 스타일시트

├── login/                 	# 로그인, 회원가입

│   ├── Login.js

│   ├── Signup.js

│   └── login.css

└── main/

&#x20;   ├── Main.js           	# 데이터 조회, 관리자 분기, 하위 라우팅

&#x20;   ├── Header.js

&#x20;   ├── Aside.js

&#x20;   ├── dependence/        	# 공통 컴포넌트, 함수, Hook, 검색 UI

&#x20;   ├── home/              	# 관리자/개인 홈

&#x20;   ├── prjt/              	# 프로젝트, 업무, 체크리스트

&#x20;   ├── sch/               	# 일정, 달력, 차트

&#x20;   ├── crm/               	# 고객, 문의, 프로젝트 요청

&#x20;   ├── ecm/               	# 상품, 주문, 리뷰, 레이아웃

&#x20;   │   └── preview/       	# 쇼핑몰 미리보기 및 상세 화면

&#x20;   ├── cmnt/              	# 커뮤니티

&#x20;   ├── fm/                	# 재무

&#x20;   ├── hrm/               	# 인사, 근태, 휴가

&#x20;   └── qa/                	# 테스트, 결과, 결함



##### 주요 공통 파일

###### (main/dependence/\*)

|파일|역할|
|-|-|
|CustomHook.js|useFetch(url)을 통한 조회 상태 및 재조회 함수 관리|
|SearchCpnt.js|사원·프로젝트·테스트·고객 검색 컴포넌트|
|Cpnt.js|공통 UI 컴포넌트|
|ProjectCpnt.js|프로젝트 관련 공통 UI|
|ScheduleCpnt.js|일정 관련 공통 UI|
|Func.js|공통 처리 함수|
|Arr.js|공통 선택 항목 및 배열 관련 정의|



##### 화면 이동 및 데이터 흐름

/ :			 로그인

/signup : 		회원가입

/main/:empid/\* : 	ERP 메인 및 하위 기능



Main.js에서 공통 데이터를 조회하고 필요한 하위 페이지에 props로 전달합니다.

sessionStorage의 empl 정보를 바탕으로 사용자 ID와 관리자 여부를 확인합니다.

일부 등록·수정 화면과 HRM·재무·QA의 특정 화면은 관리자 조건에 따라 라우트가 구성됩니다.

