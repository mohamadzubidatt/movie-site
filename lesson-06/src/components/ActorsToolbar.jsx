import "./SearchBar.css";

function ActorsToolbar({
  query,
  onQueryChange,
  country,
  onCountryChange,
  countries,
  sortBy,
  onSortChange,
}) {
  return (
    <div className="search-bar">
      <label className="search-bar__field search-bar__field--grow">
        <span className="search-bar__label">חיפוש</span>
        <input
          className={query ? "search-bar__input search-bar__input--active" : "search-bar__input"}
          type="text"
          placeholder="שם השחקן..."
          value={query}
          onChange={e => onQueryChange(e.target.value)}
        />
      </label>

      <label className="search-bar__field">
        <span className="search-bar__label">מדינה</span>
        <select
          className={country !== "all" ? "search-bar__input search-bar__input--active" : "search-bar__input"}
          value={country}
          onChange={e => onCountryChange(e.target.value)}
        >
          <option value="all">כל המדינות</option>
          {countries.map(name => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </label>

      <label className="search-bar__field">
        <span className="search-bar__label">מיון</span>
        <select
          className="search-bar__input"
          value={sortBy}
          onChange={e => onSortChange(e.target.value)}
        >
          <option value="name">לפי שם</option>
          <option value="age">לפי גיל</option>
          <option value="popularity">לפי פופולריות</option>
          <option value="movies">לפי מספר סרטים</option>
        </select>
      </label>
    </div>
  );
}

export default ActorsToolbar;
