import { useCallback, useEffect, useState } from 'react';
import {
  CalendarDays,
  Dumbbell,
  HeartHandshake,
  Salad,
  Sprout,
  Video,
} from 'lucide-react';
import {
  COPY,
  FACEBOOK_URL,
  HUB_ITEMS,
  INSTAGRAM_URL,
  PROGRAMS,
  SITE_META,
  getDefaultWhatsAppUrl,
} from './data/content.js';
import { BrushUnderline, SignatureArrow, WhatsAppIcon } from './components/Icons.jsx';
import { Header } from './components/Header.jsx';
import { Footer } from './components/Footer.jsx';
import { ProgramsGrid } from './components/ProgramsGrid.jsx';
import { CoachSection } from './components/CoachSection.jsx';
import { LiveClassesSplit } from './components/LiveClassesSplit.jsx';
import { ResourcesGrid } from './components/ResourcesGrid.jsx';
import { FaqsSection } from './components/FaqsSection.jsx';
import { EnquiryForm } from './components/EnquiryForm.jsx';
import { Modal } from './components/Modal.jsx';
import { useScrollReveal } from './hooks/useScrollReveal.js';

const BENEFIT_ICONS = {
  video: Video,
  dumbbell: Dumbbell,
  salad: Salad,
  handshake: HeartHandshake,
};

