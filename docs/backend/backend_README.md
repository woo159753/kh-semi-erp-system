# ERP 통합 관리 시스템 — Backend

React 기반 ERP 프론트엔드와 연동되는 **Node.js · Express · MySQL 백엔드**입니다. 로그인·회원가입, 프로젝트 및 일정, 고객·상품·주문, 커뮤니티, 재무, 인사, 품질 관리 등의 데이터 API와 이미지 업로드 기능을 제공합니다.

## 기술 스택

|구분|사용 기술|
|-|-|
|런타임|Node.js|
|서버|Express 4|
|데이터베이스|MySQL (`mysql2`)|
|파일 업로드|Multer 2|
|기타|CORS, nodemon (설치 의존성)|

## 폴더 구조

```text
backend/
├── server.js             # Express 서버, 라우터 연결, 정적 이미지 제공 및 업로드 API
├── db.js                 # MySQL 연결
├── uploadImg.js          # Multer 저장 위치 및 파일명 설정
├── package.json          # 의존성 및 실행 스크립트
├── package-lock.json
├── sql/
│   ├── select.js         # 조회 API (GET)
│   ├── insert.js         # 등록 API (POST)
│   ├── update.js         # 수정·승인·반려 API (PUT/PATCH)
│   ├── delete.js         # 삭제 API (DELETE)
│   └── login.js          # 중복 확인, 회원가입, 로그인
└── upload_img/
    ├── mainImg/          # 상품 대표 이미지
    ├── detailImg/        # 상품 상세 이미지
    ├── preview/          # 레이아웃/미리보기 이미지
    └── review/           # 리뷰 이미지 리소스
```

## 주요 기능

|영역|제공 기능 (코드상 확인된 API 기준)|
|-|-|
|계정|이메일 중복 확인, 회원가입, 로그인|
|프로젝트·업무|프로젝트·업무·체크리스트 조회/등록/수정/삭제, 진행률 갱신|
|일정|개인 일정 조회/등록/수정/삭제|
|고객 관리|고객 조회·등록, 문의 및 프로젝트 요청 관리|
|이커머스|상품·주문·리뷰 조회 및 일부 수정, 쇼핑몰 레이아웃 설정|
|커뮤니티|게시글·댓글 조회 및 작성/수정/삭제|
|품질 관리|테스트·결과·결함 조회/등록/수정/삭제|
|재무 관리|예산·거래 내역 조회/등록/수정/삭제|
|인사 관리|직원·부서·근태·휴가 조회 및 관련 관리 작업|
|이미지|디스크 업로드 및 `/images` 경로를 통한 정적 파일 제공|

## 

## 서버 구성

server.js는 JSON 요청과 CORS를 활성화하고 sql/ 폴더의 다섯 라우터를 연결합니다. API에는 별도 공통 접두어가 없으며, 서버 포트는 **3000**으로 지정되어 있습니다.

대표 엔드포인트:

|메서드|경로|용도|
|-|-|-|
|POST|`/login`|로그인|
|POST|`/signup`|회원가입|
|POST|`/duplic`|이메일 중복 확인|
|GET|`/projects`|프로젝트 목록|
|GET|`/tasks`|업무 목록|
|GET|`/schedule`|일정 목록|
|GET|`/customerlist`|고객 목록|
|GET|`/products`|상품 목록|
|GET|`/orders`|주문 목록|
|GET|`/qatest`|QA 테스트 목록|
|GET|`/budgets/all`|예산 목록|
|GET|`/transactions/all`|거래 목록|
|GET|`/attendance`|근태 기록|
|GET|`/leave`|휴가 기록|
|POST|`/uploadImg`|이미지 업로드|

### 

