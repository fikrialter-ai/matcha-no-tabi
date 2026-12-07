import { useRef, useState } from "react"

const photos = [
  { src: "/aset/aset-req 3.jpeg", alt: "Tangan mengocok matcha dengan chasen bambu" },
  { src: "/aset/aset-req 1.jpeg", alt: "Permukaan matcha dalam chawan dilihat dari atas" },
  { src: "/aset/aset-req 2.jpeg", alt: "Chasen dan chawan keramik di meja kayu" },
  { src: "/aset/aset-req 6.jpeg", alt: "Detail bilah bambu di dalam seduhan matcha" },
]

export function RitualGallery() {
  const viewer = useRef<HTMLDialogElement>(null)
  const [current, setCurrent] = useState(0)

  function openPhoto(index: number) {
    setCurrent(index)
    viewer.current?.showModal()
  }

  function changePhoto(step: number) {
    setCurrent((index) => (index + step + photos.length) % photos.length)
  }

  return (
    <section className="ritual section-shell" aria-labelledby="ritual-heading">
      <header>
        <div>
          <p className="eyebrow">Ritual Matcha</p>
          <h2 id="ritual-heading">Seni dalam Setiap Seduhan.</h2>
        </div>
        <button type="button" onClick={() => openPhoto(0)}>
          Buka galeri <span aria-hidden="true">↗</span>
        </button>
      </header>
      <div className="ritual-photos">
        {photos.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            aria-label={`Perbesar foto: ${photo.alt}`}
            onClick={() => openPhoto(index)}
          >
            <img src={photo.src} alt={photo.alt} loading="lazy" />
          </button>
        ))}
      </div>
      <dialog
        ref={viewer}
        className="ritual-viewer"
        aria-label="Galeri Ritual Matcha"
        onClick={(event) => {
          if (event.target === event.currentTarget) viewer.current?.close()
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") changePhoto(-1)
          if (event.key === "ArrowRight") changePhoto(1)
        }}
      >
        <img src={photos[current].src} alt={photos[current].alt} loading="lazy" />
        <div>
          <button type="button" aria-label="Foto sebelumnya" onClick={() => changePhoto(-1)}>←</button>
          <span aria-live="polite">{current + 1} / {photos.length}</span>
          <button type="button" aria-label="Foto berikutnya" onClick={() => changePhoto(1)}>→</button>
          <button type="button" aria-label="Tutup galeri" onClick={() => viewer.current?.close()}>×</button>
        </div>
      </dialog>
    </section>
  )
}
