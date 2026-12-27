import { Check } from 'lucide-react';

export function LiveClassesSplit({ t, isPage = false, navigate, onJoinClick, children }) {
  function handleNav(e, href) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(href);
  }

  return (
    <section className="shell section classes">
      <div className="split reverse">
        <div data-reveal="up">
          <span className="eyebrow">{t.live.eyebrow}</span>
          {isPage ? <h1>{t.live.pageHeading}</h1> : <h2>{t.live.homeHeading}</h2>}
          <p>{t.live.body}</p>
          <ul className="steps" data-reveal="steps">
            {t.live.steps.map((step, idx) => (
              <li key={step} style={{ '--d': `${0.1 + idx * 0.15}s` }}>
                <Check size={17} strokeWidth={2} aria-hidden="true" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
          {isPage ? (
            <button type="button" className="btn" onClick={onJoinClick}>
              {t.live.pageBtn}
            </button>
          ) : (
            <a
              href="/live-classes"
              className="btn"
              onClick={(e) => handleNav(e, '/live-classes')}
            >
              {t.live.homeBtn}
            </a>
          )}
        </div>
        <img alt="" loading="lazy" src="/images/feature-2.webp" data-reveal="img" />
      </div>
      {children}
    </section>
  );
}
