import { BookOpen, Play } from 'lucide-react';

export function ResourcesGrid({ items, lang, onOpenArticle }) {
  return (
    <div className="resources">
      {items.map((item) => {
        const copy = item[lang];
        if (item.type === 'article') {
          return (
            <button
              type="button"
              className="resource"
              key={item.id}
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
