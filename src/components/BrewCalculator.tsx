import { useEffect, useState } from "react"
import {
  brewCalculatorContent,
  type BrewStyleId,
} from "../data/matchaData"

export function BrewCalculator() {
  const [styleId, setStyleId] = useState<BrewStyleId>("usucha")
  const [servings, setServings] = useState(1)
  const [secondsLeft, setSecondsLeft] = useState(30)
  const [isRunning, setIsRunning] = useState(false)

  const currentStyle =
    brewCalculatorContent.styles.find((s) => s.id === styleId) ??
    brewCalculatorContent.styles[0]

  useEffect(() => {
    if (!isRunning) return
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [isRunning])

  const selectStyle = (id: BrewStyleId) => {
    const next =
      brewCalculatorContent.styles.find((s) => s.id === id) ??
      brewCalculatorContent.styles[0]
    setStyleId(id)
    setIsRunning(false)
    setSecondsLeft(next.whiskSeconds)
  }

  const handleToggleTimer = () => {
    if (secondsLeft === 0) {
      setSecondsLeft(currentStyle.whiskSeconds)
      setIsRunning(true)
      return
    }
    setIsRunning((prev) => !prev)
  }

  const handleResetTimer = () => {
    setIsRunning(false)
    setSecondsLeft(currentStyle.whiskSeconds)
  }

  const progressPct = Math.round(
    ((currentStyle.whiskSeconds - secondsLeft) / currentStyle.whiskSeconds) *
      100,
  )

  const timerStatusNote =
    secondsLeft === 0
      ? brewCalculatorContent.timerDoneNote
      : isRunning
        ? brewCalculatorContent.timerRunningNote
        : brewCalculatorContent.timerReadyNote

  return (
    <section
      className="brew-calc-section section-shell"
      id="brew-calculator"
      aria-labelledby="brew-calc-heading"
    >
      <div className="section-heading brew-calc-heading">
        <div>
          <p className="eyebrow">{brewCalculatorContent.eyebrow}</p>
          <h2 id="brew-calc-heading">{brewCalculatorContent.heading}</h2>
        </div>
        <p className="heading-note">{brewCalculatorContent.intro}</p>
      </div>

      {/* Pemilih Tab Gaya Seduhan */}
      <div
        className="brew-style-tabs"
        role="tablist"
        aria-label="Pilih gaya seduhan matcha"
      >
        {brewCalculatorContent.styles.map((style) => {
          const active = style.id === styleId
          return (
            <button
              key={style.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`brew-tab-btn ${active ? "is-active" : ""}`}
              onClick={() => selectStyle(style.id)}
            >
              <strong>{style.name}</strong>
              <small>{style.subtitle}</small>
            </button>
          )
        })}
      </div>

      <div className="brew-calc-grid">
        {/* Panel Kalkulator Rasio */}
        <div className="brew-ratio-card">
          <div className="brew-servings-bar">
            <span>{brewCalculatorContent.servingsLabel}</span>
            <div className="servings-stepper" role="group" aria-label="Pengatur jumlah porsi">
              {[1, 2, 3, 4].map((num) => (
                <button
                  key={num}
                  type="button"
                  className={`serving-pill ${servings === num ? "is-active" : ""}`}
                  aria-pressed={servings === num}
                  onClick={() => setServings(num)}
                >
                  {num} {brewCalculatorContent.cupsUnit}
                </button>
              ))}
            </div>
          </div>

          <div className="brew-metrics-grid">
            <div className="brew-metric-box">
              <span>Bubuk Matcha</span>
              <strong>{currentStyle.matchaGramsPerCup * servings} gram</strong>
              <small>
                {servings === 1
                  ? `± ${currentStyle.chashakuPerCup}`
                  : `${servings} × (${currentStyle.chashakuPerCup})`}
              </small>
            </div>

            <div className="brew-metric-box">
              <span>Air Hangat</span>
              <strong>{currentStyle.waterMlPerCup * servings} ml</strong>
              <small>Suhu ideal {currentStyle.tempRange}</small>
            </div>

            {currentStyle.milkMlPerCup ? (
              <div className="brew-metric-box">
                <span>Susu & Es Batu</span>
                <strong>{currentStyle.milkMlPerCup * servings} ml susu</strong>
                <small>
                  + ±{(currentStyle.iceGramsPerCup ?? 90) * servings} g es batu
                </small>
              </div>
            ) : (
              <div className="brew-metric-box">
                <span>Rekomendasi Bubuk</span>
                <strong>{currentStyle.RecommendedGrade}</strong>
                <small>Saring dengan ayakan halus</small>
              </div>
            )}
          </div>

          <p className="brew-temp-warning">{brewCalculatorContent.tempWarning}</p>

          <div className="brew-tip-box">
            <strong>Panduan gerakan:</strong> {currentStyle.motionGuide}
            <p className="brew-extra-tip">{currentStyle.tip}</p>
          </div>
        </div>

        {/* Panel Timer Kocok 30 Detik */}
        <div className="brew-timer-card">
          <div className="brew-timer-top">
            <span>{brewCalculatorContent.timerHeading}</span>
            <strong>{currentStyle.name}</strong>
          </div>

          <div className="brew-timer-dial" aria-live="polite">
            <svg viewBox="0 0 160 160" className="timer-ring-svg" aria-hidden="true">
              <circle
                cx="80"
                cy="80"
                r="68"
                fill="none"
                stroke="rgba(232, 227, 203, 0.2)"
                strokeWidth="7"
              />
              <circle
                cx="80"
                cy="80"
                r="68"
                fill="none"
                stroke="#a9cf6e"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 68}
                strokeDashoffset={
                  2 * Math.PI * 68 * (1 - progressPct / 100)
                }
                transform="rotate(-90 80 80)"
                style={{ transition: "stroke-dashoffset 350ms linear" }}
              />
            </svg>
            <div className="timer-readout">
              <strong>00:{String(secondsLeft).padStart(2, "0")}</strong>
              <span>
                {isRunning ? (
                  <>Mengocok<br />W / M</>
                ) : secondsLeft === 0 ? (
                  <>Siap<br />disajikan</>
                ) : "Detik"}
              </span>
            </div>
          </div>

          <p className="brew-timer-note">{timerStatusNote}</p>

          <div className="brew-timer-actions">
            <button
              type="button"
              className="timer-btn-start"
              onClick={handleToggleTimer}
            >
              {isRunning
                ? brewCalculatorContent.pauseTimerLabel
                : secondsLeft === 0
                  ? brewCalculatorContent.startTimerLabel
                  : brewCalculatorContent.startTimerLabel}
            </button>
            <button
              type="button"
              className="timer-btn-reset"
              onClick={handleResetTimer}
            >
              {brewCalculatorContent.resetTimerLabel}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
