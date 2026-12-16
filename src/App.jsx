import { useEffect, useRef, useState } from "react";
import { categories, tools } from "./data/tools";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import ToolDirectory from "./components/ToolDirectory";
import Footer from "./components/Footer";

export default function App() {
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const searchButtonRef = useRef(null);

  function closeSearch() {
    setQuery("");
    setSearchOpen(false);
    searchButtonRef.current?.focus();
  }

  useEffect(() => {
    if (searchOpen) inputRef.current?.focus();
  }, [searchOpen]);
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "dark");

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]').content = next === "dark" ? "#22262f" : "#e5e3dc";
    try { localStorage.setItem("smt-theme", next); } catch {}
    setTheme(next);
  }
  const inputRef = useRef(null);
  const term = query.trim().toLowerCase();
  const filteredTools = tools.filter((tool) => {
    const category = categories.find((item) => item.id === tool.category);
    return (
      `${tool.name} ${category.label} ${tool.keywords}`
        .toLowerCase()
        .includes(term)
    );
  });

  function resetFilters() {
    setQuery("");
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <div id="top" />
      <Header onHome={resetFilters} theme={theme} onToggleTheme={toggleTheme}
        searchOpen={searchOpen} searchButtonRef={searchButtonRef}
        onToggleSearch={() => searchOpen ? closeSearch() : setSearchOpen(true)} />
      <main id="main-content" className="container" tabIndex={-1}>
        <h1 id="page-heading" className="sr-only">
          Tool Collection
        </h1>
        {searchOpen && <div id="tool-search-panel" className="tools-toolbar">
          <SearchBar
            query={query}
            setQuery={setQuery}
            count={filteredTools.length}
            inputRef={inputRef}
            onClose={closeSearch}
          />
        </div>}
        <ToolDirectory
          tools={filteredTools}
          query={term}
          onClear={() => {
            setQuery("");
            inputRef.current?.focus();
          }}
        />
      </main>
      <Footer />
    </>
  );
}
