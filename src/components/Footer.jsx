import { FACEBOOK_URL, INSTAGRAM_URL } from '../data/content.js';

export function Footer({ t, navigate }) {
  function handleNav(e, href) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(href);
  }

  return (
    <footer>
      <div className="shell">
        <div className="footer-nav">
          <a className="brand" href="/" onClick={(e) => handleNav(e, '/')}>
            <img src="/mark.svg" alt="" />
            <span>{t.brand}</span>
          </a>
          <a href="/contact" onClick={(e) => handleNav(e, '/contact')}>
            {t.footer.contact}
          </a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
            {t.footer.instagram}
          </a>
          <a href={FACEBOOK_URL} target="_blank" rel="noreferrer">
            {t.footer.facebook}
          </a>
        </div>
        <div className="footer-nav">
          <span>{t.footer.copyright}</span>
          <a href="/privacy" onClick={(e) => handleNav(e, '/privacy')}>
            {t.footer.privacy}
          </a>
          <a href="/admin" onClick={(e) => handleNav(e, '/admin')}>
            {t.footer.admin}
          </a>
        </div>
      </div>
    </footer>
  );
}
