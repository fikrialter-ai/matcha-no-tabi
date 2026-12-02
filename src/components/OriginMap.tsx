import { japanMapData } from "../data/japanMap"
import type { Region } from "../data/matchaData"

type OriginMapProps = {
  regions: Region[]
  selected: Region
  onSelectRegion: (id: string) => void
}

// Offset positions (% in map-canvas) carefully arranged around real projected pin anchors so photo pins never collide
const pinOffsets: Record<
  string,
  { left: string; top: string; align: "left" | "right" }
> = {
  shizuoka: { left: "69%", top: "63%", align: "right" },
  nishio: { left: "53%", top: "77%", align: "right" },
  uji: { left: "34%", top: "58%", align: "left" },
  yame: { left: "16%", top: "74%", align: "left" },
  kirishima: { left: "24%", top: "90%", align: "right" },
}

export function OriginMap({
  regions,
  selected,
  onSelectRegion,
}: OriginMapProps) {
  return (
    <div className="origin-map">
      <div className="map-intro">
        <span className="map-coordinate">31°–36° LU · Kepulauan Jepang</span>
        <div>
          <p className="eyebrow light">Peta Asal Interaktif</p>
          <h3>Lima daerah. Satu perjalanan rasa.</h3>
          <p>
            Telusuri sabuk teh Jepang dari lereng vulkanik Kirishima di Kyushu
            hingga kaki Gunung Fuji di Shizuoka. Klik wilayah prefektur yang
            menyala atau penanda foto di peta untuk membaca terroir, kultivar,
            serta metode penggilingan setiap daerah.
          </p>
        </div>
        <div className="map-selected">
          <span>Sedang dijelajahi</span>
          <strong>
            {selected.name}, Prefektur {selected.prefecture}
          </strong>
          <small className="map-selected-meta">
            Kultivar: {selected.cultivar} · Panen {selected.harvest}
          </small>
        </div>
      </div>

      <div
        className="map-canvas"
        aria-label="Peta interaktif lima daerah penghasil matcha di Jepang"
      >
        <svg
          className="japan-map"
          viewBox={japanMapData.viewBox}
          role="img"
          aria-label="Peta kepulauan Jepang dengan lima prefektur penghasil matcha"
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

        {regions.map((region) => {
          const pos = pinOffsets[region.id] ?? {
            left: "50%",
            top: "50%",
            align: "right",
          }
          const isActive = selected.id === region.id
          return (
            <button
              className={`map-pin map-pin-${region.id} map-pin-align-${pos.align} ${
                isActive ? "is-active" : ""
              }`}
              style={{ left: pos.left, top: pos.top }}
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
  )
}
