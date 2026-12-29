# 스프린트 미션 4 - 판다마켓 중고마켓

React로 만든 반응형 중고마켓 페이지입니다.

## 실행 방법

```bash
npm install
npm run dev
```

- 중고마켓: `/`
- 랜딩 페이지: `/main.html`

## 반응형 기준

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
