export default function Pagination({
 currentPage,
 totalPages,
 totalItems,
 pageSize,
 onPageChange,
}) {
 if (totalPages <= 1) return null;

 const start = (currentPage - 1) * pageSize + 1;
 const end = Math.min(currentPage * pageSize, totalItems);

 return (
  <nav className="pagination" aria-label="Paginação">
   <span className="pagination-info">
    Mostrando {start}–{end} de {totalItems}
   </span>

   <div className="pagination-controls">
    <button
     type="button"
     className="btn btn-sm btn-secondary"
     disabled={currentPage === 1}
     onClick={() => onPageChange(currentPage - 1)}
    >
     Anterior
    </button>

    <span className="pagination-page">
     Página {currentPage} de {totalPages}
    </span>

    <button
     type="button"
     className="btn btn-sm btn-secondary"
     disabled={currentPage === totalPages}
     onClick={() => onPageChange(currentPage + 1)}
    >
     Próxima
    </button>
   </div>
  </nav>
 );
}
