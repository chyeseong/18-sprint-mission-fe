import { requestWithAwait, jsonOptions, getMissingFields } from "../api.js";

export async function getProductList(
  page = 1,
  pageSize = 10,
  orderBy = "recent",
  keyword = "",
) {
  const params = new URLSearchParams({ page, pageSize, orderBy, keyword });
  return requestWithAwait(
    `/products?${params}`,
    undefined,
    "상품 목록 조회 실패",
  );
}

export async function getProduct(productId) {
  return requestWithAwait(
    `/products/${productId}`,
    undefined,
    "상품 상세 조회 실패",
  );
}

export async function createProduct(data) {
  const fields = ["name", "description", "price", "tags", "images"];
  const missing = getMissingFields(data, fields);
  if (missing.length > 0) {
    throw new Error(`필수값 누락: ${missing.join(", ")}`);
  }

  const { name, description, price, tags, images } = data;
  return requestWithAwait(
    "/products",
    jsonOptions("POST", { name, description, price, tags, images }),
    "상품 생성 실패",
  );
}
export async function patchProduct(productId, data) {
  return requestWithAwait(
    `/products/${productId}`,
    jsonOptions("PATCH", data),
    "상품 수정 실패",
  );
}

export async function deleteProduct(productId) {
  return requestWithAwait(
    `/products/${productId}`,
    { method: "DELETE" },
    "상품 삭제 실패",
  );
}
