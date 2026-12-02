import { useEffect, useState } from "react"
import {
  aboutContent,
  defaultRegionId,
  footerContent,
  gradeComparisonTable,
  gradesPageContent,
  heroContent,
  historyMoments,
  historyPageContent,
  matchaGrades,
  navigationContent,
  originsPageContent,
  pageNames,
  pageNextNavigation,
  regionComparisonTable,
  regionDetailTabsContent,
  regions,
  servePageContent,
  validPages,
  type Page,
} from "./data/matchaData"
import { OriginMap } from "./components/OriginMap"
import { MatchaMixer } from "./components/MatchaMixer"
import { BrewCalculator } from "./components/BrewCalculator"

type RegionTabId = "history" | "terroir" | "process"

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
  scrolled = false,
}: {
  currentPage: Page
  overlay?: boolean
  scrolled?: boolean
}) {
  const cta = overlay
    ? navigationContent.overlayCta
    : navigationContent.innerCta

  return (
    <div
      className={`sticky-nav-bar ${overlay ? "is-overlay" : "is-inner"} ${
        scrolled ? "is-scrolled" : ""
      }`}
    >
      <nav
        className={`nav-shell ${overlay ? "" : "nav-shell-inner"}`}
        aria-label={navigationContent.ariaLabel}
      >
        <a
          className="brand"
          href={navigationContent.brandHref}
          aria-label={navigationContent.brandAriaLabel}
        >
          {overlay && !scrolled ? (
            <span className="brand-mark">{navigationContent.brandMark}</span>
          ) : overlay && scrolled ? (
            <span className="brand-mark">{navigationContent.brandMark}</span>
          ) : (
            <img
              src={navigationContent.brandLogo}
              alt=""
              aria-hidden="true"
              className="brand-logo-img mix-blend-multiply"
            />
          )}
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
    </div>
  )
}

