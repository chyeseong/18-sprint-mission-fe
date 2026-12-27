export const BASE_URL = "https://panda-market-api.vercel.app";

// Article용: .then / .catch 방식
export function requestWithThen(path, options, errorMessage) {
  return fetch(`${BASE_URL}${path}`, options)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`${errorMessage}: ${response.status}`);
      }
      return response.json();
    })
    .catch((error) => {
      console.error(error);
      throw error;
    });
}

// Product용: async / await 방식
export async function requestWithAwait(path, options, errorMessage) {
  try {
    const response = await fetch(`${BASE_URL}${path}`, options);

    if (!response.ok) {
      throw new Error(`${errorMessage}: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    if (error.name !== "AbortError") console.error(error);
    throw error;
  }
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
