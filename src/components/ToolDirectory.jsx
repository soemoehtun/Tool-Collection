import { categories } from "../data/tools";
import Icon from "./Icon";

function ToolLink({ tool }) {
  return (
    <li>
      <a
        className="tool-link"
        href={tool.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span>{tool.name}</span>
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </li>
  );
}

function ToolCategory({ category, tools }) {
  return (
    <section
      id={category.id}
      className={`tool-category category-${category.id}`}
      aria-labelledby={`heading-${category.id}`}
    >
      <div className="category-heading">
        <div className="category-icon">
          <Icon name={category.icon} size={19} />
        </div>
        <h3 id={`heading-${category.id}`}>{category.label}</h3>
      </div>
      <ul>
        {tools.map((tool) => (
          <ToolLink key={tool.id} tool={tool} />
        ))}
      </ul>
    </section>
  );
}

export default function ToolDirectory({ tools, query, onClear }) {
  return (
    <section className="directory" aria-labelledby="directory-heading">
      <h2 id="directory-heading" className="sr-only">
        {query ? "Search results" : "Tools by category"}
      </h2>
      {tools.length ? (
        <div className="directory-grid">
          {categories.map((category) => {
            const matches = tools.filter(
              (tool) => tool.category === category.id,
            );
            return matches.length ? (
              <ToolCategory
                key={category.id}
                category={category}
                tools={matches}
              />
            ) : null;
          })}
        </div>
      ) : (
        <div className="empty-state">
          <Icon name="search" size={32} />
          <h3>No tools found</h3>
          <p>Try another tool name or a category such as “Map” or “Excel”.</p>
          <button onClick={onClear} className="search-button">
            Clear search
          </button>
        </div>
      )}
    </section>
  );
}
