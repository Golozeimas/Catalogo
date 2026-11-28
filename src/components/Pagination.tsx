import "./Pagination.css"

interface PaginationProps {
  page: number
  totalPages: number
  onPrevious: () => void
  onNext: () => void
}

function Pagination({ page, totalPages, onPrevious, onNext }: PaginationProps) {
  return (
    <nav className="pagination" aria-label="Paginação de produtos">
      <button
        className="pagination-button"
        type="button"
        onClick={onPrevious}
        disabled={page <= 1}
      >
        Anterior
      </button>
      <span className="pagination-info">
        Página {page} de {totalPages}
      </span>
      <button
        className="pagination-button"
        type="button"
        onClick={onNext}
        disabled={page >= totalPages}
      >
        Próximo
      </button>
    </nav>
  )
}

export default Pagination
