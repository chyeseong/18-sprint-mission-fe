import { useState } from "react";
import ProductCard from "./ProductCard";
import Pagination from "./Pagination";
import usePageSize from "../hooks/usePageSize";
import useProducts from "../hooks/useProducts";

const SIZES = { desktop: 10, tablet: 6, mobile: 4 };

function AllProducts() {
  const [orderBy, setOrderBy] = useState("recent");
  const [input, setInput] = useState("");
  const [keyword, setKeyword] = useState("");
  const pageSize = usePageSize(SIZES);
  const [pagination, setPagination] = useState({
    page: 1,
    pageSize,
  });

  const page = pagination.pageSize === pageSize ? pagination.page : 1;

  const { list: products, totalCount } = useProducts({
    page,
    pageSize,
    orderBy,
    keyword,
  });

  return (
    <section>
      <div className="toolbar">
        <h2>판매 중인 상품</h2>

        <form
          className="search-form"
          onSubmit={(e) => {
            e.preventDefault();
            setKeyword(input.trim());
            setPagination({ page: 1, pageSize });
          }}
        >
          <input
            className="search-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="검색할 상품을 입력해주세요"
          />
        </form>

        <button className="register-button" type="button">
          상품 등록하기
        </button>

        <select
          className="order-select"
          value={orderBy}
          onChange={(e) => {
            setOrderBy(e.target.value);
            setPagination({ page: 1, pageSize });
          }}
        >
          <option value="recent">최신순</option>
          <option value="favorite">좋아요순</option>
        </select>
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <Pagination
        page={page}
        totalPages={Math.ceil(totalCount / pageSize)}
        onChange={(nextPage) => setPagination({ page: nextPage, pageSize })}
      />
    </section>
  );
}

export default AllProducts;
