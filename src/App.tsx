import { useEffect, useState } from "react"
import {
  aboutContent,
  defaultRegionId,
  footerContent,
  gradesPageContent,
  heroContent,
  historyMoments,
  historyPageContent,
  matchaGrades,
  navigationContent,
  originsPageContent,
  pageNames,
  regions,
  servePageContent,
  validPages,
  type Page,
} from "./data/matchaData"
import { OriginMap } from "./components/OriginMap"
import { MatchaMixer } from "./components/MatchaMixer"

const ArrowIcon = ({ down = false }: { down?: boolean }) => (
  <svg
    aria-hidden="true"
    className={down ? "arrow arrow-down" : "arrow"}
    viewBox="0 0 24 24"
  >
    <path d="M5 12h14M14 6l6 6-6 6" />
  </svg>
)

function SiteNav({
  currentPage,
  overlay = false,
}: {
  currentPage: Page
  overlay?: boolean
}) {
  const cta = overlay
    ? navigationContent.overlayCta
    : navigationContent.innerCta

  return (
    <nav
      className={`nav-shell ${overlay ? "" : "nav-shell-inner"}`}
      aria-label={navigationContent.ariaLabel}
    >
      <a
        className="brand"
        href={navigationContent.brandHref}
        aria-label={navigationContent.brandAriaLabel}
      >
        <span className="brand-mark">{navigationContent.brandMark}</span>
        <span>{navigationContent.brandName}</span>
      </a>
      <div className="nav-links">
        {navigationContent.items.map((item) => (
          <a
            key={item.id}
            href={`#/${item.id}`}
            className={currentPage === item.id ? "is-current" : ""}
            aria-current={currentPage === item.id ? "page" : undefined}
          >
            {item.label}
          </a>
        ))}
      </div>
      <a className="nav-cta" href={cta.href}>
        <span>{cta.label}</span> <ArrowIcon />
      </a>
    </nav>
  )
}

function InnerPageHeader({ page }: { page: Exclude<Page, "home"> }) {
  return (
    <header className="inner-page-header">
      <SiteNav currentPage={page} />
      <div className="inner-page-title section-shell">
        <p>{navigationContent.innerHeaderJournalLabel}</p>
        <h1>{pageNames[page]}</h1>
        <a href={navigationContent.brandHref}>
          <span>{navigationContent.innerHeaderBackArrow}</span>{" "}
          {navigationContent.innerHeaderBackLabel}
        </a>
      </div>
    </header>
  )
}

