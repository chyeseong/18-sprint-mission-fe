import {
  getArticleList,
  getArticle,
  createArticle,
  patchArticle,
  deleteArticle,
} from "./services/ArticleService.js";

import {
  getProductList,
  getProduct,
  createProduct,
  patchProduct,
  deleteProduct,
} from "./services/ProductService.js";

// 게시글 API 테스트
async function testArticleCRUD() {
  try {
    const articles = await getArticleList();
    console.log("게시글 목록:", articles);

    const newArticle = await createArticle({
      title: "미션 3 테스트 게시글",
      content: "게시글 CRUD 테스트입니다.",
      image: "https://picsum.photos/300/300",
    });
    console.log("게시글 생성:", newArticle);

    const articleId = newArticle.id;

    const article = await getArticle(articleId);
    console.log("게시글 상세 조회:", article);

    const updatedArticle = await patchArticle(articleId, {
      title: "미션 3 수정 게시글",
      content: "게시글 수정 테스트입니다.",
    });
    console.log("게시글 수정:", updatedArticle);

    const deletedArticle = await deleteArticle(articleId);
    console.log("게시글 삭제:", deletedArticle);
  } catch (error) {
    console.error("게시글 API 테스트 실패:", error);
  }
}

// 상품 API 테스트
async function testProductCRUD() {
  try {
    const products = await getProductList();
    console.log("상품 목록:", products);

    const newProduct = await createProduct({
      name: "미션 3 테스트 상품",
      description: "상품 CRUD 테스트입니다.",
      price: 10000,
      tags: ["미션3", "테스트"],
      images: ["https://picsum.photos/300/300"],
    });
    console.log("상품 생성:", newProduct);

    const productId = newProduct.id;

    const product = await getProduct(productId);
    console.log("상품 상세 조회:", product);

    const updatedProduct = await patchProduct(productId, {
      name: "미션 3 수정 상품",
      description: "상품 수정 테스트입니다.",
      price: 15000,
      tags: ["미션3", "수정"],
    });
    console.log("상품 수정:", updatedProduct);

    const deletedProduct = await deleteProduct(productId);
    console.log("상품 삭제:", deletedProduct);
  } catch (error) {
    console.error("상품 API 테스트 실패:", error);
  }
}

// 에러 케이스 테스트
async function testErrorCases() {
  // Article: .then/.catch 방식 확인
  try {
    await getArticle(99999999);
  } catch (error) {
    console.log("Article 에러 처리 확인:", error.message);
  }

  // Product: async/await 방식 확인
  try {
    await getProduct(99999999);
  } catch (error) {
    console.log("Product 에러 처리 확인:", error.message);
  }
}

// API 테스트 실행
async function main() {
  await testArticleCRUD();
  await testProductCRUD();
  await testErrorCases();
}

main();
