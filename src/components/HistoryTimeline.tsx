import { useState } from "react"
import { historyMoments, historyPageContent, type HistoryMoment } from "../data/matchaData"

function EraStamp({ era }: { era: HistoryMoment }) {
  const [failed, setFailed] = useState(false)
  return (
    <span className="era-stamp" aria-hidden="true">
      {era.artwork && !failed ? (
        <img className="archival-tone" src={era.artwork.stamp?.src ?? era.artwork.src} alt="" loading="lazy" onError={() => setFailed(true)} />
      ) : (
        <span>{era.year}</span>
      )}
    </span>
  )
}

export function HistoryTimeline() {
  const [activeId, setActiveId] = useState<string | null>(null)
  const { eyebrow, heading, lead, keyFigure } = historyPageContent

  return (
    <section className="history" id="history" aria-labelledby="history-heading">
      <figure className="history-visual">
        <img src="/aset/sejarah/chanoyu-upacara.jpg" alt="Penyajian teh dalam upacara chanoyu di Jepang" />
        <figcaption>Chanoyu, jalan teh Jepang</figcaption>
      </figure>
      <div className="history-content">
        <p className="eyebrow light">{eyebrow}</p>
        <h2 id="history-heading">{heading}</h2>
        <p className="history-lead">{lead}</p>
        <ol className="timeline" aria-label="Linimasa sejarah matcha">
          {historyMoments.map((era) => {
            const open = era.id === activeId
            return (
              <li key={era.id} className="timeline-item">
                <div className="timeline-meta" id={`date-${era.id}`}>
                  <strong>{era.year}</strong>
                  <span>{era.place}</span>
                </div>
                <h3>
                  <button
                    className="stamp-button"
                    type="button"
                    aria-expanded={open}
                    aria-controls={`story-${era.id}`}
                    aria-describedby={`date-${era.id}`}
                    onClick={() => setActiveId(open ? null : era.id)}
                  >
                    <EraStamp era={era} />
                    <span>{era.title}</span>
                  </button>
                </h3>
                <div id={`story-${era.id}`} className="timeline-story" hidden={!open}>
                  <p>{era.text}</p>
                  {open && era.artwork && (
                    <figure className="stamp-detail">
                      <img
                        src={era.artwork.src}
                        className={era.artwork.stamp ? undefined : "archival-tone"}
                        alt={era.artwork.alt}
                      />
                      <figcaption>
                        <strong>{era.artwork.title}</strong>
                        <p>{era.artwork.caption}</p>
                        {era.artwork.source ? (
                          <a href={era.artwork.source}>{era.artwork.credit}</a>
                        ) : (
                          <small>{era.artwork.credit}</small>
                        )}
                        {era.artwork.license && (
                          <small>
                            <a href={era.artwork.license.url}>{era.artwork.license.label}</a>
                            {" · "}{era.artwork.license.changes}
                          </small>
                        )}
                        {era.artwork.stamp && <a href={era.artwork.stamp.source}>{era.artwork.stamp.credit}</a>}
                      </figcaption>
                    </figure>
                  )}
                  {era.id === "eisai" && (
                    <aside className="history-note">
                      <span>{keyFigure.meta}</span>
                      <h4>{keyFigure.name}</h4>
                      <p>{keyFigure.bio}</p>
                    </aside>
                  )}
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
