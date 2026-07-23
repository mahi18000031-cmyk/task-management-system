function SearchBar({ searchText, handleSearch }) {
  return (
    <div className="row mb-4">

      <div className="col-md-8">
        <input
          type="text"
          className="form-control form-control-lg"
          placeholder="🔍 Search task by title..."
          value={searchText}
          onChange={(e) => handleSearch(e.target.value)}
        />
      </div>

      <div className="col-md-4 text-end">
        <button className="btn btn-primary btn-lg">
          + Add New Task
        </button>
      </div>

    </div>
  );
}

export default SearchBar;