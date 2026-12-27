export function CoachSection({ t, tinted = false, isPage = false, navigate, onWorkClick }) {
  function handleNav(e, href) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(href);
  }

  const content = (
    <div className="shell section split">
      <img
        className="portrait"
        alt={t.coach.alt}
        loading="lazy"
        src="/images/feature-3.webp"
        data-reveal="img"
      />
      <div data-reveal="up" style={{ '--d': '0.12s' }}>
        <span className="eyebrow">{t.coach.eyebrow}</span>
        {isPage ? <h1>{t.coach.pageHeading}</h1> : <h2>{t.coach.homeHeading}</h2>}
        <p>{t.coach.p1}</p>
        <p>{t.coach.p2}</p>
        {isPage ? (
          <button type="button" className="btn" onClick={onWorkClick}>
            {t.coach.workBtn}
          </button>
        ) : (
          <a className="textlink" href="/about" onClick={(e) => handleNav(e, '/about')}>
            {t.coach.moreLink}
          </a>
        )}
      </div>
    </div>
  );

  if (tinted) {
    return <section className="tinted">{content}</section>;
  }
  return <section>{content}</section>;
}
