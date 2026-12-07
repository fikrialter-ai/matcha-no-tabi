import { useState } from "react"
import { japanMapData } from "../data/japanMap"
import { originsPageContent, type Region } from "../data/matchaData"

type OriginMapProps = {
  regions: Region[]
  selected: Region
  onSelectRegion: (id: string) => void
}

// A crop in the original SVG projection. The northern coast leaves the frame at the top.
const viewBox = "-85 285 555 400"
// Each leader ends horizontally, level with the middle of its label.
const labelPositions = {
  uji: { x: 199, y: 425, anchor: "end" },
  nishio: { x: 320, y: 564, anchor: "start" },
  shizuoka: { x: 358, y: 530, anchor: "start" },
  yame: { x: 24, y: 544, anchor: "end" },
  kirishima: { x: 34, y: 615, anchor: "end" },
} as const
const teaRoute = (["kirishima", "yame", "uji", "nishio", "shizuoka"] as const)
  .map((id) => japanMapData.pins[id].join(","))
  .join(" ")

export function OriginMap({ regions, selected, onSelectRegion }: OriginMapProps) {
  const { mapIntro } = originsPageContent
  const [hovered, setHovered] = useState<string>()
  const [focused, setFocused] = useState<string>()
  const highlightedId = hovered ?? focused ?? selected.id

  return (
    <div className="origin-map" id="origin-map">
      <div className="map-canvas" role="group" aria-label={mapIntro.canvasAriaLabel}>
        <svg className="japan-map" viewBox={viewBox} role="group" aria-label={mapIntro.svgAriaLabel}>
          <path className="map-land" d={japanMapData.backgroundPath} />
          <polyline className="map-tea-belt" points={teaRoute} fill="none" />
          {regions.map((region) => {
            const [x, y] = japanMapData.pins[region.id]
            const label = labelPositions[region.id]
            const direction = label.anchor === "start" ? 1 : -1
            const lineEnd = label.x - direction * 6
            const elbow = lineEnd - direction * 15
            const name = `Buka cerita daerah ${region.name}, Prefektur ${region.prefecture}`
            return (
              <g
                key={region.id}
                className={`map-pref-group ${highlightedId === region.id ? "is-highlighted" : ""}`}
                role="button"
                tabIndex={0}
                aria-label={name}
                aria-pressed={selected.id === region.id}
                onMouseEnter={() => setHovered(region.id)}
                onMouseLeave={() => setHovered(undefined)}
                onFocus={() => setFocused(region.id)}
                onBlur={() => setFocused(undefined)}
                onClick={() => onSelectRegion(region.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault()
                    if (!event.repeat) onSelectRegion(region.id)
                  }
                }}
              >
                <title>{name}</title>
                <path className="map-prefecture" d={japanMapData.prefecturePaths[region.id]} />
                <path
                  className="map-label-line"
                  d={`M${x} ${y - 13} L${elbow} ${label.y} H${lineEnd}`}
                  fill="none"
                />
                <text
                  className="map-region-name"
                  x={label.x}
                  y={label.y}
                  textAnchor={label.anchor}
                  dy="0.35em"
                >
                  {region.name}
                </text>
                <g transform={`translate(${x} ${y})`}>
                  <circle className="map-touch-target" r="17" cy="-5" />
                  <path className="map-location-pin" d="M0 0C-2 -3 -8 -8 -8 -13a8 8 0 1 1 16 0C8 -8 2 -3 0 0Z" />
                  <circle className="map-pin-core" cy="-13" r="2.6" />
                </g>
              </g>
            )
          })}
        </svg>
        <div className="map-compass" aria-hidden="true">
          <span>{mapIntro.seaLeft}</span>
          <span>{mapIntro.seaRight}</span>
        </div>
      </div>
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
    </div>
  )
}
