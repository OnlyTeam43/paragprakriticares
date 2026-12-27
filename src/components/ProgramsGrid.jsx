import { PROGRAMS } from '../data/content.js';

export function ProgramsGrid({ lang, t, showFee = false, onOpenProgram, onAskFee }) {
  return (
    <div className="cards">
      {PROGRAMS.map((program, idx) => {
        const copy = program[lang];
        return (
          <article
            className="card"
            key={program.id}
            data-reveal="up"
            style={{ '--d': `${idx * 0.1}s` }}
          >
            <button
              type="button"
              className="photo-btn"
              aria-label={copy.title}
              onClick={() => onOpenProgram(program)}
            >
              <img src={program.image} alt="" loading="lazy" />
            </button>
            <div className="card-copy">
              <h3>{copy.title}</h3>
              <p>{copy.short}</p>
              <div className="card-foot">
                <button
                  type="button"
                  className="textlink"
                  onClick={() => onOpenProgram(program)}
                >
                  {t.programsSection.details}
                </button>
                {showFee && (
                  <button
                    type="button"
                    className="price"
                    onClick={() => onAskFee(program.id)}
                  >
                    {copy.fee}
                  </button>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
