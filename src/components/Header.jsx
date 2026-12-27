import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe, Menu, X } from 'lucide-react';

export function Header({ path, lang, onLangChange, t, navigate, onOpenJoin }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef(null);

  useEffect(() => {
    setMenuOpen(false);
    setLangOpen(false);
  }, [path]);

  useEffect(() => {
    function handlePointerDown(e) {
      if (langRef.current && !langRef.current.contains(e.target)) {
        setLangOpen(false);
      }
    }
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        setLangOpen(false);
        setMenuOpen(false);
      }
    }
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const links = [
    { href: '/', label: t.nav.home },
    { href: '/programs', label: t.nav.programs },
    { href: '/live-classes', label: t.nav.live },
    { href: '/about', label: t.nav.about },
    { href: '/fitness-hub', label: t.nav.hub },
    { href: '/contact', label: t.nav.contact, className: 'contact-nav' },
  ];

  function handleNav(e, href) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    setMenuOpen(false);
    navigate(href);
  }

  return (
    <header>
      <div className="shell top">
        <a className="brand" href="/" onClick={(e) => handleNav(e, '/')}>
          <img src="/mark.svg" alt="" />
          <span>{t.brand}</span>
        </a>

        <nav className={menuOpen ? 'expanded' : undefined}>
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={item.className}
              aria-current={path === item.href ? 'page' : undefined}
              onClick={(e) => handleNav(e, item.href)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="actions">
          <div className="lang" ref={langRef}>
            <button
              type="button"
              aria-label={t.langLabel}
              aria-expanded={langOpen}
              onClick={() => setLangOpen((v) => !v)}
            >
              <Globe size={17} strokeWidth={1.7} aria-hidden="true" />
              <span>{t.langCode}</span>
              <ChevronDown size={14} strokeWidth={2} aria-hidden="true" />
            </button>
            {langOpen && (
              <div className="language-list" role="menu">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onLangChange('en');
                    setLangOpen(false);
                  }}
                >
                  <span>English</span>
                  {lang === 'en' && <Check size={16} strokeWidth={2} aria-hidden="true" />}
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onLangChange('hi');
                    setLangOpen(false);
                  }}
                >
                  <span>हिन्दी</span>
                  {lang === 'hi' && <Check size={16} strokeWidth={2} aria-hidden="true" />}
                </button>
              </div>
            )}
          </div>

          <button type="button" className="btn small" onClick={() => onOpenJoin('')}>
            {t.joinBtn}
          </button>

          <button
            type="button"
            className="mobile"
            aria-label={t.menuLabel}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? (
              <X size={24} strokeWidth={2} aria-hidden="true" />
            ) : (
              <Menu size={24} strokeWidth={2} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
