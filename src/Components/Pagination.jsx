const Pagination = ({ usersPerPage, totalUsers, paginate, currentPage }) => {
  const totalPages = Math.ceil(totalUsers / usersPerPage);

  const handlePrevious = () => {
    if (currentPage > 1) {
      paginate(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      paginate(currentPage + 1);
    }
  };

  return (
    <div className="pagination-container">
      <button onClick={handlePrevious} disabled={currentPage === 1} className="pagination-button">
        Previous
      </button>
      <div className="page-number">{currentPage}</div>
      <button onClick={handleNext} disabled={currentPage === totalPages || totalPages === 0} className="pagination-button">
        Next
      </button>
    </div>
  );
};

export default Pagination;