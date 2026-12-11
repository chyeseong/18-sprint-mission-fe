import { BASE_URL } from "../api.js";

//상품 목록 조회
export async function getProductList(
  page = 1,
  pageSize = 10,
  orderBy = "recent",
  keyword = "",
) {
  const params = new URLSearchParams({
    page,
    pageSize,
    orderBy,
    keyword,
  });

  const url = `${BASE_URL}/products?${params}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`상품 목록 조회 실패: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(error);
    throw error;
  }
}

export async function getProduct(productId) {
  const url = `${BASE_URL}/products/${productId}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`상품 상세 조회 실패: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(error);
    throw error;
  }
}
// 상품 생성
// 변경 후
export async function createProduct({
  name,
  description,
  price,
  tags,
  images,
}) {
  const url = `${BASE_URL}/products`;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, description, price, tags, images }),
    });

    if (!response.ok) {
      throw new Error(`상품 생성 실패: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(error);
    throw error;
  }
}
// 상품 수정
export async function patchProduct(productId, data) {
  const url = `${BASE_URL}/products/${productId}`;

  try {
    const response = await fetch(url, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`상품 수정 실패: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(error);
    throw error;
  }
}
// 상품 삭제
export async function deleteProduct(productId) {
  const url = `${BASE_URL}/products/${productId}`;

  try {
    const response = await fetch(url, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error(`상품 삭제 실패: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(error);
    throw error;
  }
}