function getInitialLang() {
  try {
    const saved = localStorage.getItem('ppc_lang');
    if (saved === 'hi' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

export default function App() {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));
  const [lang, setLang] = useState(getInitialLang);
  const [showFloat, setShowFloat] = useState(() => normalizePath(window.location.pathname) !== '/');
  const [hubFilter, setHubFilter] = useState('all');

  const [joinOpen, setJoinOpen] = useState(false);
  const [joinInterest, setJoinInterest] = useState('');
  const [activeProgram, setActiveProgram] = useState(null);
  const [activeArticle, setActiveArticle] = useState(null);

  const t = COPY[lang];
  const waUrl = getDefaultWhatsAppUrl(lang);

  useScrollReveal([path, hubFilter]);

  const navigate = useCallback((to) => {
    const next = normalizePath(to);
    if (next !== window.location.pathname) {
      window.history.pushState({}, '', next);
    }
    setPath(next);
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    function onPopState() {
      setPath(normalizePath(window.location.pathname));
    }
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('ppc_lang', lang);
    } catch {
      // ignore storage errors
    }
    document.documentElement.lang = lang === 'hi' ? 'hi' : 'en-IN';
  }, [lang]);

  useEffect(() => {
    const meta = SITE_META[lang];
    const title = meta.titles[path] || meta.titles['/'];
    document.title = title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', meta.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);
  }, [path, lang]);

  useEffect(() => {
    if (path !== '/') {
      setShowFloat(true);
      return undefined;
    }
    function handleScroll() {
      setShowFloat(window.scrollY > 400);
    }
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [path]);

  function openJoin(interest = '') {
    setActiveProgram(null);
    setActiveArticle(null);
    setJoinInterest(interest);
    setJoinOpen(true);
  }

  function handleNavClick(e, href) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(href);
  }

  if (path === '/admin') {
    return (
      <div className="login">
        <p>The coach dashboard is private. Sign in with the site owner&apos;s ChatGPT account.</p>
        <a className="btn" target="_top" href="/signin-with-chatgpt?returnTo=%2Fadmin">
          Sign in
        </a>
        <button type="button" onClick={() => navigate('/')}>
          View website
        </button>
      </div>
    );
  }

  const filteredHub =
    hubFilter === 'all'
      ? HUB_ITEMS
      : HUB_ITEMS.filter((item) => item.categories.includes(hubFilter));

  function renderHome() {
    return (
      <>
        <section className="hero">
          <div className="hero-photo">
            <img
              alt={t.hero.alt}
              fetchPriority="high"
              src="/images/kirti.webp"
            />
            <div className="autograph" aria-hidden="true">
              <span>{t.hero.autograph}</span>
              <SignatureArrow />
            </div>
          </div>
          <div className="shell">
            <div className="hero-copy">
              <span className="eyebrow">
                <Sprout size={22} strokeWidth={1.6} aria-hidden="true" />
                <span>{t.hero.eyebrow}</span>
              </span>
              <h1>
                {t.hero.titleTop}
                <br />
                <em>
                  {t.hero.titleEm}
                  <BrushUnderline />
                </em>
              </h1>
              <p>{t.hero.body}</p>
              <div className="buttons">
                <a
                  className="btn"
                  href="/programs"
                  onClick={(e) => handleNavClick(e, '/programs')}
                >
                  {t.hero.primaryCta}
                </a>
                <a
                  className="btn outline"
                  href={waUrl}
                  aria-label={t.whatsappBtn}
                  target="_blank"
                  rel="noreferrer"
                >
                  <WhatsAppIcon size={21} />
                  <span>{t.whatsappBtn}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="benefits">
          <div className="shell">
            {t.benefits.map((b, idx) => {
              const Icon = BENEFIT_ICONS[b.icon];
              return (
                <div
                  className="benefit"
                  key={b.title}
                  data-reveal="up"
                  style={{ '--d': `${idx * 0.07}s` }}
                >
                  <Icon size={34} strokeWidth={1.6} aria-hidden="true" />
                  <div>
                    <strong>{b.title}</strong>
                    <small>{b.sub}</small>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="shell section" id="programs">
          <div className="section-head" data-reveal="up">
            <div>
              <span className="eyebrow">{t.programsSection.eyebrow}</span>
              <h2>{t.programsSection.heading}</h2>
            </div>
            <a
              className="textlink"
              href="/programs"
              onClick={(e) => handleNavClick(e, '/programs')}
            >
              {t.programsSection.viewAll}
            </a>
          </div>
          <ProgramsGrid
            lang={lang}
            t={t}
            onOpenProgram={(p) => setActiveProgram(p)}
            onAskFee={(id) => openJoin(id)}
          />
        </section>

        <CoachSection tinted t={t} navigate={navigate} />

        <LiveClassesSplit t={t} navigate={navigate} />

        <section className="shell section hub">
          <div className="section-head" data-reveal="up">
            <div>
              <span className="eyebrow">{t.hub.eyebrow}</span>
              <h2>{t.hub.heading}</h2>
            </div>
            <a
              className="textlink"
              href="/fitness-hub"
              onClick={(e) => handleNavClick(e, '/fitness-hub')}
            >
              {t.hub.explore}
            </a>
          </div>
          <ResourcesGrid
            items={HUB_ITEMS.slice(0, 4)}
            lang={lang}
            onOpenArticle={(item) => setActiveArticle(item)}
          />
        </section>

        <FaqsSection t={t} navigate={navigate} />
      </>
    );
  }

  function renderPrograms() {
    return (
      <>
        <div className="intro">
          <div className="shell">
            <span className="eyebrow">{t.programsSection.pageEyebrow}</span>
            <h1>{t.programsSection.pageHeading}</h1>
            <p>{t.programsSection.pageSub}</p>
          </div>
        </div>

        <section className="shell section" id="programs">
          <ProgramsGrid
            lang={lang}
            t={t}
            showFee
            onOpenProgram={(p) => setActiveProgram(p)}
            onAskFee={(id) => openJoin(id)}
          />

          <div className="compare" data-reveal="up">
            <h2>{t.programsSection.compareHeading}</h2>
            {PROGRAMS.map((program) => {
              const copy = program[lang];
              return (
                <div className="row" key={program.id}>
                  <b>{copy.title}</b>
                  <p>{copy.short}</p>
                  <button
                    type="button"
                    className="textlink"
                    onClick={() => openJoin(program.id)}
                  >
                    {copy.fee}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        <FaqsSection t={t} navigate={navigate} />
      </>
    );
  }

  function renderLiveClasses() {
    return (
      <>
        <LiveClassesSplit
          t={t}
          isPage
          navigate={navigate}
          onJoinClick={() => openJoin('live')}
        >
          <div className="schedule" data-reveal="up">
            <h2>{t.live.scheduleHeading}</h2>
            <div className="slot">
              <CalendarDays size={24} strokeWidth={2} aria-hidden="true" />
              <p>{t.live.scheduleBody}</p>
              <a
                className="btn outline"
                href={waUrl}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon size={21} />
                <span>{t.whatsappBtn}</span>
              </a>
            </div>
          </div>
        </LiveClassesSplit>
        <FaqsSection t={t} navigate={navigate} />
      </>
    );
  }

  function renderAbout() {
    return (
      <>
        <CoachSection
          t={t}
          isPage
          navigate={navigate}
          onWorkClick={() => openJoin('')}
        />
        <section className="shell section hub">
          <div className="section-head" data-reveal="up">
            <div>
              <span className="eyebrow">{t.hub.eyebrow}</span>
              <h2>{t.hub.heading}</h2>
            </div>
            <a
              className="textlink"
              href="/fitness-hub"
              onClick={(e) => handleNavClick(e, '/fitness-hub')}
            >
              {t.hub.explore}
            </a>
          </div>
          <ResourcesGrid
            items={HUB_ITEMS.slice(0, 4)}
            lang={lang}
            onOpenArticle={(item) => setActiveArticle(item)}
          />
        </section>
      </>
    );
  }

  function renderFitnessHub() {
    return (
      <>
        <div className="intro">
          <div className="shell">
            <span className="eyebrow">{t.hub.pageEyebrow}</span>
            <h1>{t.hub.pageHeading}</h1>
            <p>{t.hub.pageSub}</p>
          </div>
        </div>
        <section className="shell section hub">
          <div className="filters">
            {t.hub.filters.map((filter) => {
              const selected = hubFilter === filter.id;
              return (
                <button
                  type="button"
                  key={filter.id}
                  className={selected ? 'selected' : undefined}
                  aria-pressed={selected}
                  onClick={() => setHubFilter(filter.id)}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
          <ResourcesGrid
            items={filteredHub}
            lang={lang}
            onOpenArticle={(item) => setActiveArticle(item)}
          />
        </section>
      </>
    );
  }

  function renderContact() {
    return (
      <section className="shell section contact">
        <div data-reveal="up">
          <h1>{t.contact.heading}</h1>
          <p>{t.contact.sub}</p>
          <a
            className="btn outline"
            href={waUrl}
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon size={21} />
            <span>{t.whatsappBtn}</span>
          </a>
          <div className="social">
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
              {t.footer.instagram}
            </a>
            <a href={FACEBOOK_URL} target="_blank" rel="noreferrer">
              {t.footer.facebook}
            </a>
          </div>
        </div>
        <div data-reveal="up" style={{ '--d': '0.1s' }}>
          <EnquiryForm lang={lang} t={t} title={t.contact.formHeading} />
        </div>
      </section>
    );
  }

  function renderPrivacy() {
    return (
      <section className="shell section legal">
        <h1 data-reveal="up">{t.privacy.heading}</h1>
        {t.privacy.sections.map((section, sIdx) => (
          <div key={section.title} data-reveal="up" style={{ '--d': `${sIdx * 0.08}s` }}>
            <h3>{section.title}</h3>
            {section.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        ))}
        <a
          className="btn outline"
          href={waUrl}
          target="_blank"
          rel="noreferrer"
        >
          <WhatsAppIcon size={21} />
          <span>{t.whatsappBtn}</span>
        </a>
      </section>
    );
  }

  function renderStories() {
    return (
      <>
        <div className="intro">
          <div className="shell">
            <span className="eyebrow">{t.stories.eyebrow}</span>
            <h1>{t.stories.heading}</h1>
            <p>{t.stories.sub}</p>
          </div>
        </div>
        <CoachSection t={t} navigate={navigate} />
      </>
    );
  }

  let page;
  switch (path) {
    case '/programs':
      page = renderPrograms();
      break;
    case '/live-classes':
      page = renderLiveClasses();
      break;
    case '/about':
      page = renderAbout();
      break;
    case '/fitness-hub':
      page = renderFitnessHub();
      break;
    case '/contact':
      page = renderContact();
      break;
    case '/privacy':
      page = renderPrivacy();
      break;
    case '/stories':
      page = renderStories();
      break;
    default:
      page = renderHome();
  }

  return (
    <>
      <a className="skip" href="#main">
        {t.skip}
      </a>

      <Header
        path={path}
        lang={lang}
        onLangChange={setLang}
        t={t}
        navigate={navigate}
        onOpenJoin={openJoin}
      />

      <main id="main">{page}</main>

      <Footer t={t} navigate={navigate} />

      {showFloat && (
        <a
          className="float"
          href={waUrl}
          aria-label={t.whatsappBtn}
          target="_blank"
          rel="noreferrer"
        >
          <WhatsAppIcon size={28} />
        </a>
      )}

      <Modal
        open={joinOpen}
        onClose={() => setJoinOpen(false)}
        labelledBy="dialog-title"
        closeLabel={t.closeLabel}
      >
        <EnquiryForm
          lang={lang}
          t={t}
          title={t.form.modalTitle}
          titleId="dialog-title"
          initialInterest={joinInterest}
        />
      </Modal>

      <Modal
        open={Boolean(activeProgram)}
        onClose={() => setActiveProgram(null)}
        labelledBy="program-dialog-title"
        closeLabel={t.closeLabel}
      >
        {activeProgram && (
          <div className="detail">
            <img
              className="detail-img"
              src={activeProgram.image}
              alt=""
            />
            <span className="eyebrow">{t.form.eyebrow}</span>
            <h2 id="program-dialog-title">{activeProgram[lang].title}</h2>
            <p>{activeProgram[lang].short}</p>
            <p>{activeProgram[lang].detail}</p>
            <button
              type="button"
              className="btn"
              onClick={() => openJoin(activeProgram.id)}
            >
              {t.programsSection.enquireBtn}
            </button>
          </div>
        )}
      </Modal>

      <Modal
        open={Boolean(activeArticle)}
        onClose={() => setActiveArticle(null)}
        labelledBy="article-dialog-title"
        closeLabel={t.closeLabel}
      >
        {activeArticle && (
          <div className="detail">
            <img
              className="detail-img"
              src={activeArticle.image}
              alt=""
            />
            <span className="eyebrow">{t.form.eyebrow}</span>
            <h2 id="article-dialog-title">{activeArticle[lang].title}</h2>
            <p>{activeArticle[lang].body}</p>
            <a
              className="btn outline"
              href={waUrl}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon size={21} />
              <span>{t.whatsappBtn}</span>
            </a>
          </div>
        )}
      </Modal>
    </>
  );
}
