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

export default function Header({ onHome, children }) {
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
        {children}
      </div>
    </header>
  );
}