function InnerPageHeader({ page }: { page: Exclude<Page, "home"> }) {
  return (
    <header className="inner-page-header">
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

function SectionNextBanner({ page }: { page: Page }) {
  const next = pageNextNavigation[page]
  return (
    <nav
      className="next-section-banner section-shell"
      aria-label="Navigasi halaman berikutnya"
    >
      <div>
        <span>{next.eyebrow}</span>
        <strong>{next.label}</strong>
      </div>
      <a className="next-section-btn" href={next.href}>
        <span>Buka Bagian</span> <ArrowIcon />
      </a>
    </nav>
  )
}

function getPageFromHash(): Page {
  const route = window.location.hash.replace(/^#\/?/, "")
  return validPages.includes(route as Page) ? (route as Page) : "home"
}

function App() {
  const [page, setPage] = useState<Page>(getPageFromHash)
  const [selectedId, setSelectedId] = useState(defaultRegionId)
  const [activeRegionTab, setActiveRegionTab] =
    useState<RegionTabId>("history")
  const [scrolled, setScrolled] = useState(false)
  const [showBackTop, setShowBackTop] = useState(false)

  const selected =
    regions.find((region) => region.id === selectedId) ?? regions[0]

  const selectRegion = (id: string) => {
    setSelectedId(id)
    window.setTimeout(() => {
      document
        .getElementById("region-story")
        ?.scrollIntoView({ behavior: "smooth", block: "start" })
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

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 36)
      setShowBackTop(y > 420)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <main className={`site-page site-page-${page}`}>
      <SiteNav
        currentPage={page}
        overlay={page === "home"}
        scrolled={scrolled}
      />

      {page !== "home" && <InnerPageHeader page={page} />}

      {page === "home" && (
        <>
          <header className="hero" id="home">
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
              <img
                src={aboutContent.logoImage}
                alt={aboutContent.logoAlt}
                className="about-logo mix-blend-multiply"
                loading="lazy"
              />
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

          <SectionNextBanner page="home" />
        </>
      )}

      {page === "history" && (
        <>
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
                </div>
              </aside>
            </div>
          </section>

          <div className="next-banner-surface">
            <SectionNextBanner page="history" />
          </div>
        </>
      )}

      {page === "origins" && (
        <>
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

            {/* Tabel Perbandingan Ringkas 5 Daerah */}
            <div className="comparison-block">
              <div className="comparison-head">
                <p className="eyebrow">{regionComparisonTable.eyebrow}</p>
                <h3>{regionComparisonTable.heading}</h3>
              </div>
              <div className="comparison-table-wrap overflow-x-auto">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>{regionComparisonTable.columns.region}</th>
                      <th>{regionComparisonTable.columns.prefecture}</th>
                      <th>{regionComparisonTable.columns.nickname}</th>
                      <th>{regionComparisonTable.columns.highlight}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {regionComparisonTable.rows.map((row) => (
                      <tr
                        key={row.id}
                        className={selectedId === row.id ? "is-selected-row" : ""}
                        onClick={() => selectRegion(row.id)}
                      >
                        <td>
                          <strong>{row.region}</strong>
                        </td>
                        <td>{row.prefecture}</td>
                        <td>{row.nickname}</td>
                        <td>{row.highlight}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Detail Daerah dengan Indikator Profil Rasa & Sistem 3 Tab */}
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
                      {selected.prefecture} · {selected.tagline}
                    </p>
                    <h3>{selected.name}</h3>
                  </div>
                </div>
                <p className="story-intro">{selected.intro}</p>
              </div>

              {/* Indikator Visual Profil Rasa (Umami, Manis, Pahit/Sepat, Body) */}
              <div
                className="region-flavor-panel"
                aria-label={`${regionDetailTabsContent.flavorCardTitle} ${selected.name}`}
              >
                <div className="flavor-panel-head">
                  <strong>{regionDetailTabsContent.flavorCardTitle}</strong>
                  <span>{regionDetailTabsContent.flavorScaleNote}</span>
                </div>
                <div className="flavor-bars-grid">
                  {regionDetailTabsContent.metrics.map((metric) => {
                    const score = selected.flavorScore[metric.key]
                    return (
                      <div className="flavor-bar-item" key={metric.key}>
                        <div className="flavor-bar-meta">
                          <span>{metric.label}</span>
                          <strong>{score}/5</strong>
                        </div>
                        <div
                          className="flavor-segments"
                          role="img"
                          aria-label={`${metric.label}: ${score} dari 5`}
                        >
                          {[1, 2, 3, 4, 5].map((step) => (
                            <span
                              key={step}
                              className={`flavor-seg ${
                                step <= score ? "is-filled" : ""
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Sistem 3 Tab Interaktif: Sejarah | Terroir & Kultivar | Pengolahan */}
              <div className="region-tabs-container">
                <div
                  className="region-tab-bar"
                  role="tablist"
                  aria-label={`Informasi mendalam daerah ${selected.name}`}
                >
                  {regionDetailTabsContent.tabs.map((tab) => {
                    const isActive = activeRegionTab === tab.id
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        className={`region-tab-btn ${
                          isActive ? "is-active" : ""
                        }`}
                        onClick={() => setActiveRegionTab(tab.id)}
                      >
                        {tab.label}
                      </button>
                    )
                  })}
                </div>

                <div className="region-tab-panel" role="tabpanel">
                  {activeRegionTab === "history" && (
                    <div className="tab-pane-single">
                      <h4>{regionDetailTabsContent.labels.historyTitle}</h4>
                      <p>{selected.legacy}</p>
                    </div>
                  )}

                  {activeRegionTab === "terroir" && (
                    <div className="tab-pane-split">
                      <div>
                        <h4>{regionDetailTabsContent.labels.terroirTitle}</h4>
                        <p>{selected.terrain}</p>
                      </div>
                      <div>
                        <h4>{regionDetailTabsContent.labels.cultivarTitle}</h4>
                        <p>{selected.leaf}</p>
                      </div>
                    </div>
                  )}

                  {activeRegionTab === "process" && (
                    <div className="tab-pane-split">
                      <div>
                        <h4>{regionDetailTabsContent.labels.millingTitle}</h4>
                        <p>{selected.milling}</p>
                      </div>
                      <div>
                        <h4>{regionDetailTabsContent.labels.servingTitle}</h4>
                        <p>{selected.powder}</p>
                      </div>
                    </div>
                  )}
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

              <div className="leaf-journey">
                <div className="leaf-journey-heading">
                  <p className="eyebrow">
                    {originsPageContent.leafJourney.eyebrow}
                  </p>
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
                      className={`leaf-stage${
                        stage.large ? " leaf-stage-large" : ""
                      }`}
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

          <SectionNextBanner page="origins" />
        </>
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
                    <p className="grade-characteristics">
                      <strong>
                        {gradesPageContent.characteristicsLabel}:
                      </strong>{" "}
                      {grade.characteristics}
                    </p>
                    <div>
                      <span>{gradesPageContent.bestForLabel}</span>
                      <strong>{grade.use}</strong>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Tabel Perbandingan Cepat 3 Grade */}
            <div className="comparison-block">
              <div className="comparison-head">
                <p className="eyebrow">{gradeComparisonTable.eyebrow}</p>
                <h3>{gradeComparisonTable.heading}</h3>
              </div>
              <div className="comparison-table-wrap overflow-x-auto">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      {gradeComparisonTable.headers.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {gradeComparisonTable.rows.map((row) => (
                      <tr key={row.aspect}>
                        <td>
                          <strong>{row.aspect}</strong>
                        </td>
                        <td>{row.ceremonial}</td>
                        <td>{row.premium}</td>
                        <td>{row.culinary}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <aside className="grade-knowledge">
              <h3>{gradesPageContent.didYouKnowTitle}</h3>
              <p>{gradesPageContent.didYouKnowText}</p>
            </aside>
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
            </div>
          </section>

          <SectionNextBanner page="grades" />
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
                <div className="serve-video-frame">
                  <video
                    src={servePageContent.video.videoSrc}
                    poster={servePageContent.video.posterImage}
                    title={servePageContent.video.title}
                    controls
                    playsInline
                    preload="metadata"
                  />
                </div>
                <div className="video-caption">
                  <div>
                    <span>{servePageContent.video.sourceMeta}</span>
                    <strong>{servePageContent.video.captionTitle}</strong>
                  </div>
                  <p className="video-credit-note">
                    {servePageContent.video.creditNote}
                  </p>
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

          <BrewCalculator />

          <MatchaMixer />

          <SectionNextBanner page="serve" />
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

      {showBackTop && (
        <button
          type="button"
          className="floating-back-top"
          aria-label="Kembali ke bagian atas halaman"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          ↑
        </button>
      )}
    </main>
  )
}

export default App
