function Pagination({ page, totalPages, onChange }) {
  const start = Math.floor((page - 1) / 5) * 5 + 1;
  const pages = [];
  for (let n = start; n < start + 5 && n <= totalPages; n++) pages.push(n);

  return (
    <div className="pagination">
      <button disabled={page <= 1} onClick={() => onChange(page - 1)}>
        ‹
      </button>
      {pages.map((n) => (
        <button key={n} disabled={n === page} onClick={() => onChange(n)}>
          {n}
        </button>
      ))}
      <button disabled={page >= totalPages} onClick={() => onChange(page + 1)}>
        ›
      </button>
    </div>
  );
}

export default Pagination;
