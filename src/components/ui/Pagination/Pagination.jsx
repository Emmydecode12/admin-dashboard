import { ChevronLeft, ChevronRight } from "lucide-react";
import "./Pagination.css";

const GAP = "…";

function getPages(page, total) {
  if (total <= 5) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  if (page <= 3) {
    return [1, 2, 3, GAP, total];
  }
  if (page >= total - 2) {
    return [1, GAP, total - 2, total - 1, total];
  }
  return [1, GAP, page - 1, page, page + 1, GAP, total];
}

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  const pages = getPages(page, totalPages);

  return (
    <nav className="pagination" aria-label="Pagination">
      <button
        type="button"
        className="pagination__btn"
        aria-label="Previous page"
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
      >
        <ChevronLeft size={16} />
      </button>

      <ul className="pagination__pages">
        {pages.map((p, i) =>
          p === GAP ? (
            <li key={`gap-${i}`} className="pagination__gap" aria-hidden="true">
              {GAP}
            </li>
          ) : (
            <li key={p}>
              <button
                type="button"
                className={`pagination__btn ${p === page ? "pagination__btn--active" : ""}`}
                aria-label={`Page ${p}`}
                aria-current={p === page ? "page" : undefined}
                onClick={() => onChange(p)}
              >
                {p}
              </button>
            </li>
          )
        )}
      </ul>

      <span className="pagination__status">
        Page {page} of {totalPages}
      </span>

      <button
        type="button"
        className="pagination__btn"
        aria-label="Next page"
        disabled={page === totalPages}
        onClick={() => onChange(page + 1)}
      >
        <ChevronRight size={16} />
      </button>
    </nav>
  );
}