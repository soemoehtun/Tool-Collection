import Icon from "./Icon";

export default function SearchBar({ query, setQuery, inputRef }) {
  function clearSearch() {
    setQuery("");
    inputRef.current?.focus();
  }

  return (
    <form
      role="search"
      className="search-area"
      onSubmit={event => event.preventDefault()}
      onKeyDown={event => {
        if (event.key !== "Escape" || event.nativeEvent.isComposing) return;
        event.preventDefault();
        if (query) clearSearch();
        else inputRef.current?.blur();
      }}
    >
      <label className="sr-only" htmlFor="tool-search">Search tools</label>
      <Icon name="search" size={16} className="search-icon" />
      <input
        ref={inputRef}
        id="tool-search"
        type="search"
        name="q"
        spellCheck={false}
        placeholder="Search tools…"
        value={query}
        autoComplete="off"
        aria-keyshortcuts="/"
        onChange={event => setQuery(event.target.value)}
      />
      {query ? (
        <button
          type="button"
          className="clear-search"
          aria-label="Clear search query"
          onClick={clearSearch}
        >
          <Icon name="close" size={16} />
        </button>
      ) : (
        <kbd className="search-shortcut" aria-hidden="true">/</kbd>
      )}
    </form>
  );
}
