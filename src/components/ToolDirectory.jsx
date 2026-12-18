import { categories } from "../data/tools";
import Icon from "./Icon";

const QUICK_SUGGESTIONS = ["Distance", "GIS", "CSV", "RF"];

function highlightMatch(text, words) {
  if (!words.length) return text;
  const lower = text.toLowerCase();
  const parts = [];
  let start = 0;
  for (let i = 0; i < text.length; i++) {
    const word = words.find(word => lower.startsWith(word, i));
    if (!word) continue;
    const end = i + word.length;
    parts.push(text.slice(start, i), <mark key={i}>{text.slice(i, end)}</mark>);
    start = end;
    i = end - 1;
  }
  parts.push(text.slice(start));
  return parts;
}

function ToolLink({ tool, words, category }) {
  return (
    <li className={category && `category-${category.id}`}>
      <a className="tool-link" href={tool.url} target="_blank" rel="noopener noreferrer">
        <span className="tool-name">{highlightMatch(tool.name, words)}</span>
        {category && (
          <span className="list-category">
            <span className="filter-dot" aria-hidden="true" />
            {category.nav}
          </span>
        )}
        <Icon name="arrow" size={15} className="tool-arrow" />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </li>
  );
}

function ToolCategory({ category, tools, words }) {
  return (
    <section
      id={category.id}
      className={`tool-category category-${category.id}`}
      aria-labelledby={`heading-${category.id}`}
    >
      <div className="category-heading">
        <Icon name={category.icon} size={17} />
        <h2 id={`heading-${category.id}`}>{category.label}</h2>
        <span className="category-count">
          {tools.length}
          <span className="sr-only">{tools.length === 1 ? " tool" : " tools"}</span>
        </span>
      </div>
      <ul className="tool-list">
        {tools.map(tool => <ToolLink key={tool.id} tool={tool} words={words} />)}
      </ul>
    </section>
  );
}

function EmptyResults({ query, activeCategory, otherCategoryMatchesCount, onSearchAll }) {
  const count = otherCategoryMatchesCount;
  return (
    <section className="empty-state">
      <h2>{count ? `No matches in ${activeCategory.nav}` : "No tools found"}</h2>
      {count ? (
        <p>
          {count} {count === 1 ? "tool matches" : "tools match"} “<bdi>{query}</bdi>” in other categories.
        </p>
      ) : (
        <>
          <p>Try a different search or choose a topic.</p>
          <div className="empty-suggestions" role="group" aria-label="Suggested searches">
            {QUICK_SUGGESTIONS.map(topic => (
              <button key={topic} type="button" onClick={() => onSearchAll(topic)}>
                {topic}
              </button>
            ))}
          </div>
        </>
      )}
      <div className="empty-actions">
        {count > 0 && (
          <button type="button" className="primary-action" onClick={() => onSearchAll(query)}>
            Show all matching tools ({count})
          </button>
        )}
        <button type="button" onClick={() => onSearchAll("")}>Reset filters</button>
      </div>
    </section>
  );
}

export default function ToolDirectory({ tools, words, view, ...search }) {
  if (!tools.length) return <EmptyResults {...search} />;

  if (view === "list") {
    const alphabetized = [...tools].sort((a, b) => a.name.localeCompare(b.name, "en"));
    return (
      <ul className="tool-list alphabetical" aria-label="Tools in alphabetical order">
        {alphabetized.map(tool => (
          <ToolLink
            key={tool.id}
            tool={tool}
            words={words}
            category={categories.find(group => group.id === tool.category)}
          />
        ))}
      </ul>
    );
  }

  return (
    <div className="directory-grid">
      {categories.map(category => {
        const matches = tools.filter(tool => tool.category === category.id);
        return matches.length ? (
          <ToolCategory key={category.id} category={category} tools={matches} words={words} />
        ) : null;
      })}
    </div>
  );
}
