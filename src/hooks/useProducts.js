import { useEffect, useState } from "react";
import { getProducts } from "../../js/api";

function useProducts({ page, pageSize, orderBy, keyword }) {
  const [data, setData] = useState({ list: [], totalCount: 0 });

  useEffect(() => {
    const controller = new AbortController();

    getProducts({ page, pageSize, orderBy, keyword }, controller.signal)
      .then(setData)
      .catch((error) => {
        if (error.name !== "AbortError") console.error(error);
      });

    return () => controller.abort();
  }, [page, pageSize, orderBy, keyword]);

  return data;
}

export default useProducts;
