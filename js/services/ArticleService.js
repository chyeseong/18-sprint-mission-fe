import { BASE_URL } from "../api.js";

export function getArticleList(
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

  const url = `${BASE_URL}/articles?${params}`;

  return fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`게시글 목록 조회 실패: ${response.status}`);
      }

      return response.json();
    })
    .catch((error) => {
      console.error(error);
      throw error;
    });
}
// 게시글 상세 조회
export function getArticle(articleId) {
  const url = `${BASE_URL}/articles/${articleId}`;

  return fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`게시글 상세 조회 실패: ${response.status}`);
      }
      return response.json();
    })
    .catch((error) => {
      console.error(error);
      throw error;
    });
}
export function createArticle(title, content, image) {
  const url = `${BASE_URL}/articles`;

  return fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title,
      content,
      image,
    }),
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`게시글 생성 실패: ${response.status}`);
      }

      return response.json();
    })
    .catch((error) => {
      console.error(error);
      throw error;
    });
}

export function patchArticle(articleId, title, content, image) {
  const url = `${BASE_URL}/articles/${articleId}`;

  return fetch(url, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title,
      content,
      image,
    }),
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`게시글 수정 실패: ${response.status}`);
      }

      return response.json();
    })
    .catch((error) => {
      console.error(error);
      throw error;
    });
}
export function deleteArticle(articleId) {
  const url = `${BASE_URL}/articles/${articleId}`;

  return fetch(url, {
    method: "DELETE",
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`게시글 삭제 실패: ${response.status}`);
      }

      return response.json();
    })
    .catch((error) => {
      console.error(error);
      throw error;
    });
}
