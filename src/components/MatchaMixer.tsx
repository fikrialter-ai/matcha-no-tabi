import { useMemo, useState } from "react"
import {
  buildMixResult,
  drinkAddons,
  drinkBases,
  type AddonId,
  type BaseId,
  type DrinkAddon,
  type TempId,
} from "../data/mixerData"

type LayerSegment = {
  id: string
  label: string
  color: string
  accent?: string
  kind: "addon-bottom" | "base-liquid" | "matcha" | "foam"
  weight: number
}

function buildLayers(
  baseId: BaseId,
  addons: DrinkAddon[],
): LayerSegment[] {
  const bottom = addons.filter((a) => a.position === "bottom")
  const top = addons.filter((a) => a.position === "top")

  const layers: LayerSegment[] = []

  for (const b of bottom) {
    layers.push({
      id: b.id,
      label: b.name,
      color: b.color,
      accent: b.accentColor,
      kind: "addon-bottom",
      weight: bottom.length === 2 ? 16 : 24,
    })
  }

  if (baseId === "latte") {
    layers.push({
      id: "milk",
      label: "Susu segar / oat",
      color: "#f4efe2",
      accent: "#e5decb",
      kind: "base-liquid",
      weight: 42,
    })
    layers.push({
      id: "matcha-shot",
      label: "Kocokan Matcha",
      color: "#45682e",
      accent: "#658c48",
      kind: "matcha",
      weight: 26,
    })
  } else {
    layers.push({
      id: "usucha-shot",
      label: "Usucha Matcha Murni",
      color: "#43662c",
      accent: "#678d4b",
      kind: "matcha",
      weight: 66,
    })
  }

  for (const t of top) {
    layers.push({
      id: t.id,
      label: t.name,
      color: t.color,
      accent: t.accentColor,
      kind: "foam",
      weight: 18,
    })
  }

  return layers
}

const presets: {
  label: string
  base: BaseId
  temp: TempId
  addons: AddonId[]
}[] = [
  {
    label: "Strawberry Matcha",
    base: "latte",
    temp: "iced",
    addons: ["strawberry"],
  },
  {
    label: "Mango Cloud Matcha",
    base: "latte",
    temp: "iced",
    addons: ["mango", "foam"],
  },
  {
    label: "Brown Sugar Latte",
    base: "latte",
    temp: "iced",
    addons: ["brownsugar"],
  },
  {
    label: "Usucha Tradisional",
    base: "usucha",
    temp: "hot",
    addons: [],
  },
]

