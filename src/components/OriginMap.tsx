import { japanMapData } from "../data/japanMap"
import { originsPageContent, type Region } from "../data/matchaData"

type OriginMapProps = {
  regions: Region[]
  selected: Region
  onSelectRegion: (id: string) => void
}

export function OriginMap({
  regions,
  selected,
  onSelectRegion,
}: OriginMapProps) {
  const { mapIntro } = originsPageContent

  return (
    <div className="origin-map">
      <div className="map-intro">
        <span className="map-coordinate">{mapIntro.coordinate}</span>
        <div>
          <p className="eyebrow light">{mapIntro.eyebrow}</p>
          <h3>{mapIntro.heading}</h3>
          <p>{mapIntro.description}</p>
        </div>
        <div className="map-selected">
          <span>{mapIntro.selectedLabel}</span>
          <strong>
            {selected.name}, {mapIntro.selectedPrefecturePrefix}
            {selected.prefecture}
          </strong>
          <small className="map-selected-meta">
            {mapIntro.cultivarLabel}: {selected.cultivar} · {selected.tagline}
          </small>
        </div>
      </div>

      <div className="map-canvas" aria-label={mapIntro.canvasAriaLabel}>
        <svg
          className="japan-map"
          viewBox={japanMapData.viewBox}
          role="img"
          aria-label={mapIntro.svgAriaLabel}
        >
          {/* Kepulauan Jepang utama */}
          <path className="map-land" d={japanMapData.backgroundPath} />

          {/* Garis penghubung halus dari titik koordinat asli ke tiap kota teh */}
          <polyline
            className="map-tea-belt"
            points="80.8,627.6 73.9,570.4 251,500.3 293.5,501.4 338.1,496.7"
            fill="none"
          />

          {/* Prefektur penghasil matcha yang bisa diklik langsung */}
          {regions.map((region) => {
            const d =
              japanMapData.prefecturePaths[
                region.id as keyof typeof japanMapData.prefecturePaths
              ]
            const coord =
              japanMapData.pins[region.id as keyof typeof japanMapData.pins]
            const isActive = selected.id === region.id
            return (
              <g
                key={`pref-${region.id}`}
                className={`map-pref-group ${isActive ? "is-active" : ""}`}
                onClick={() => onSelectRegion(region.id)}
              >
                {d && (
                  <path
                    className={`map-prefecture ${isActive ? "is-active" : ""}`}
                    d={d}
                  >
                    <title>
                      {region.name} ({region.prefecture})
                    </title>
                  </path>
                )}
                {coord && (
                  <g transform={`translate(${coord[0]}, ${coord[1]})`}>
                    {isActive && (
                      <circle className="map-anchor-ring" r="11" cx="0" cy="0" />
                    )}
                    <circle
                      className={`map-anchor-dot ${isActive ? "is-active" : ""}`}
                      r={isActive ? "5" : "3.8"}
                      cx="0"
                      cy="0"
                    />
                  </g>
                )}
              </g>
            )
          })}
        </svg>

        <div className="map-compass" aria-hidden="true">
          <span>LAUT JEPANG</span>
          <span>SAMUDRA PASIFIK</span>
        </div>

        <div className="map-pin-list">
          {regions.map((region) => {
            const pos = region.mapPin
            const isActive = selected.id === region.id
            return (
              <button
                className={`map-pin map-pin-${region.id} map-pin-align-${pos.align} ${
                  isActive ? "is-active" : ""
                }`}
                style={{ top: pos.top }}
                key={`map-btn-${region.id}`}
                onClick={() => onSelectRegion(region.id)}
                type="button"
                aria-label={`Buka cerita daerah ${region.name}, Prefektur ${region.prefecture}`}
                aria-pressed={isActive}
              >
                <span className="map-pin-image">
                  <img
                    src={region.image}
                    alt=""
                    loading="lazy"
                    style={{ objectPosition: region.position }}
                  />
                </span>
                <span className="map-pin-label">
                  <strong>{region.name}</strong>
                  <small>{region.prefecture}</small>
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
