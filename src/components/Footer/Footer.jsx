import { ArrowUp, Code2 } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../../data/portfolioData';
import './Footer.css';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand-block">
          <a href="#home" className="footer-brand">
            <span className="brand-icon" aria-hidden="true">
              <Code2 size={17} />
            </span>
            <span>
              {PERSONAL_INFO.name}
              <span className="brand-dot">.</span>
            </span>
          </a>
          <p className="footer-tagline">
            {PERSONAL_INFO.role} &bull; {PERSONAL_INFO.degree} ({PERSONAL_INFO.batch})
          </p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.id} href={`#${link.id}`} className="footer-link">
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="back-to-top-btn"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
        >
          <ArrowUp size={16} />
          <span>Top</span>
        </button>
      </div>

      <div className="container footer-bottom">
        <p>
          &copy; {CURRENT_YEAR} {PERSONAL_INFO.name}. Built with React.js, Vite &amp;
          CSS3.
        </p>
        <p className="footer-college">{PERSONAL_INFO.location}</p>
      </div>
    </footer>
  );
}
