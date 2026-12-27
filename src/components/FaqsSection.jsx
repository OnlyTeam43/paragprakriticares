import { Plus } from 'lucide-react';

export function FaqsSection({ t, navigate }) {
  function handleNav(e, href) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(href);
  }

  return (
    <section className="tinted">
      <div className="shell section faqs">
        <div data-reveal="up">
          <span className="eyebrow">{t.faqs.eyebrow}</span>
          <h2>{t.faqs.heading}</h2>
          <a className="textlink" href="/contact" onClick={(e) => handleNav(e, '/contact')}>
            {t.faqs.askLink}
          </a>
        </div>
        <div data-reveal="up" style={{ '--d': '0.1s' }}>
          {t.faqs.items.map((item) => (
            <details key={item.q}>
              <summary>
                <span>{item.q}</span>
                <Plus size={20} strokeWidth={2} aria-hidden="true" />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
