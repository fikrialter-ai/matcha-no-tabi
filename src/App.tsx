import { useEffect, useState } from "react"
import {
  historyMoments,
  matchaGrades,
  pageNames,
  regions,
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
  const navItems: { id: Page; label: string }[] = [
    { id: "home", label: "Beranda" },
    { id: "history", label: "Sejarah" },
    { id: "origins", label: "Daerah" },
    { id: "grades", label: "Jenis" },
    { id: "serve", label: "Sajikan" },
  ]

  return (
    <nav
      className={`nav-shell ${overlay ? "" : "nav-shell-inner"}`}
      aria-label="Navigasi utama"
    >
      <a className="brand" href="#/home" aria-label="Matcha no Tabi, beranda">
        <span className="brand-mark">間</span>
        <span>MATCHA no TABI</span>
      </a>
      <div className="nav-links">
        {navItems.map((item) => (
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
      <a className="nav-cta" href={overlay ? "#/origins" : "#/home"}>
        <span>{overlay ? "Jelajahi" : "Beranda"}</span> <ArrowIcon />
      </a>
    </nav>
  )
}

function InnerPageHeader({ page }: { page: Exclude<Page, "home"> }) {
  return (
    <header className="inner-page-header">
      <SiteNav currentPage={page} />
      <div className="inner-page-title section-shell">
        <p>MATCHA no TABI · Jurnal Teh Jepang</p>
        <h1>{pageNames[page]}</h1>
        <a href="#/home">
          <span>←</span> Kembali ke Beranda
        </a>
      </div>
    </header>
  )
}

function getPageFromHash(): Page {
  const route = window.location.hash.replace(/^#\/?/, "")
  const validPages: Page[] = ["home", "history", "origins", "grades", "serve"]
  return validPages.includes(route as Page) ? (route as Page) : "home"
}

function App() {
  const [page, setPage] = useState<Page>(getPageFromHash)
  const [selectedId, setSelectedId] = useState("uji")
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
              <p className="eyebrow light">A Japanese Matcha Journal</p>
              <h1>
                MATCHA
                <span>
                  no <em>TABI</em>
                </span>
              </h1>
              <p className="hero-tagline">
                Menelusuri Jepang, Satu Mangkuk Matcha Setiap Waktu
              </p>
              <div className="hero-bottom">
                <p>
                  Menyelami sejarah seribu tahun, tanah berkabut, dan tangan
                  para petani yang membentuk karakter matcha terbaik Jepang.
                </p>
                <a className="hero-cta" href="#/origins">
                  Mulai Menjelajah <ArrowIcon />
                </a>
              </div>
            </div>
            <p className="hero-caption">Uji, Kyoto — 34.889° LU</p>
          </header>

          <section className="intro section-shell" id="story">
            <div className="section-index">
              <span>01</span>
              <span>Cerita kami</span>
            </div>
            <div className="intro-copy">
              <p className="eyebrow">Profil MATCHA no TABI</p>
              <h2>
                Setiap mangkuk menyimpan
                <em> sebuah tempat.</em>
              </h2>
              <div className="intro-body">
                <p className="lead">
                  MATCHA no TABI adalah jurnal interaktif tentang asal-usul
                  matcha—bukan sekadar bubuk hijau, melainkan pertemuan antara
                  iklim, tanah, kultivar, dan ketekunan waktu.
                </p>
                <p>
                  Kami mengajakmu melintasi jejak sejarah dari era biara Zen,
                  mengenal lima daerah teh paling berkarakter di Jepang, hingga
                  meracik sajian matchamu sendiri.
                </p>
              </div>

              <div className="home-quick-grid">
                <a className="home-quick-card" href="#/history">
                  <span>Bab I · Sejarah</span>
                  <strong>Dari Dinasti Tang ke Chanoyu</strong>
                  <small>Telusuri garis waktu →</small>
                </a>
                <a className="home-quick-card" href="#/origins">
                  <span>Bab II · Peta Daerah</span>
                  <strong>5 Terroir Matcha Jepang</strong>
                  <small>Buka peta interaktif →</small>
                </a>
                <a className="home-quick-card" href="#/serve">
                  <span>Bab III · Racik Saji</span>
                  <strong>Simulasi Campur Matcha</strong>
                  <small>Racik strawberry matcha →</small>
                </a>
              </div>
            </div>
          </section>
        </>
      )}

      {page === "history" && (
        <section className="history" id="history">
          <div className="history-visual">
            <img
              src="https://images.unsplash.com/photo-1765035058192-edd7ee3e0df0?auto=format&fit=crop&w=1500&q=85"
              alt="Upacara minum teh tradisional Jepang"
            />
            <p>Chanoyu — jalan teh Jepang</p>
          </div>
          <div className="history-content">
            <p className="eyebrow light">Jejak Sejarah</p>
            <h2>Perjalanan Seribu Tahun Matcha</h2>
            <p className="history-lead">
              Matcha menyimpan perjalanan lintas abad yang panjang. Berawal dari
              teknik teh padat di Tiongkok, berakar dalam keheningan biara Zen
              dan kebun berkabut Uji di Jepang, hingga hadir sebagai bagian gaya
              hidup masyarakat modern di seluruh dunia.
            </p>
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
                src="https://upload.wikimedia.org/wikipedia/commons/5/5c/Myoan-Eisai-Kennin-ji-Portrait.png"
                alt="Lukisan potret biksu Zen Myōan Eisai"
                loading="lazy"
              />
              <div>
                <span>Tokoh Kunci · 1141–1215 M</span>
                <h3>Myōan Eisai (明菴栄西)</h3>
                <p>
                  Myōan Eisai adalah biksu Buddha Zen asal Jepang yang berperan
                  besar dalam sejarah awal matcha. Pada tahun 1191, sepulang
                  mendalami ajaran Zen di Tiongkok, Eisai membawa benih teh
                  berkualitas beserta metode penyajian teh bubuk kocok yang
                  kelak berkembang menjadi tradisi teh Jepang.
                </p>
                <a
                  href="https://id.wikipedia.org/wiki/Eisai"
                  target="_blank"
                  rel="noreferrer"
                >
                  Sumber: Wikipedia — Myōan Eisai ↗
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
              <p className="eyebrow">Lima Terroir, Lima Karakter</p>
              <h2>Jelajahi daerah asal</h2>
            </div>
            <p className="heading-note">
              Pilih wilayah prefektur di peta atau kartu daerah di bawah untuk
              membaca kisah daun, bubuk, dan proses penggilingannya.
            </p>
          </div>

          <OriginMap
            regions={regions}
            selected={selected}
            onSelectRegion={selectRegion}
          />

          <div className="map-instruction">
            <span className="map-pulse" aria-hidden="true" />
            Klik prefektur pada peta Jepang atau pilih kartu daerah di bawah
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
                  alt={`Perkebunan teh hijau ${region.name}, Jepang`}
                  loading="lazy"
                  style={{ objectPosition: region.position }}
                />
                <span className="card-overlay" />
                <span className="card-number">{region.number}</span>
                <span className="card-title">
                  <strong>{region.name}</strong>
                  <small>{region.prefecture}, Jepang</small>
                </span>
                <span className="card-action">
                  Buka cerita <ArrowIcon />
                </span>
              </button>
            ))}
          </div>

          <div className="image-sources" aria-label="Sumber foto daerah">
            <span>Sumber foto daerah</span>
            <div>
              {regions.map((region) => (
                <a
                  href={region.photographerUrl}
                  target="_blank"
                  rel="noreferrer"
                  key={`source-${region.id}`}
                >
                  {region.name}: {region.photographer} / Unsplash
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
                  <p>Prefektur {selected.prefecture}</p>
                  <h3>{selected.name}</h3>
                </div>
              </div>
              <p className="story-intro">{selected.intro}</p>
            </div>

            <div className="region-essays">
              <div>
                <span>Alam pembentuk</span>
                <h4>Terroir</h4>
                <p>{selected.terrain}</p>
              </div>
              <div>
                <span>Jejak sejarah</span>
                <h4>Warisan</h4>
                <p>{selected.legacy}</p>
              </div>
            </div>

            <div className="story-image-wrap">
              <img
                src={selected.image}
                alt={`Hamparan kebun teh di ${selected.name}`}
                loading="lazy"
                style={{ objectPosition: selected.position }}
              />
              <div className="story-facts">
                <div>
                  <span>Kultivar</span>
                  <strong>{selected.cultivar}</strong>
                </div>
                <div>
                  <span>Karakter Rasa</span>
                  <strong>{selected.taste}</strong>
                </div>
                <div>
                  <span>Panen Pertama</span>
                  <strong>{selected.harvest}</strong>
                </div>
              </div>
            </div>

            <div className="story-details">
              <div>
                <span className="detail-index">I</span>
                <h4>Daunnya</h4>
                <p>{selected.leaf}</p>
              </div>
              <div>
                <span className="detail-index">II</span>
                <h4>Bubuknya</h4>
                <p>{selected.powder}</p>
              </div>
              <div>
                <span className="detail-index">III</span>
                <h4>Penggilingan</h4>
                <p>{selected.milling}</p>
              </div>
            </div>

            <div className="leaf-journey">
              <div className="leaf-journey-heading">
                <p className="eyebrow">Dari Daun hingga Bubuk</p>
                <h3>Perjalanan {selected.cultivar}</h3>
                <p>
                  Matcha bukan daun teh biasa yang dihaluskan. Ia bermula dari
                  pucuk kebun yang dinaungi, dikukus singkat, dikeringkan tanpa
                  digulung menjadi tencha, lalu digiling batu secara perlahan.
                </p>
              </div>
              <div className="leaf-stage leaf-stage-large">
                <img
                  src="https://images.unsplash.com/photo-1634302200795-ca6b96458476?auto=format&fit=crop&w=1200&q=85"
                  alt={`Pucuk daun teh kultivar ${selected.cultivar}`}
                  loading="lazy"
                />
                <span>01 · Pucuk Segar</span>
                <strong>{selected.cultivar}</strong>
              </div>
              <div className="leaf-stage">
                <img
                  src="https://images.unsplash.com/photo-1763617702099-d956f3fd8324?auto=format&fit=crop&w=1000&q=85"
                  alt="Daun tencha yang telah dikukus dan dikeringkan"
                  loading="lazy"
                />
                <span>02 · Tencha</span>
                <strong>Daun kering tanpa tulang</strong>
              </div>
              <div className="leaf-stage">
                <img
                  src={matchaGrades[0].image}
                  alt={`Hasil bubuk matcha dari ${selected.name}`}
                  loading="lazy"
                />
                <span>03 · Matcha</span>
                <strong>Bubuk gilingan batu halus</strong>
              </div>
            </div>
          </article>
        </section>
      )}

      {page === "grades" && (
        <>
          <section className="grades section-shell" id="grades">
            <div className="section-heading grades-heading">
              <div>
                <p className="eyebrow">Mengenal Kualitas & Kegunaan</p>
                <h2>Jenis bubuk matcha</h2>
              </div>
              <p className="heading-note">
                Istilah tingkatan berikut lazim digunakan di pasar teh modern,
                meski bukan standar hukum tunggal di Jepang. Kualitas sejati
                tetap ditentukan oleh kultivar, panen, warna, dan kehalusan
                gilingan.
              </p>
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
                      <span>Terbaik untuk</span>
                      <strong>{grade.use}</strong>
                    </div>
                    <a
                      className="photo-source"
                      href={grade.photographerUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Foto: {grade.photographer} / Unsplash
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="process" id="process">
            <div className="process-image">
              <img
                src="https://images.unsplash.com/photo-1757582893381-6d1b8674c1f7?auto=format&fit=crop&w=1600&q=85"
                alt="Bubuk matcha, chasen, dan mangkuk teh"
                loading="lazy"
              />
            </div>
            <div className="process-copy">
              <p className="eyebrow light">Dari Tencha Menjadi Matcha</p>
              <h2>Digiling perlahan. Dinikmati sepenuhnya.</h2>
              <p>
                Batu giling granit berputar pelan agar gesekan panas tidak
                merusak aroma segar, warna giok, dan L-theanine daun. Satu jam
                kesabaran hanya menghasilkan segenggam matcha—cukup untuk
                beberapa mangkuk bermakna.
              </p>
              <div className="process-stat">
                <strong>30–40g</strong>
                <span>matcha per batu giling, per jam</span>
              </div>
              <a
                className="process-source"
                href="https://unsplash.com/@amethron27"
                target="_blank"
                rel="noreferrer"
              >
                Sumber foto: Emma Theron / Unsplash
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
                <p className="eyebrow">Seduhan Klasik Usucha</p>
                <h2>Satu mangkuk. Empat gerakan.</h2>
              </div>
              <p>
                Gunakan air yang tidak mendidih agar umami alami daun tetap
                lembut. Untuk usucha klasik, takaran ideal adalah 2 gram matcha
                dengan 70 ml air bersuhu 75–80°C.
              </p>
            </div>

            <div className="serve-layout">
              <div className="serve-video">
                <iframe
                  src="https://www.youtube-nocookie.com/embed/13uVij4DsZk?rel=0"
                  title="Ippodo Tea Master Making Ceremonial Matcha"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
                <div className="video-caption">
                  <div>
                    <span>Sumber video · Ippodo Tea / YouTube</span>
                    <strong>Tea Master Making Ceremonial Matcha</strong>
                  </div>
                  <a
                    href="https://www.youtube.com/watch?v=13uVij4DsZk"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Tonton di YouTube <ArrowIcon />
                  </a>
                </div>
              </div>

              <div className="serve-steps">
                <article>
                  <span>01</span>
                  <div>
                    <h3>Saring</h3>
                    <p>
                      Ayak 2 gram (sekitar 1½ chashaku) matcha ke dalam mangkuk
                      chawan hangat agar bubuk bebas dari gumpalan.
                    </p>
                  </div>
                </article>
                <article>
                  <span>02</span>
                  <div>
                    <h3>Tuang</h3>
                    <p>
                      Tambahkan 70 ml air bersuhu 75–80°C. Air mendidih akan
                      menarik katekin berlebih dan memunculkan rasa getir.
                    </p>
                  </div>
                </article>
                <article>
                  <span>03</span>
                  <div>
                    <h3>Kocok</h3>
                    <p>
                      Gerakkan pengocok bambu chasen cepat membentuk huruf M
                      selama 15–20 detik menggunakan pergelangan tangan.
                    </p>
                  </div>
                </article>
                <article>
                  <span>04</span>
                  <div>
                    <h3>Nikmati</h3>
                    <p>
                      Akhiri dengan satu putaran lembut di permukaan untuk
                      merapikan busa mikro, lalu nikmati selagi hangat.
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </section>

          <MatchaMixer />
        </>
      )}

      <footer>
        <a className="brand footer-brand" href="#/home">
          <span className="brand-mark">間</span>
          <span>MATCHA no TABI</span>
        </a>
        <p>Menemukan sejarah, tanah asal, dan rasa di setiap butir matcha.</p>
        <a href="#/home" className="back-top">
          Kembali ke Atas <span>↑</span>
        </a>
      </footer>
    </main>
  )
}

export default App
