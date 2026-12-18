import { useEffect, useRef, useState } from "react";
import { categories, tools } from "./data/tools";
import Header from "./components/Header";
import Icon from "./components/Icon";
import SearchBar from "./components/SearchBar";
import ToolDirectory from "./components/ToolDirectory";

const aliases = { excel: "data", kpi: "window", windows: "window" };
const layouts = [
  { id: "grid", label: "Grouped", icon: "grid" },
  { id: "list", label: "List", icon: "list" },
];
const navItems = [{ id: "all", nav: "All tools" }, ...categories];
const searchIndex = tools.map(tool => {
  const category = categories.find(group => group.id === tool.category);
  const text = [tool.name, category.label, category.nav, tool.keywords].join(" ");
  return { tool, text: text.toLowerCase() };
});

function readUrlFilters() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("category");
  const category = aliases[id] ?? id;
  return {
    query: params.get("q") ?? "",
    category: categories.some(item => item.id === category) ? category : "all",
    view: params.get("view") === "list" ? "list" : "grid",
  };
}

export default function App() {
  const [{ query, category, view }, setFilters] = useState(readUrlFilters);
  const inputRef = useRef(null);

  function updateFilters(changes) {
    setFilters(current => ({ ...current, ...changes }));
  }

  useEffect(() => {
    function restoreFilters() {
      setFilters(readUrlFilters());
    }

    function focusSearch(event) {
      if (
        event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey ||
        event.isComposing || event.target.isContentEditable ||
        event.target.matches?.("input, textarea, select")
      ) return;

      event.preventDefault();
      inputRef.current?.focus();
      inputRef.current?.select();
    }

    window.addEventListener("popstate", restoreFilters);
    window.addEventListener("keydown", focusSearch);
    return () => {
      window.removeEventListener("popstate", restoreFilters);
      window.removeEventListener("keydown", focusSearch);
    };
  }, []);

  useEffect(() => {
    const url = new URL(window.location.href);
    const params = url.searchParams;
    if (query.trim()) params.set("q", query.trim());
    else params.delete("q");
    if (category !== "all") params.set("category", category);
    else params.delete("category");
    if (view === "list") params.set("view", view);
    else params.delete("view");
    if (url.href !== window.location.href) {
      window.history.replaceState(window.history.state, "", url);
    }
  }, [query, category, view]);

  function handleFilterKeyDown(event, index) {
    const keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    const buttons = event.currentTarget.parentElement?.querySelectorAll("button");
    if (!buttons?.length) return;
    let nextIndex = index;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % buttons.length;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + buttons.length) % buttons.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = buttons.length - 1;
    buttons[nextIndex]?.focus();
  }

  const term = query.trim();
  const words = term ? term.toLowerCase().split(/\s+/) : [];
  const matches = searchIndex
    // Match RF as an acronym so "performance" doesn't return the KPI chart.
    .filter(({ text }) => words.every(word => word === "rf" ? /\brf\b/.test(text) : text.includes(word)))
    .map(({ tool }) => tool);
  const results = matches.filter(tool => category === "all" || tool.category === category);
  const groupCount = new Set(results.map(tool => tool.category)).size;
  const scope = categories.find(group => group.id === category);

  function searchAll(nextQuery) {
    updateFilters({ query: nextQuery, category: "all" });
    inputRef.current?.focus();
  }

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Header onHome={() => updateFilters({ query: "", category: "all" })} />
      <main id="main-content" className="container directory-layout" tabIndex={-1}>
        <div className="directory-heading-block">
          <div className="directory-summary">
            <h1>{term ? "Search results" : "Tool directory"}</h1>
            <p className="result-count" role="status" aria-atomic="true">
              {results.length} {results.length === 1 ? "tool" : "tools"}
              {scope ? (
                <> in {scope.nav}</>
              ) : groupCount > 0 && (
                <>
                  <span className="count-separator" aria-hidden="true">/</span>
                  <span className="sr-only"> across </span>
                  {groupCount} {groupCount === 1 ? "category" : "categories"}
                </>
              )}
              {term && <span className="sr-only"> for “{term}”</span>}
            </p>
          </div>
          <span className="heading-accent" aria-hidden="true" />
        </div>

        {results.length > 0 && (
          <div className="view-switch" role="group" aria-label="Directory layout">
            {layouts.map(({ id, label, icon }) => (
              <button
                key={id}
                type="button"
                aria-label={`${label} view`}
                title={`${label} view`}
                aria-pressed={view === id}
                onClick={() => updateFilters({ view: id })}
              >
                <Icon name={icon} size={15} />
              </button>
            ))}
          </div>
        )}

        <SearchBar
          query={query}
          setQuery={query => updateFilters({ query })}
          inputRef={inputRef}
        />

        <div
          className="category-filters"
          role="group"
          aria-label="Filter by category"
        >
          {navItems.map((item, index) => {
            const isActive = category === item.id;
            const itemCount = item.id === "all"
              ? matches.length
              : matches.filter(tool => tool.category === item.id).length;
            return (
              <button
                key={item.id}
                type="button"
                className={`filter-tab category-${item.id}`}
                aria-pressed={isActive}
                onKeyDown={event => handleFilterKeyDown(event, index)}
                onClick={() =>
                  updateFilters({
                    category: isActive && item.id !== "all" ? "all" : item.id,
                  })
                }
              >
                {item.id !== "all" && (
                  <span className="filter-dot" aria-hidden="true" />
                )}
                <span>{item.nav}</span>
                <span className="tab-count" aria-hidden="true">{itemCount}</span>
              </button>
            );
          })}
        </div>

        <div className="directory-content">
          <ToolDirectory
            tools={results}
            query={term}
            words={words}
            view={view}
            activeCategory={scope}
            otherCategoryMatchesCount={matches.length - results.length}
            onSearchAll={searchAll}
          />
        </div>
      </main>
      <div className="terrain" aria-hidden="true" />
    </>
  );
}
