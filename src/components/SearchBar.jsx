import Icon from "./Icon";
import { categories, tools } from "../data/tools";

export default function SearchBar({ query, setQuery, count, inputRef, filtered }) {

  return (
    <div className="search-area" onKeyDown={event => {
      if (event.key === "Escape") {
        setQuery("");
        inputRef.current?.blur();
      }
    }}>
      <form role="search" onSubmit={event => event.preventDefault()}>
        <label className="sr-only" htmlFor="tool-search">Search tools by name or category</label>
        <div className="search-field">
          <button type="button" className="search-trigger" aria-label="Search tools"
            aria-controls="tool-search"
            onClick={() => inputRef.current?.focus()}>
            <Icon name="search" size={18} />
          </button>
          <input ref={inputRef} id="tool-search" type="search" placeholder="Search tools…"
            value={query}
            onChange={event => setQuery(event.target.value)} autoComplete="off" />
          {query && <button type="button" className="clear-search" aria-label="Clear search"
            onClick={() => { setQuery(""); inputRef.current?.focus(); }}><Icon name="close" size={16} /></button>}
        </div>
      </form>
      <span className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {query || filtered ? `${count} of ${tools.length} tools found` : `${tools.length} tools · ${categories.length} categories`}
      </span>
    </div>
  );
}
