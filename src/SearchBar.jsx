import "./SearchBar.css"

const SearchBar = ({
  search,
  setSearch,
  showFavorites,
  setShowFavorites }) => {
  return (
    <div className="search-row">
      <input
        type="text"
        placeholder="Search Pokemon..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
       />
       <button
        className={`fav-filter ${showFavorites ? "active" : ""}`}
        onClick={() => setShowFavorites((prev) => !prev)}
       >
        ⭐ Favorites
       </button>
    </div>
  )
}

export default SearchBar;
