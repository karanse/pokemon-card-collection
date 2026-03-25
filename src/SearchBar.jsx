const SearchBar = ({
  search,
  setSearch }) => {
  return (
    <div className="search-raw">
      <input
        type="text"
        placeholder="Search Pokemon..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}

       />
    </div>
  )
}

export default SearchBar;
