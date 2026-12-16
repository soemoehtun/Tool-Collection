import Icon from "./Icon";

export function Brand() {
  return (
    <>
      <span className="brand-mark" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>
      <span className="brand-name">SMT-Tool Collection</span>
    </>
  );
}

export default function Header({ onHome, theme, onToggleTheme, searchOpen, onToggleSearch, searchButtonRef }) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a
          className="brand"
          href="#top"
          onClick={onHome}
          aria-label="SMT Tool Collection home"
        >
          <Brand />
        </a>
        <div className="header-actions">
        <button type="button" className="header-search-toggle" aria-label="Search tools"
          aria-expanded={searchOpen} aria-controls="tool-search-panel"
          onClick={onToggleSearch} ref={searchButtonRef}>
          <Icon name="search" size={20} />
        </button>
        <button
          type="button"
          className="theme-toggle"
          aria-label="Dark mode"
          aria-pressed={theme === "dark"}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          onClick={onToggleTheme}
        >
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {theme === "light" ? <>
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
            </> : <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />}
          </svg>
        </button>
        </div>
      </div>
    </header>
  );
}