function getPageFromHash(): Page {
  const route = window.location.hash.replace(/^#\/?/, "")
  return validPages.includes(route as Page) ? (route as Page) : "home"
}

function App() {
  const [page, setPage] = useState<Page>(getPageFromHash)
  const [selectedId, setSelectedId] = useState(defaultRegionId)
  const selected =
    regions.find((region) => region.id === selectedId) ?? regions[0]

  const selectRegion = (id: string) => {
    setSelectedId(id)
    window.setTimeout(() => {
      document
        .getElementById("region-story")
        ?.scrollIntoView({ behavior: "smooth", block: "nearest" })
    }, 40)
  }

  useEffect(() => {
    const handleRoute = () => {
      setPage(getPageFromHash())
      window.scrollTo({ top: 0, behavior: "auto" })
    }

    window.addEventListener("hashchange", handleRoute)
    return () => window.removeEventListener("hashchange", handleRoute)
  }, [])

  return (
    <main className={`site-page site-page-${page}`}>
      {page !== "home" && <InnerPageHeader page={page} />}

      {page === "home" && (
        <>
          <header className="hero" id="home">
            <SiteNav currentPage="home" overlay />

            <div className="hero-shade" />
            <div className="hero-content">
              <p className="eyebrow light">{heroContent.eyebrow}</p>
              <h1>
                {heroContent.titleMain}
                <span>
                  {heroContent.titlePrefix}
                  <em>{heroContent.titleEmphasis}</em>
                </span>
              </h1>
              <p className="hero-tagline">{heroContent.tagline}</p>
              <div className="hero-bottom">
                <p>{heroContent.description}</p>
                <a className="hero-cta" href={heroContent.ctaHref}>
                  {heroContent.ctaLabel} <ArrowIcon />
                </a>
              </div>
            </div>
            <p className="hero-caption">{heroContent.caption}</p>
          </header>

          <section className="intro section-shell" id="story">
            <div className="section-index">
              <span>{aboutContent.indexNumber}</span>
              <span>{aboutContent.indexLabel}</span>
            </div>
            <div className="intro-copy">
              <p className="eyebrow">{aboutContent.eyebrow}</p>
              <h2>
                {aboutContent.headingMain}
                <em>{aboutContent.headingEmphasis}</em>
              </h2>
              <div className="intro-body">
                <p className="lead">{aboutContent.lead}</p>
                <p>{aboutContent.body}</p>
              </div>

              <div className="home-quick-grid">
                {aboutContent.quickCards.map((card) => (
                  <a
                    className="home-quick-card"
                    href={card.href}
                    key={card.href}
                  >
                    <span>{card.chapter}</span>
                    <strong>{card.title}</strong>
                    <small>{card.cta}</small>
                  </a>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {page === "history" && (
        <section className="history" id="history">
          <div className="history-visual">
            <img
              src={historyPageContent.visualImage}
              alt={historyPageContent.visualAlt}
            />
            <p>{historyPageContent.visualCaption}</p>
          </div>
          <div className="history-content">
            <p className="eyebrow light">{historyPageContent.eyebrow}</p>
            <h2>{historyPageContent.heading}</h2>
            <p className="history-lead">{historyPageContent.lead}</p>
            <div className="timeline">
              {historyMoments.map((moment) => (
                <article className="timeline-item" key={moment.id}>
                  <div className="timeline-marker" />
                  <div className="timeline-meta">
                    <strong>{moment.year}</strong>
                    {moment.place && <span>{moment.place}</span>}
                  </div>
                  <div>
                    <h3>{moment.title}</h3>
                    <p>{moment.text}</p>
                  </div>
                </article>
              ))}
            </div>
            <aside className="history-note">
              <img
                src={historyPageContent.keyFigure.image}
                alt={historyPageContent.keyFigure.imageAlt}
                loading="lazy"
              />
              <div>
                <span>{historyPageContent.keyFigure.meta}</span>
                <h3>{historyPageContent.keyFigure.name}</h3>
                <p>{historyPageContent.keyFigure.bio}</p>
                <a
                  href={historyPageContent.keyFigure.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {historyPageContent.keyFigure.sourceLabel}
                </a>
              </div>
            </aside>
          </div>
        </section>
      )}

      {page === "origins" && (
        <section className="origins section-shell" id="origins">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{originsPageContent.eyebrow}</p>
              <h2>{originsPageContent.heading}</h2>
            </div>
            <p className="heading-note">{originsPageContent.headingNote}</p>
          </div>

          <OriginMap
            regions={regions}
            selected={selected}
            onSelectRegion={selectRegion}
          />

          <div className="map-instruction">
            <span className="map-pulse" aria-hidden="true" />
            {originsPageContent.mapInstruction}
          </div>

          <div className="region-grid">
            {regions.map((region) => (
              <button
                className={`region-card region-${region.number} ${
                  selectedId === region.id ? "is-active" : ""
                }`}
                key={region.id}
                onClick={() => selectRegion(region.id)}
                type="button"
                aria-pressed={selectedId === region.id}
              >
                <img
                  src={region.image}
                  alt={`${originsPageContent.cardAltPrefix}${region.name}${originsPageContent.cardAltSuffix}`}
                  loading="lazy"
                  style={{ objectPosition: region.position }}
                />
                <span className="card-overlay" />
                <span className="card-number">{region.number}</span>
                <span className="card-title">
                  <strong>{region.name}</strong>
                  <small>
                    {region.prefecture}
                    {originsPageContent.cardCountrySuffix}
                  </small>
                </span>
                <span className="card-action">
                  {originsPageContent.cardActionLabel} <ArrowIcon />
                </span>
              </button>
            ))}
          </div>

          <div
            className="image-sources"
            aria-label={originsPageContent.sourcesAriaLabel}
          >
            <span>{originsPageContent.sourcesHeading}</span>
            <div>
              {regions.map((region) => (
                <a
                  href={region.photographerUrl}
                  target="_blank"
                  rel="noreferrer"
                  key={`source-${region.id}`}
                >
                  {region.name}: {region.photographer}
                  {originsPageContent.sourcePlatformSuffix}
                </a>
              ))}
            </div>
          </div>

          <article
            className="region-story"
            id="region-story"
            key={selected.id}
          >
            <div className="story-top">
              <div className="story-place">
                <span className="story-number">{selected.number}</span>
                <div>
                  <p>
                    {originsPageContent.prefecturePrefix}
                    {selected.prefecture}
                  </p>
                  <h3>{selected.name}</h3>
                </div>
              </div>
              <p className="story-intro">{selected.intro}</p>
            </div>

            <div className="region-essays">
              <div>
                <span>{originsPageContent.terroirMeta}</span>
                <h4>{originsPageContent.terroirHeading}</h4>
                <p>{selected.terrain}</p>
              </div>
              <div>
                <span>{originsPageContent.legacyMeta}</span>
                <h4>{originsPageContent.legacyHeading}</h4>
                <p>{selected.legacy}</p>
              </div>
            </div>

            <div className="story-image-wrap">
              <img
                src={selected.image}
                alt={`${originsPageContent.storyImageAltPrefix}${selected.name}`}
                loading="lazy"
                style={{ objectPosition: selected.position }}
              />
              <div className="story-facts">
                <div>
                  <span>{originsPageContent.factLabels.cultivar}</span>
                  <strong>{selected.cultivar}</strong>
                </div>
                <div>
                  <span>{originsPageContent.factLabels.taste}</span>
                  <strong>{selected.taste}</strong>
                </div>
                <div>
                  <span>{originsPageContent.factLabels.harvest}</span>
                  <strong>{selected.harvest}</strong>
                </div>
              </div>
            </div>

            <div className="story-details">
              <div>
                <span className="detail-index">
                  {originsPageContent.detailSections.leaf.index}
                </span>
                <h4>{originsPageContent.detailSections.leaf.heading}</h4>
                <p>{selected.leaf}</p>
              </div>
              <div>
                <span className="detail-index">
                  {originsPageContent.detailSections.powder.index}
                </span>
                <h4>{originsPageContent.detailSections.powder.heading}</h4>
                <p>{selected.powder}</p>
              </div>
              <div>
                <span className="detail-index">
                  {originsPageContent.detailSections.milling.index}
                </span>
                <h4>{originsPageContent.detailSections.milling.heading}</h4>
                <p>{selected.milling}</p>
              </div>
            </div>

            <div className="leaf-journey">
              <div className="leaf-journey-heading">
                <p className="eyebrow">{originsPageContent.leafJourney.eyebrow}</p>
                <h3>
                  {originsPageContent.leafJourney.headingPrefix}
                  {selected.cultivar}
                </h3>
                <p>{originsPageContent.leafJourney.description}</p>
              </div>
              {originsPageContent.leafJourney.stages.map((stage) => {
                const stageAlt = stage.useDynamicCultivar
                  ? `${stage.altTemplate ?? ""}${selected.cultivar}`
                  : stage.altTemplate
                    ? `${stage.altTemplate}${selected.name}`
                    : (stage.alt ?? "")
                const stageTitle = stage.useDynamicCultivar
                  ? selected.cultivar
                  : (stage.title ?? "")

                return (
                  <div
                    className={`leaf-stage${stage.large ? " leaf-stage-large" : ""}`}
                    key={stage.stepLabel}
                  >
                    <img src={stage.image} alt={stageAlt} loading="lazy" />
                    <span>{stage.stepLabel}</span>
                    <strong>{stageTitle}</strong>
                  </div>
                )
              })}
            </div>
          </article>
        </section>
      )}

      {page === "grades" && (
        <>
          <section className="grades section-shell" id="grades">
            <div className="section-heading grades-heading">
              <div>
                <p className="eyebrow">{gradesPageContent.eyebrow}</p>
                <h2>{gradesPageContent.heading}</h2>
              </div>
              <p className="heading-note">{gradesPageContent.headingNote}</p>
            </div>

            <div className="grade-grid">
              {matchaGrades.map((grade) => (
                <article className="grade-card" key={grade.id}>
                  <div className="grade-image">
                    <img src={grade.image} alt={grade.alt} loading="lazy" />
                    <span>{grade.number}</span>
                  </div>
                  <div className="grade-copy">
                    <p>{grade.japanese}</p>
                    <h3>{grade.name}</h3>
                    <p>{grade.description}</p>
                    <div>
                      <span>{gradesPageContent.bestForLabel}</span>
                      <strong>{grade.use}</strong>
                    </div>
                    <a
                      className="photo-source"
                      href={grade.photographerUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {gradesPageContent.photoCreditPrefix}
                      {grade.photographer}
                      {gradesPageContent.photoCreditSuffix}
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="process" id="process">
            <div className="process-image">
              <img
                src={gradesPageContent.process.image}
                alt={gradesPageContent.process.imageAlt}
                loading="lazy"
              />
            </div>
            <div className="process-copy">
              <p className="eyebrow light">
                {gradesPageContent.process.eyebrow}
              </p>
              <h2>{gradesPageContent.process.heading}</h2>
              <p>{gradesPageContent.process.description}</p>
              <div className="process-stat">
                <strong>{gradesPageContent.process.statValue}</strong>
                <span>{gradesPageContent.process.statLabel}</span>
              </div>
              <a
                className="process-source"
                href={gradesPageContent.process.sourceUrl}
                target="_blank"
                rel="noreferrer"
              >
                {gradesPageContent.process.sourceLabel}
              </a>
            </div>
          </section>
        </>
      )}

      {page === "serve" && (
        <>
          <section className="serve" id="serve">
            <div className="serve-heading section-shell">
              <div>
                <p className="eyebrow">{servePageContent.eyebrow}</p>
                <h2>{servePageContent.heading}</h2>
              </div>
              <p>{servePageContent.intro}</p>
            </div>

            <div className="serve-layout">
              <div className="serve-video">
                <iframe
                  src={servePageContent.video.embedUrl}
                  title={servePageContent.video.iframeTitle}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
                <div className="video-caption">
                  <div>
                    <span>{servePageContent.video.sourceMeta}</span>
                    <strong>{servePageContent.video.captionTitle}</strong>
                  </div>
                  <a
                    href={servePageContent.video.watchUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {servePageContent.video.ctaLabel} <ArrowIcon />
                  </a>
                </div>
              </div>

              <div className="serve-steps">
                {servePageContent.steps.map((step) => (
                  <article key={step.number}>
                    <span>{step.number}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <MatchaMixer />
        </>
      )}

      <footer>
        <a className="brand footer-brand" href={footerContent.brandHref}>
          <span className="brand-mark">{footerContent.brandMark}</span>
          <span>{footerContent.brandName}</span>
        </a>
        <p>{footerContent.tagline}</p>
        <a href={footerContent.backTopHref} className="back-top">
          {footerContent.backTopLabel} <span>{footerContent.backTopArrow}</span>
        </a>
      </footer>
    </main>
  )
}

export default App
