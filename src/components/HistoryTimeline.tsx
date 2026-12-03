import { historyMoments, historyPageContent } from "../data/matchaData"

export function HistoryTimeline() {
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
          {historyMoments.map((era) => (
            <li key={era.id} className="timeline-item">
              <span className="timeline-marker" aria-hidden="true" />
              <div className="timeline-meta">
                <strong>{era.year}</strong>
                <span>{era.place}</span>
              </div>
              <div>
                <h3>{era.title}</h3>
                <p>{era.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <aside className="history-note">
          <img src="/aset/sejarah/04-kamakura-eisai.webp" alt="Potret Myōan Eisai" loading="lazy" />
          <div>
            <span>{keyFigure.meta}</span>
            <h3>{keyFigure.name}</h3>
            <p>{keyFigure.bio}</p>
          </div>
        </aside>
      </div>
    </section>
  )
}
