import ProductCard from "./ProductCard";
import usePageSize from "../hooks/usePageSize";
import useProducts from "../hooks/useProducts";

const SIZES = { desktop: 4, tablet: 2, mobile: 1 };

function BestProducts() {
  const pageSize = usePageSize(SIZES);
  const { list: products } = useProducts({ pageSize, orderBy: "favorite" });

  return (
    <section>
      <h2>베스트 상품</h2>
      <div className="best-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default BestProducts;
