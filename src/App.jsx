import { useRef, useState } from "react";
import { categories, tools } from "./data/tools";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import ToolDirectory from "./components/ToolDirectory";
import Footer from "./components/Footer";

export default function App() {
  const [query, setQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const inputRef = useRef(null);
  const term = query.trim().toLowerCase();
  const filteredTools = tools.filter((tool) => {
    const category = categories.find((item) => item.id === tool.category);
    return (
      (filterCategory === "all" || tool.category === filterCategory) &&
      `${tool.name} ${category.label} ${tool.keywords}`
        .toLowerCase()
        .includes(term)
    );
  });

  function resetFilters() {
    setFilterCategory("all");
    setQuery("");
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <div id="top" />
      <Header onHome={resetFilters}>
          <div
            className="category-filters"
            role="group"
            aria-label="Filter tools by category"
          >
            {[{ id: "all", label: "All" }, ...categories].map((category) => (
              <button
                key={category.id}
                type="button"
                aria-pressed={filterCategory === category.id}
                onClick={() => setFilterCategory(category.id)}
              >
                {category.label}
              </button>
            ))}
          </div>
      </Header>
      <main id="main-content" className="container" tabIndex={-1}>
        <h1 id="page-heading" className="sr-only">
          Tool Collection
        </h1>
        <div className="tools-toolbar">
          <SearchBar
            query={query}
            setQuery={setQuery}
            count={filteredTools.length}
            filtered={filterCategory !== "all"}
            inputRef={inputRef}
          />

        </div>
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