export function MatchaMixer() {
  const [baseId, setBaseId] = useState<BaseId>("latte")
  const [temp, setTemp] = useState<TempId>("iced")
  const [addonIds, setAddonIds] = useState<AddonId[]>(["strawberry"])
  const [pourKey, setPourKey] = useState(1)

  const selectedAddons = useMemo(
    () =>
      addonIds
        .map((id) => drinkAddons.find((a) => a.id === id))
        .filter((a): a is DrinkAddon => Boolean(a)),
    [addonIds],
  )

  const layers = useMemo(
    () => buildLayers(baseId, selectedAddons),
    [baseId, selectedAddons],
  )

  const result = useMemo(
    () => buildMixResult(baseId, temp, addonIds),
    [baseId, temp, addonIds],
  )

  const toggleAddon = (id: AddonId) => {
    setAddonIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id)
      }
      if (prev.length >= 2) {
        return [prev[1], id]
      }
      return [...prev, id]
    })
    setPourKey((k) => k + 1)
  }

  const applyPreset = (p: (typeof presets)[number]) => {
    setBaseId(p.base)
    setTemp(p.temp)
    setAddonIds(p.addons)
    setPourKey((k) => k + 1)
  }

  const handleReset = () => {
    setBaseId("usucha")
    setTemp("hot")
    setAddonIds([])
    setPourKey((k) => k + 1)
  }

  const handlePourAgain = () => {
    setPourKey((k) => k + 1)
  }

  // Compute stacked SVG rectangles inside vessel interior
  const totalWeight = layers.reduce((s, l) => s + l.weight, 0)
  const cupTopY = temp === "iced" ? 76 : 124
  const cupBottomY = temp === "iced" ? 348 : 308
  const liquidHeight = cupBottomY - cupTopY

  let cursorBottom = cupBottomY
  const stackedRects = layers.map((layer, index) => {
    const h = (layer.weight / totalWeight) * liquidHeight
    const y = cursorBottom - h
    cursorBottom = y
    return {
      ...layer,
      y,
      height: h + 0.8, // slight overlap prevents hairline seam
      delayMs: index * 140,
    }
  })

  return (
    <section
      className="mixer-section section-shell"
      id="mixer"
      aria-labelledby="mixer-heading"
    >
      <div className="section-heading mixer-heading">
        <div>
          <p className="eyebrow">Simulasi Penyajian Interaktif</p>
          <h2 id="mixer-heading">Racik sajian matchamu</h2>
        </div>
        <p className="heading-note">
          Padukan dasar matcha dengan suhu dan bahan pilihan—seperti stroberi
          segar, mangga, atau gula aren—lalu lihat lapisan visual dan takaran
          resepnya secara langsung.
        </p>
      </div>

      <div className="mixer-presets" role="group" aria-label="Racikan populer">
        <span className="mixer-presets-label">Coba cepat:</span>
        {presets.map((p) => {
          const isCurrent =
            p.base === baseId &&
            p.temp === temp &&
            p.addons.length === addonIds.length &&
            p.addons.every((a) => addonIds.includes(a))
          return (
            <button
              key={p.label}
              type="button"
              className={`preset-chip ${isCurrent ? "is-active" : ""}`}
              onClick={() => applyPreset(p)}
            >
              {p.label}
            </button>
          )
        })}
      </div>

      <div className="mixer-grid">
        {/* Panel Kontrol Kiri */}
        <div className="mixer-controls">
          <div className="mixer-step-group">
            <div className="mixer-step-header">
              <span>01</span>
              <h3>Pilih dasar minuman</h3>
            </div>
            <div className="mixer-choice-row">
              {drinkBases.map((b) => {
                const active = baseId === b.id
                return (
                  <button
                    key={b.id}
                    type="button"
                    className={`mixer-option-card ${active ? "is-active" : ""}`}
                    aria-pressed={active}
                    onClick={() => {
                      setBaseId(b.id)
                      setPourKey((k) => k + 1)
                    }}
                  >
                    <strong>{b.name}</strong>
                    <small>{b.subtitle}</small>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mixer-step-group">
            <div className="mixer-step-header">
              <span>02</span>
              <h3>Pilih suhu sajian</h3>
            </div>
            <div className="mixer-choice-row">
              <button
                type="button"
                className={`mixer-option-card ${temp === "iced" ? "is-active" : ""}`}
                aria-pressed={temp === "iced"}
                onClick={() => {
                  setTemp("iced")
                  setPourKey((k) => k + 1)
                }}
              >
                <strong>Dingin (Iced)</strong>
                <small>Gelas tinggi dengan es batu kristal & lapisan terpisah</small>
              </button>
              <button
                type="button"
                className={`mixer-option-card ${temp === "hot" ? "is-active" : ""}`}
                aria-pressed={temp === "hot"}
                onClick={() => {
                  setTemp("hot")
                  setPourKey((k) => k + 1)
                }}
              >
                <strong>Hangat (Hot)</strong>
                <small>Disajikan dalam mangkuk chawan keramik tradisional</small>
              </button>
            </div>
          </div>

          <div className="mixer-step-group">
            <div className="mixer-step-header">
              <span>03</span>
              <div>
                <h3>Campurkan bahan rasa</h3>
                <p className="mixer-helper">
                  Opsional · pilih hingga 2 bahan ({addonIds.length}/2 dipilih)
                </p>
              </div>
            </div>
            <div className="mixer-addon-grid">
              {drinkAddons.map((addon) => {
                const active = addonIds.includes(addon.id)
                return (
                  <button
                    key={addon.id}
                    type="button"
                    className={`mixer-addon-btn ${active ? "is-active" : ""}`}
                    aria-pressed={active}
                    onClick={() => toggleAddon(addon.id)}
                  >
                    <span
                      className="addon-swatch"
                      style={{
                        background: `linear-gradient(135deg, ${addon.color}, ${addon.accentColor})`,
                      }}
                      aria-hidden="true"
                    />
                    <span className="addon-text">
                      <strong>{addon.name}</strong>
                      <small>{addon.tag}</small>
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mixer-actions">
            <button
              type="button"
              className="mixer-btn-primary"
              onClick={handlePourAgain}
            >
              Sajikan Ulang Animasi
            </button>
            <button
              type="button"
              className="mixer-btn-reset"
              onClick={handleReset}
            >
              Kembalikan ke Murni
            </button>
          </div>
        </div>

        {/* Visual Gelas / Chawan & Kartu Hasil */}
        <div className="mixer-stage">
          <div className="mixer-visual-panel">
            <div className="mixer-stage-badge">
              <span>Visual Lapisan</span>
              <strong>{temp === "iced" ? "Gelas Saji Dingin" : "Chawan Keramik"}</strong>
            </div>

            <div className="mixer-cup-wrap" key={pourKey}>
              <svg
                viewBox="0 0 320 400"
                className="mixer-svg"
                role="img"
                aria-label={`Visual minuman ${result.title}`}
              >
                <defs>
                  {/* Bentuk dalam gelas tinggi (iced) */}
                  <clipPath id="clip-iced-glass">
                    <path d="M88 64 L232 64 L214 344 Q212 356 198 356 L122 356 Q108 356 106 344 Z" />
                  </clipPath>
                  {/* Bentuk dalam mangkuk chawan (hot) */}
                  <clipPath id="clip-hot-chawan">
                    <path d="M58 118 L262 118 Q258 262 214 304 Q196 316 160 316 Q124 316 106 304 Q62 262 58 118 Z" />
                  </clipPath>
                  <linearGradient id="glass-shine" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.34" />
                    <stop offset="28%" stopColor="#ffffff" stopOpacity="0.06" />
                    <stop offset="82%" stopColor="#ffffff" stopOpacity="0.02" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0.22" />
                  </linearGradient>
                </defs>

                {/* Bayangan alas */}
                <ellipse
                  cx="160"
                  cy={temp === "iced" ? "366" : "332"}
                  rx={temp === "iced" ? "66" : "78"}
                  ry="10"
                  fill="rgba(20, 26, 14, 0.28)"
                />

                {/* Uap halus saat disajikan hangat */}
                {temp === "hot" && (
                  <g className="mixer-steam" stroke="rgba(232,227,203,0.55)" strokeWidth="2.2" fill="none" strokeLinecap="round">
                    <path d="M126 98 Q118 78 128 60 Q136 44 126 26" />
                    <path d="M162 92 Q154 70 164 52 Q172 36 162 18" />
                    <path d="M196 98 Q188 78 198 60 Q206 44 196 26" />
                  </g>
                )}

                {/* Isi cairan berlapis */}
                <g
                  clipPath={
                    temp === "iced"
                      ? "url(#clip-iced-glass)"
                      : "url(#clip-hot-chawan)"
                  }
                >
                  {/* Latar dalam wadah */}
                  <rect
                    x="40"
                    y="55"
                    width="240"
                    height="310"
                    fill={temp === "iced" ? "rgba(255,255,255,0.09)" : "#2f241d"}
                  />

                  {stackedRects.map((seg) => (
                    <g
                      key={seg.id}
                      className="mixer-layer-anim"
                      style={{ animationDelay: `${seg.delayMs}ms` }}
                    >
                      <rect
                        x="45"
                        y={seg.y}
                        width="230"
                        height={seg.height}
                        fill={seg.color}
                      />
                      {/* Gelombang gradasi halus antar lapisan */}
                      {seg.accent && (
                        <ellipse
                          cx="160"
                          cy={seg.y + 4}
                          rx="110"
                          ry="7"
                          fill={seg.accent}
                          opacity="0.55"
                        />
                      )}
                      {/* Tekstur potongan buah untuk stroberi / mangga */}
                      {(seg.id === "strawberry" || seg.id === "mango") && (
                        <g fill={seg.accent || "#fff"} opacity="0.65">
                          <circle cx="122" cy={seg.y + seg.height * 0.55} r="4.5" />
                          <circle cx="148" cy={seg.y + seg.height * 0.72} r="3.5" />
                          <circle cx="176" cy={seg.y + seg.height * 0.48} r="5" />
                          <circle cx="196" cy={seg.y + seg.height * 0.68} r="3.8" />
                          <circle cx="136" cy={seg.y + seg.height * 0.36} r="3.2" />
                        </g>
                      )}
                      {/* Busa mikro chasen di permukaan matcha */}
                      {seg.kind === "matcha" && (
                        <rect
                          x="45"
                          y={seg.y}
                          width="230"
                          height="7"
                          fill="#7aa358"
                          opacity="0.72"
                        />
                      )}
                    </g>
                  ))}

                  {/* Es batu kristal untuk sajian dingin */}
                  {temp === "iced" && (
                    <g
                      className="mixer-ice-group"
                      fill="rgba(255, 255, 255, 0.36)"
                      stroke="rgba(255, 255, 255, 0.68)"
                      strokeWidth="1.2"
                    >
                      <rect
                        x="114"
                        y="132"
                        width="38"
                        height="34"
                        rx="6"
                        transform="rotate(-11 133 149)"
                      />
                      <rect
                        x="162"
                        y="146"
                        width="40"
                        height="36"
                        rx="6"
                        transform="rotate(9 182 164)"
                      />
                      <rect
                        x="132"
                        y="188"
                        width="38"
                        height="34"
                        rx="6"
                        transform="rotate(6 151 205)"
                      />
                    </g>
                  )}

                  {/* Kilau kaca gelas */}
                  {temp === "iced" && (
                    <rect
                      x="84"
                      y="60"
                      width="152"
                      height="300"
                      fill="url(#glass-shine)"
                    />
                  )}
                </g>

                {/* Garis kontur wadah */}
                {temp === "iced" ? (
                  <g>
                    {/* Sedotan kaca opsional */}
                    <path
                      d="M196 28 L172 340"
                      stroke="rgba(232,227,203,0.6)"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                    <path
                      d="M88 64 L232 64 L214 344 Q212 356 198 356 L122 356 Q108 356 106 344 Z"
                      fill="none"
                      stroke="rgba(232, 227, 203, 0.85)"
                      strokeWidth="2.5"
                    />
                    <ellipse
                      cx="160"
                      cy="64"
                      rx="72"
                      ry="8"
                      fill="rgba(255,255,255,0.08)"
                      stroke="rgba(232, 227, 203, 0.85)"
                      strokeWidth="2"
                    />
                  </g>
                ) : (
                  <g>
                    {/* Bodi luar keramik chawan */}
                    <path
                      d="M58 118 L262 118 Q258 262 214 304 Q196 316 160 316 Q124 316 106 304 Q62 262 58 118 Z"
                      fill="none"
                      stroke="#d8cfb8"
                      strokeWidth="3.2"
                    />
                    {/* Kaki chawan (kōdai) */}
                    <path
                      d="M126 315 L130 328 L190 328 L194 315"
                      fill="#3c2a1e"
                      stroke="#d8cfb8"
                      strokeWidth="2.2"
                    />
                    <ellipse
                      cx="160"
                      cy="118"
                      rx="102"
                      ry="10"
                      fill="rgba(255,255,255,0.06)"
                      stroke="#d8cfb8"
                      strokeWidth="2.2"
                    />
                  </g>
                )}
              </svg>

              {/* Legenda susunan lapisan */}
              <ul className="mixer-layer-legend" aria-label="Urutan lapisan minuman dari atas ke bawah">
                {[...layers].reverse().map((l) => (
                  <li key={`leg-${l.id}`}>
                    <span
                      className="legend-dot"
                      style={{ backgroundColor: l.color }}
                    />
                    <span>{l.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Kartu Hasil Racikan */}
          <article className="mixer-result-card" aria-live="polite">
            <div className="mixer-result-head">
              <p className="eyebrow">Hasil Racikanmu</p>
              <h3>{result.title}</h3>
              <p className="mixer-result-sub">{result.subtitle}</p>
            </div>

            <p className="mixer-tasting-note">{result.tastingNote}</p>

            <div className="mixer-meters" aria-label="Profil rasa minuman">
              <div className="mixer-meter">
                <div>
                  <span>Manis</span>
                  <strong>{result.tasteProfile.sweet}%</strong>
                </div>
                <div className="meter-track">
                  <div
                    className="meter-fill"
                    style={{ width: `${result.tasteProfile.sweet}%` }}
                  />
                </div>
              </div>
              <div className="mixer-meter">
                <div>
                  <span>Umami Teh</span>
                  <strong>{result.tasteProfile.umami}%</strong>
                </div>
                <div className="meter-track">
                  <div
                    className="meter-fill"
                    style={{ width: `${result.tasteProfile.umami}%` }}
                  />
                </div>
              </div>
              <div className="mixer-meter">
                <div>
                  <span>Kesegaran</span>
                  <strong>{result.tasteProfile.fresh}%</strong>
                </div>
                <div className="meter-track">
                  <div
                    className="meter-fill"
                    style={{ width: `${result.tasteProfile.fresh}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="mixer-recipe">
              <h4>Takaran & urutan saji</h4>
              <ol>
                {result.steps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </div>

            <div className="mixer-grade-rec">
              <div>
                <span>Rekomendasi bubuk</span>
                <strong>{result.recommendedGradeName}</strong>
              </div>
              <a href="#/grades">Pelajari jenis matcha →</a>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
