import { BookOpen, Play } from 'lucide-react';

export function ResourcesGrid({ items, lang, onOpenArticle }) {
  return (
    <div className="resources">
      {items.map((item, idx) => {
        const copy = item[lang];
        const revealStyle = { '--d': `${(idx % 4) * 0.07}s` };
        if (item.type === 'article') {
          return (
            <button
              type="button"
              className="resource"
              key={item.id}
              data-reveal="up"
              style={revealStyle}
              onClick={() => onOpenArticle(item)}
            >
              <div className="media">
                <img src={item.image} alt="" loading="lazy" />
                <span>
                  <BookOpen size={20} strokeWidth={2} aria-hidden="true" />
                </span>
              </div>
              <small>{copy.source}</small>
              <h3>{copy.title}</h3>
              <p>{copy.summary}</p>
            </button>
          );
        }
        return (
          <a
            className="resource"
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            data-reveal="up"
            style={revealStyle}
          >
            <div className="media">
              <img src={item.image} alt="" loading="lazy" />
              <span>
                <Play
                  size={17}
                  fill="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </span>
            </div>
            <small>{copy.source}</small>
            <h3>{copy.title}</h3>
            <p>{copy.summary}</p>
          </a>
        );
      })}
    </div>
  );
}
