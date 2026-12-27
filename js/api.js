export const BASE_URL = "https://panda-market-api.vercel.app";

// Article용: .then 방식
export function requestWithThen(path, options, errorMessage) {
  return fetch(`${BASE_URL}${path}`, options).then((response) => {
    if (!response.ok) {
      throw new Error(`${errorMessage}: ${response.status}`);
    }
    return response.json();
  });
}

// Product용: async / await 방식
export async function requestWithAwait(path, options, errorMessage) {
  const response = await fetch(`${BASE_URL}${path}`, options);

  if (!response.ok) {
    throw new Error(`${errorMessage}: ${response.status}`);
  }

  return response.json();
}
// POST, PATCH 공통 요청 옵션
export function jsonOptions(method, body) {
  return {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  };
}

export function getProducts(
  { page = 1, pageSize = 10, orderBy = "recent", keyword = "" } = {},
  signal,
) {
  const query = new URLSearchParams({ page, pageSize, orderBy });

  if (keyword) query.set("keyword", keyword);

  return requestWithAwait(
    `/products?${query}`,
    { signal },
    "상품을 불러오지 못했어요",
  );
}
// 비어 있는 필수값 찾기 (0은 유효한 값)
export function getMissingFields(data, fields) {
  return fields.filter((field) => {
    const value = data[field];
    if (Array.isArray(value)) return value.length === 0;
    return value === undefined || value === null || String(value).trim() === "";
  });
}
