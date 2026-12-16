export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          © {new Date().getFullYear()} <strong>SMT - Tool Collection</strong>
        </p>
        <nav className="footer-links" aria-label="Profile links">
          <span className="footer-social-label">Find me on</span>
          <a href="https://github.com/soemoehtun" aria-label="GitHub (opens in a new tab)" title="GitHub" target="_blank" rel="noopener noreferrer">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 .75a11.25 11.25 0 0 0-3.558 21.923c.563.104.77-.244.77-.542 0-.267-.01-1.154-.015-2.094-3.13.68-3.79-1.326-3.79-1.326-.512-1.3-1.25-1.646-1.25-1.646-1.022-.7.077-.685.077-.685 1.13.08 1.725 1.16 1.725 1.16 1.005 1.722 2.637 1.224 3.28.936.102-.728.393-1.225.715-1.507-2.499-.285-5.126-1.25-5.126-5.563 0-1.23.44-2.235 1.16-3.023-.117-.285-.503-1.43.11-2.98 0 0 .945-.302 3.095 1.155a10.79 10.79 0 0 1 5.634 0c2.15-1.457 3.094-1.155 3.094-1.155.614 1.55.228 2.695.112 2.98.722.788 1.158 1.793 1.158 3.023 0 4.324-2.631 5.275-5.138 5.554.404.35.763 1.04.763 2.095 0 1.512-.014 2.731-.014 3.102 0 .3.202.65.774.54A11.251 11.251 0 0 0 12 .75Z" />
            </svg>

          </a>
          <a href="https://soemoetun.vercel.app/" aria-label="Portfolio (opens in a new tab)" title="Portfolio" target="_blank" rel="noopener noreferrer">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="7" width="18" height="14" rx="2" />
              <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12a22 22 0 0 0 18 0M12 12v3" />
            </svg>

          </a>
        </nav>
      </div>
    </footer>
  );
}
