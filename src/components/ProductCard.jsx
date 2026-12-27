function ProductCard({ product }) {
  const { name, price, images, favoriteCount } = product;

  return (
    <article>
      <img src={images?.[0]} alt={name} className="card-image" />
      <p className="card-name">{name}</p>
      <strong className="card-price">{price?.toLocaleString()}원</strong>
      <p className="card-like">
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="#4B5563"
          strokeWidth="1.2"
          strokeLinejoin="round"
          aria-label="좋아요"
        >
          <path d="M8 13.7C5 11.6 1.4 9.200 1.4 5.8C1.4 3.800 2.900 2.100 4.800 2.100C6.200 2.100 7.400 2.900 8 4.100C8.600 2.900 9.800 2.100 11.200 2.100C13.100 2.100 14.600 3.800 14.600 5.800C14.600 9.200 11 11.600 8 13.700Z" />
        </svg>
        {favoriteCount}
      </p>
    </article>
  );
}

export default ProductCard;
