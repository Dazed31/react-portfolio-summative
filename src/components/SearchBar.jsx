function SearchBar({ searchText, onSearchChange }) {
  return (
    <input
      type="text"
      placeholder="Search Projects"
      value={searchText}
      onChange={(event) => onSearchChange(event.target.value)}
      className="search"
    />
  );
}

export default SearchBar;