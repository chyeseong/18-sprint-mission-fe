# 스프린트 미션 4 - 판다마켓 중고마켓

React로 만든 반응형 중고마켓 페이지입니다.

## 실행 방법

```bash
npm install
npm run dev
```

- 중고마켓: `/`
- 랜딩 페이지: `/main.html`

## 요구사항 체크리스트

### 기본 요구사항

- [x] GitHub에 스프린트 미션 PR 생성
- [x] React 사용
- [x] PC, Tablet, Mobile 디자인의 중고마켓 페이지
- [x] 중고마켓 페이지를 `/`에 표시
- [x] 상단 네비게이션 바와 푸터를 랜딩 페이지와 같은 규칙으로 구성
- [x] `GET /products`로 상품 데이터 조회
  - [x] 페이지네이션
  - [x] 최신순 / 좋아요순 드롭다운 정렬
  - [x] 상품 검색
- [x] 베스트 상품은 `orderBy=favorite`으로 조회

### 심화 요구사항

- [x] 커스텀 hook 활용 (`usePageSize`, `useProducts`)
- [x] 화면 크기별 카드 열 수 적용
- [x] 화면 크기에 맞춰 `pageSize` 설정

| 화면    | 너비           | 베스트 상품 | 전체 상품 (`pageSize`) |
| ------- | -------------- | ----------- | ---------------------- |
| Desktop | 1200px 이상    | 4열         | 5열 (10개)             |
| Tablet  | 744px ~ 1199px | 2열         | 3열 (6개)              |
| Mobile  | 743px 이하     | 1열         | 2열 (4개)              |

## 폴더 구조

```
src/
├─ components/   Navbar, Footer, BestProducts, AllProducts, ProductCard, Pagination
├─ hooks/        usePageSize, useProducts
├─ pages/        MarketPage, market.css
├─ App.jsx
└─ main.jsx
js/api.js        API 요청
public/img/      이미지
```

## 추가 작업

- 이전 요청 취소 처리 (`AbortController`)
- 랜딩 페이지 태블릿·모바일 대응 (시안 없이 임의로 정한 값)

## 미션 3 피드백 반영

- `createArticle`, `patchArticle`이 인자를 객체로 받도록 변경해 순서 실수를 방지
- `api.js`의 에러 출력을 제거하고 호출하는 쪽에서만 출력해 중복 제거
- 게시글·상품 생성 요청 전에 필수값 검증 추가

## 멘토님께 궁금한 점

1. 랜딩·로그인 페이지는 HTML, 중고마켓은 React라서 `Navbar`와 `Footer` 코드가 두 벌입니다. 이렇게 섞인 상태에서는 어떻게 관리하는 것이 좋을까요?
2. 화면 크기 기준이 `usePageSize`와 CSS 미디어 쿼리에 각각 적혀 있습니다. 한 곳에서 관리하는 좋은 방법이 있을까요?
3. 화면 크기가 바뀔 때 1페이지로 돌아가도록 `page`와 `pageSize`를 하나의 state로 관리했습니다. 더 나은 방법이 있을까요?
4. 지금은 API 에러를 콘솔에만 출력합니다. 로딩과 에러 상태는 커스텀 훅에서 관리하는 것이 좋을까요?
