import type { japanMapData } from "./japanMap"

export type Page = "home" | "history" | "origins" | "grades" | "serve"

export interface NavItem {
  id: Page
  label: string
}

export interface NavigationContent {
  ariaLabel: string
  brandAriaLabel: string
  brandLogo: string
  brandLogoAlt: string
  brandMark: string
  brandName: string
  brandHref: string
  items: NavItem[]
  innerCta: {
    label: string
    href: string
  }
  innerHeaderBackArrow: string
  returnHomeLabel: string
}

export interface HeroContent {
  titleMain: string
  titlePrefix: string
  titleEmphasis: string
  tagline: string
  description: string
  ctaLabel: string
  ctaHref: string
  caption: string
}

export interface QuickChapterCard {
  href: string
  chapter: string
  title: string
  cta: string
}

export interface AboutContent {
  indexNumber: string
  indexLabel: string
  eyebrow: string
  headingMain: string
  headingEmphasis: string
  lead: string
  body: string
  quickCards: QuickChapterCard[]
}

export interface KeyFigure {
  meta: string
  name: string
  bio: string
  sourceLabel?: string
}

export interface HistoryPageContent {
  eyebrow: string
  heading: string
  lead: string
  keyFigure: KeyFigure
}

export interface HistoryMoment {
  id: string
  year: string
  place: string
  title: string
  summary: string
  text: string
  artwork?: {
    src: string
    stamp?: { src: string; credit: string; source: string }
    title: string
    caption: string
    alt: string
    credit: string
    source?: string
    license?: { label: string; url: string; changes: string }
  }
}

export interface RegionFlavorScore {
  umami: number
  sweet: number
  creamy: number
  bitter: number
}

export interface Region {
  id: keyof typeof japanMapData.pins
  name: string
  prefecture: string
  prefectureCode: string
  tagline: string
  coordinates: [number, number] // [lon, lat]
  number: string
  image: string
  position?: string
  intro: string
  leaf: string
  powder: string
  milling: string
  cultivar: string
  taste: string
  harvest: string
  terrain: string
  legacy: string
  flavorScore: RegionFlavorScore
  photographer?: string
  photographerUrl?: string
}

export interface LeafStageItem {
  image: string
  altTemplate?: string
  alt?: string
  stepLabel: string
  title?: string
  useDynamicCultivar?: boolean
  large?: boolean
}

export interface OriginMapIntroContent {
  coordinate: string
  eyebrow: string
  heading: string
  description: string
  selectedLabel: string
  selectedPrefecturePrefix: string
  cultivarLabel: string
  seaLeft: string
  seaRight: string
  canvasAriaLabel: string
  svgAriaLabel: string
}

export interface OriginsPageContent {
  eyebrow: string
  heading: string
  headingNote: string
  mapIntro: OriginMapIntroContent
  mapInstruction: string
  cardCountrySuffix: string
  cardActionLabel: string
  cardAltPrefix: string
  cardAltSuffix: string
  prefecturePrefix: string
  terroirMeta: string
  terroirHeading: string
  legacyMeta: string
  legacyHeading: string
  storyImageAltPrefix: string
  factLabels: {
    cultivar: string
    taste: string
    harvest: string
  }
  detailSections: {
    leaf: { index: string; heading: string }
    powder: { index: string; heading: string }
    milling: { index: string; heading: string }
  }
  leafJourney: {
    eyebrow: string
    headingPrefix: string
    description: string
    stages: LeafStageItem[]
  }
}

export interface MatchaGrade {
  id: string
  number: string
  name: string
  japanese: string
  image: string
  secondaryImage?: string
  alt: string
  description: string
  characteristics: string
  use: string
}

export interface GradesPageContent {
  eyebrow: string
  heading: string
  headingNote: string
  characteristicsLabel: string
  bestForLabel: string
  didYouKnowTitle: string
  didYouKnowText: string
  process: {
    image: string
    imageAlt: string
    eyebrow: string
    heading: string
    description: string
    statValue: string
    statLabel: string
  }
}

export interface ServeStep {
  number: string
  title: string
  description: string
}

export interface ServePageContent {
  eyebrow: string
  heading: string
  intro: string
  video: {
    videoSrc: string
    title: string
    sourceMeta: string
    captionTitle: string
    creditNote: string
  }
  steps: ServeStep[]
  tasting: {
    heading: string
    description: string
    videoSrc: string
  }
}

export interface FooterContent {
  brandHref: string
  brandMark: string
  brandName: string
  tagline: string
}

export interface NextSectionAction {
  eyebrow: string
  label: string
  href: string
}

export interface RegionComparisonRow {
  id: string
  region: string
  prefecture: string
  nickname: string
  highlight: string
}

export interface GradeComparisonRow {
  aspect: string
  ceremonial: string
  premium: string
  culinary: string
}

export type BrewStyleId = "usucha" | "koicha" | "iced-latte"

export interface BrewStyleSpec {
  id: BrewStyleId
  name: string
  subtitle: string
  matchaGramsPerCup: number
  chashakuPerCup: string
  waterMlPerCup: number
  milkMlPerCup?: number
  iceGramsPerCup?: number
  tempRange: string
  whiskSeconds: number
  motionGuide: string
  RecommendedGrade: string
  tip: string
}

export interface BrewCalculatorContent {
  eyebrow: string
  heading: string
  intro: string
  servingsLabel: string
  cupsUnit: string
  tempWarning: string
  timerHeading: string
  timerReadyNote: string
  timerRunningNote: string
  timerDoneNote: string
  startTimerLabel: string
  pauseTimerLabel: string
  resetTimerLabel: string
  styles: BrewStyleSpec[]
}

export const validPages: Page[] = [
  "home",
  "history",
  "origins",
  "grades",
  "serve",
]

export const defaultRegionId = "uji"

export const pageNames: Record<Exclude<Page, "home">, string> = {
  history: "Jejak Sejarah Matcha",
  origins: "Daerah Penghasil",
  grades: "Jenis Matcha",
  serve: "Cara Menyajikan",
}

export const navigationContent: NavigationContent = {
  ariaLabel: "Navigasi utama",
  brandAriaLabel: "Matcha no Tabi, beranda",
  brandLogo: "/aset/foto/logo-matcha-no-tabi.jpeg",
  brandLogoAlt: "Logo Matcha no Tabi",
  brandMark: "間",
  brandName: "MATCHA no TABI",
  brandHref: "#/home",
  items: [
    { id: "home", label: "Beranda" },
    { id: "history", label: "Sejarah" },
    { id: "origins", label: "Daerah" },
    { id: "grades", label: "Jenis" },
    { id: "serve", label: "Sajikan" },
  ],
  innerCta: {
    label: "Beranda",
    href: "#/home",
  },
  innerHeaderBackArrow: "←",
  returnHomeLabel: "Kembali ke Beranda",
}

export const heroContent: HeroContent = {
  titleMain: "MATCHA",
  titlePrefix: "no ",
  titleEmphasis: "TABI",
  tagline: "Menelusuri Jepang, Satu Chawan Matcha Setiap Waktu",
  description:
    "Mengenal sejarah panjang, lima daerah penghasil terbaik di Jepang, hingga cara menyeduh matcha sendiri dengan nikmat.",
  ctaLabel: "Mulai Menjelajah",
  ctaHref: "#/origins",
  caption: "Uji, Kyoto · 34.889° LU",
}

export const aboutContent: AboutContent = {
  indexNumber: "01",
  indexLabel: "Profil",
  eyebrow: "Setiap chawan menyimpan cerita.",
  headingMain: "About Matcha ",
  headingEmphasis: "no Tabi",
  lead: "MATCHA no TABI adalah website interaktif yang mengajakmu mengenal sejarah, asal-usul, dan budaya di balik matcha. Di sini, kamu bisa melihat matcha bukan sekadar minuman hijau biasa, melainkan bagian dari tradisi Jepang yang sudah bertahan berabad-abad.",
  body: "Mulai dari perjalanan sejarahnya dari masa ke masa, mengenal lima daerah penghasil matcha terbaik di Jepang beserta karakter rasanya, hingga belajar cara menyeduh matcha sendiri di rumah agar rasanya pas di lidah.",
  quickCards: [
    {
      href: "#/history",
      chapter: "Bab I · Sejarah",
      title: "Dari Dinasti Tang ke Chanoyu",
      cta: "Telusuri garis waktu →",
    },
    {
      href: "#/origins",
      chapter: "Bab II · Peta Daerah",
      title: "Jalur Teh 5 Daerah Jepang",
      cta: "Buka peta interaktif →",
    },
    {
      href: "#/grades",
      chapter: "Bab III · Jenis Matcha",
      title: "Tiga Tingkatan Kualitas Bubuk",
      cta: "Kenali perbedaan grade →",
    },
    {
      href: "#/serve",
      chapter: "Bab IV · Sajikan",
      title: "Video, Rasio Seduh & Racik Saji",
      cta: "Mulai menyeduh & meracik →",
    },
  ],
}

export const historyPageContent: HistoryPageContent = {
  eyebrow: "Jejak Sejarah",
  heading: "Perjalanan Seribu Tahun Matcha",
  lead: "Matcha menyimpan perjalanan lintas abad yang panjang. Berawal dari tradisi teh padat di Tiongkok, tumbuh dalam ketenangan biara Zen dan kebun berkabut Uji di Jepang, hingga hadir sebagai bagian gaya hidup sehari-hari di seluruh dunia.",
  keyFigure: {
    meta: "Tokoh Kunci · 1141–1215 M",
    name: "Myōan Eisai (明菴栄西)",
    bio: "Myōan Eisai adalah biksu Buddha Zen asal Jepang yang berperan besar dalam sejarah awal matcha. Pada tahun 1191, sepulang mendalami ajaran Zen di Tiongkok, Eisai membawa benih teh berkualitas beserta cara menyajikan teh bubuk kocok yang kelak melahirkan budaya teh Jepang.",
  },
}

export const regions: Region[] = [
  {
    id: "uji",
    name: "Uji",
    prefecture: "Kyoto",
    prefectureCode: "kyoto",
    tagline: "Jantung Tradisi Matcha",
    coordinates: [135.804, 34.889],
    number: "01",
    image: "/aset/foto/daun-teh-daerah-uji.jpeg",
    intro:
      "Terletak di Prefektur Kyoto, Uji adalah kawasan penghasil teh paling bersejarah di Jepang. Daerah ini dikenal luas berkat warisan budaya upacara minum teh serta keterampilan pengolahan daun teh yang diwariskan lintas generasi.",
    terrain:
      "Lembah sungai dengan iklim lembap dan kabut alami yang menjaga kelembutan daun teh, didukung tanah berdrainase baik di kawasan perbukitan.",
    legacy:
      "Sejarah teh Uji bermula sekitar abad ke-13 setelah biksu Myōan Eisai membawa tradisi teh dari Tiongkok ke Jepang pada tahun 1191. Teh Uji kemudian digemari kalangan bangsawan, samurai, hingga para master upacara minum teh. Pada abad ke-16, lahirnya teknik peneduhan tanaman teh membuat reputasi Uji makin kokoh sebagai pusat matcha terbaik di Jepang.",
    leaf: "Kultivar unggulan di kawasan ini meliputi Asahi (umami kaya & kompleks), Samidori (rasa seimbang & aroma lembut), Ujihikari (umami kuat), Gokou (cita rasa pekat), dan Okumidori (hijau cerah dengan rasa halus).",
    powder:
      "Umami mendalam, manis alami, tekstur halus dengan aftertaste panjang. Paling pas dinikmati sebagai seduhan murni (usucha maupun koicha) atau matcha latte premium.",
    milling:
      "Menggunakan metode peneduhan tradisional bernama Honzu, atap alami dari alang-alang dan jerami untuk menyaring sinar matahari sebelum panen. Daun dikukus, dikeringkan tanpa digulung menjadi tencha, lalu digiling perlahan dengan batu granit tradisional (ishi-usu).",
    cultivar: "Asahi · Samidori · Ujihikari",
    taste: "Umami Kompleks · Lembut",
    harvest: "Jantung Tradisi Matcha",
    flavorScore: { umami: 5, sweet: 4, creamy: 4, bitter: 2 },
  },
  {
    id: "nishio",
    name: "Nishio",
    prefecture: "Aichi",
    prefectureCode: "aichi",
    tagline: "Seni Kerajinan Teh",
    coordinates: [137.062, 34.863],
    number: "02",
    image: "/aset/foto/daun-teh-daerah-nishio.jpeg",
    intro:
      "Berada di Prefektur Aichi, Nishio adalah kawasan yang secara khusus memfokuskan produksinya pada tencha (bahan baku utama matcha). Daerah ini memadukan keahlian tradisional turun-temurun dengan presisi teknologi modern.",
    terrain:
      "Dataran subur di sekitar aliran Sungai Yahagi dengan tanah endapan aluvial dan iklim sejuk-hangat yang mendukung pembentukan asam amino L-theanine (sumber rasa umami).",
    legacy:
      "Tradisi teh di Nishio berawal pada tahun 1271 saat biksu Shōichi Kokushi menanam benih teh di sekitar Kuil Jissōji. Budidaya teh mulai meluas sekitar tahun 1872, dan sejak akhir era Taisho (1912–1926), Nishio memantapkan diri sebagai sentra spesialis penghasil tencha dan matcha di Jepang.",
    leaf: "Kultivar unggulan yang dibudidayakan antara lain Samidori (umami lembut), Yabukita (aroma segar dengan sedikit sepat), Okumidori (hijau cerah & halus), dan Gokou (aroma kaya).",
    powder:
      "Umami lembut yang tahan lama, rasa seimbang, dan aroma elegan. Fleksibel untuk dinikmati sebagai seduhan murni maupun racikan matcha latte.",
    milling:
      "Menerapkan teknik peneduhan Tanashiki (struktur pelindung di atas kebun). Daun dikeringkan dengan metode bergaya Mikawa sebelum digiling perlahan menggunakan batu granit khas Okazaki, sebuah standar kerajinan yang diakui dalam perlindungan indikasi geografis Jepang.",
    cultivar: "Samidori · Yabukita · Okumidori",
    taste: "Umami Seimbang · Elegan",
    harvest: "Seni Kerajinan Teh",
    flavorScore: { umami: 4, sweet: 4, creamy: 4, bitter: 2 },
  },
  {
    id: "yame",
    name: "Yame",
    prefecture: "Fukuoka",
    prefectureCode: "fukuoka",
    tagline: "Inti Sari Rasa Umami",
    coordinates: [130.558, 33.211],
    number: "03",
    image: "/aset/foto/daun-teh-daerah-yame.jpeg",
    intro:
      "Terletak di Prefektur Fukuoka, Pulau Kyushu, Yame terkenal sebagai penghasil teh kelas atas, terutama gyokuro. Keahlian tinggi dalam menaungi tanaman teh menjadikan matcha asal Yame punya karakter manis alami yang khas.",
    terrain:
      "Perkebunan bertingkat di pegunungan berkabut dengan perbedaan suhu siang dan malam yang kontras serta aliran air sungai yang jernih.",
    legacy:
      "Berawal pada tahun 1423 ketika biksu Zen Eirin Shuzui membawa benih teh dari Tiongkok dan mengajarkan budidayanya di sekitar Kuil Reiganji, Kurogi. Pada tahun 1904, teknik pengolahan teh teduh premium mulai dikembangkan secara serius di Desa Hoshino dan terus diwariskan hingga kini.",
    leaf: "Mengandalkan kultivar pilihan seperti Saemidori (manis alami & hijau cerah), Okumidori (lembut & sangat rendah pahit), dan Yabukita (umami seimbang).",
    powder:
      "Manis alami yang menonjol, umami pekat, tekstur silky, dan hampir tanpa rasa pahit. Sangat nikmat diseduh murni (usucha) atau dijadikan latte dengan sedikit pemanis saja.",
    milling:
      "Mewarisi tradisi peneduhan ketat menggunakan jerami alami maupun kain pelindung khusus sebelum panen. Daun dikukus, dikeringkan menjadi tencha, lalu digiling halus untuk menjaga kemurnian rasanya.",
    cultivar: "Saemidori · Okumidori · Yabukita",
    taste: "Manis Alami · Silky",
    harvest: "Inti Sari Rasa Umami",
    flavorScore: { umami: 5, sweet: 5, creamy: 5, bitter: 1 },
  },
  {
    id: "shizuoka",
    name: "Shizuoka",
    prefecture: "Shizuoka",
    prefectureCode: "shizuoka",
    tagline: "Negeri Teh Jepang",
    coordinates: [138.383, 34.976],
    number: "04",
    image:
      "https://images.unsplash.com/photo-1563288486-a36b0718077c?auto=format&fit=crop&w=1400&q=85",
    intro:
      "Shizuoka adalah salah satu kawasan teh terbesar di Jepang dengan lanskap yang membentang dari kaki Gunung Fuji hingga dataran tinggi. Meski tersohor lewat sencha, Shizuoka juga aktif memproduksi matcha dengan karakter segar.",
    terrain:
      "Iklim relatif hangat dengan curah hujan ideal, serta variasi lanskap mulai dari dataran tinggi Makinohara hingga pegunungan Kawane yang bertanah subur pengaruh vulkanik.",
    legacy:
      "Bermula pada periode Kamakura (1185–1333) saat Shōichi Kokushi menanam benih teh di kawasan Ashikubo. Pada akhir abad ke-19, perkebunan meluas pesat di Dataran Tinggi Makinohara dan didukung pembukaan Pelabuhan Shimizu (1899). Di sini pula kultivar legendaris Yabukita dikembangkan pada tahun 1908.",
    leaf: "Didominasi kultivar Yabukita (aroma teh hijau klasik), serta didukung Tsuyuhikari (hijau cerah & lembut), Saemidori (manis halus), dan Okumidori (seimbang).",
    powder:
      "Segar (crisp), beraroma daun teh muda yang cerah dengan sedikit sentuhan sepat yang menyegarkan. Cocok untuk iced matcha, latte, hingga bahan olahan kue dan dessert.",
    milling:
      "Memadukan keahlian agronomi dengan teknologi pengolahan modern, mulai dari teknik peneduhan jaring langsung hingga fasilitas penggilingan batu dan mesin presisi tinggi.",
    cultivar: "Yabukita · Tsuyuhikari · Saemidori",
    taste: "Segar · Vegetal Cerah",
    harvest: "Negeri Teh Jepang",
    flavorScore: { umami: 3, sweet: 3, creamy: 2, bitter: 3 },
    photographer: "Hitoshi Suzuki",
    photographerUrl: "https://unsplash.com/@hitoshi_suzuki",
  },
  {
    id: "kirishima",
    name: "Kirishima",
    prefecture: "Kagoshima",
    prefectureCode: "kagoshima",
    tagline: "Lahir dari Tanah Vulkanik",
    coordinates: [130.763, 31.839],
    number: "05",
    image:
      "https://images.unsplash.com/photo-1679149797659-794c517b1194?auto=format&fit=crop&w=1400&q=85",
    position: "center 60%",
    intro:
      "Berada di ujung selatan Pulau Kyushu, Kirishima dikelilingi pegunungan vulkanik aktif yang menciptakan tanah kaya mineral. Perkebunan di sini dikenal inovatif dan banyak menerapkan pertanian berkelanjutan.",
    terrain:
      "Tanah berpasir vulkanik (shirasu) dengan drainase alami yang sangat baik, sumber mata air pegunungan, iklim hangat, dan kabut pagi.",
    legacy:
      "Catatan awal budidaya teh di sekitar wilayah ini sudah ada sejak tahun 1319–1320 di dekat Kuil Hannya-ji. Memasuki era modern sejak tahun 1940-an, perkebunan di Kirishima tumbuh pesat sebagai pelopor inovasi budidaya dan pengolahan matcha di Jepang selatan.",
    leaf: "Kaya variasi kultivar seperti Saemidori (manis & hijau cerah), Okumidori (halus), Yabukita (seimbang), Asanoka (aroma wangi khas), dan Tsuyuhikari (lembut menyegarkan).",
    powder:
      "Warna hijau sangat cerah, rasa segar dengan manis alami, umami lembut, dan clean finish. Pas untuk diminum murni maupun dikreasikan menjadi iced matcha latte, coconut matcha, hingga strawberry matcha.",
    milling:
      "Menggunakan peneduhan jaring khusus sebelum panen untuk meningkatkan klorofil. Selain penggilingan batu tradisional, produsen di Kirishima juga mengembangkan teknik penggilingan modern untuk menghasilkan tekstur dan karakter rasa yang pas bagi tren minuman masa kini.",
    cultivar: "Saemidori · Asanoka · Okumidori",
    taste: "Segar · Manis Alami",
    harvest: "Lahir dari Tanah Vulkanik",
    flavorScore: { umami: 4, sweet: 4, creamy: 3, bitter: 2 },
    photographer: "Matthew Yong",
    photographerUrl: "https://unsplash.com/@mattyong03",
  },
]

export const surabayaShops = [
  { name: "Kara Kara Matcha", href: "https://share.google/9e712GqrlRN3d9Z7g" },
  { name: "Zencha House", href: "https://share.google/vqr8MyjVKA9KhN0vo" },
  { name: "Amakute", href: "https://share.google/XGQQHoBqYFF4VvmJs" },
  { name: "Kamogawa Matcha", href: "https://share.google/vMoeEpKk8Ault2t6l" },
]

export const historyMoments: HistoryMoment[] = [
  {
    id: "tang",
    artwork: {
      src: "/aset/sejarah/01-tang-dancha.webp",
      title: "Penggiling teh Dinasti Tang",
      caption: "Roda bergerigi pada penggiling dari Kuil Famen, Tiongkok, digunakan untuk menghaluskan teh.",
      alt: "Penggiling teh dengan roda bergerigi dari koleksi Kuil Famen.",
      credit: "G41rn8 · Wikimedia Commons",
      source: "https://commons.wikimedia.org/wiki/File:Famen_Si_May_2007_071.jpg",
      license: {
        label: "CC BY-SA 4.0",
        url: "https://creativecommons.org/licenses/by-sa/4.0/",
        changes: "Versi prangko diberi bingkai dan penyesuaian warna.",
      },
    },
    year: "618–907 M",
    place: "Tiongkok · Dinasti Tang",
    title: "Awal Mula Teh Padat",
    summary: "Teh dicetak seperti bata agar mudah dibawa dalam perjalanan dagang.",
    text: "Sejarah teh bubuk berakar di Tiongkok pada masa Dinasti Tang. Daun teh dikukus lalu dipadatkan menjadi bata agar mudah disimpan dan dibawa berdagang. Sebelum diminum, teh dipanggang, digiling halus, dan direbus bersama air. Cara ini menjadi cikal bakal tradisi menikmati daun teh secara utuh.",
  },
  {
    id: "heian",
    artwork: {
      src: "/aset/sejarah/02-heian-kentoshi.webp",
      title: "Kapal utusan Kentōshi",
      caption: "Replika di Nara memperlihatkan bentuk kapal yang membawa utusan Jepang ke Tiongkok.",
      alt: "Replika kapal Kentōshi berwarna merah dengan tiang layar di Nara.",
      credit: "Saigen Jiro · Wikimedia Commons · CC0",
      source: "https://commons.wikimedia.org/wiki/File:Kentoshi_Ship_in_Nara_Palace_Site_Historical_Park.jpg",
    },
    year: "Awal Abad ke-9",
    place: "Jepang · Era Heian",
    title: "Benih Teh Pertama Tiba di Jepang",
    summary: "Di Jepang, teh mula-mula dinikmati di lingkungan istana dan biara.",
    text: "Biksu Saichō dan Kūkai pulang dari perjalanan belajar di Tiongkok dengan membawa biji teh. Pada tahun 815, biksu Eichū tercatat menyajikan teh hangat untuk Kaisar Saga. Di masa itu, teh masih menjadi sajian langka khusus kalangan istana dan biara.",
  },
  {
    id: "song",
    artwork: {
      src: "/aset/sejarah/03-song-diancha.webp",
      title: "Cawan teh Jian",
      caption: "Tiongkok, abad ke-12–13. Glasir besi membentuk guratan halus pada cawan.",
      alt: "Cawan Jian dengan guratan pada permukaan glasir gelap.",
      credit: "The Met · Public Domain",
      source: "https://www.metmuseum.org/art/collection/search/52601",
    },
    year: "960–1279 M",
    place: "Tiongkok · Dinasti Song",
    title: "Lahirnya Metode Teh Kocok",
    summary: "Teh bubuk dikocok bersama air panas hingga berbusa di dalam chawan.",
    text: "Pada masa Dinasti Song, cara menyeduh teh bubuk berkembang pesat: daun teh kering digiling halus, lalu dikocok bersama air panas di dalam chawan menggunakan pengocok bambu hingga berbusa lembut. Teknik ini menjadi leluhur langsung gerakan chasen masa kini.",
  },
  {
    id: "eisai",
    artwork: {
      src: "/aset/sejarah/04-kamakura-eisai.webp",
      title: "Potret Myōan Eisai",
      caption: "Kennin-ji, Jepang. Eisai duduk bersila di kursi kepala biara.",
      alt: "Lukisan Myōan Eisai duduk bersila sambil memegang tongkat.",
      credit: "Wikimedia Commons · Public Domain",
      source: "https://commons.wikimedia.org/wiki/File:Myoan-Eisai-Kennin-ji-Portrait.png",
    },
    year: "1191 M",
    place: "Kyoto & Kamakura · Jepang",
    title: "Myōan Eisai Membawa Tradisi Matcha",
    summary: "Eisai pulang ke Jepang membawa benih teh dan cara menyeduh teh bubuk.",
    text: "Biksu Zen Myōan Eisai kembali dari Tiongkok membawa benih teh pilihan dan metode penyajian teh bubuk. Lewat catatannya Kissa Yōjōki (1211), ia memperkenalkan teh sebagai minuman yang menjaga kesehatan tubuh dan menenangkan fokus pikiran.",
  },
  {
    id: "uji-samurai",
    artwork: {
      src: "/aset/sejarah/05-uji-tea-fields.webp",
      title: "Jembatan dan dedalu di Sungai Uji",
      caption: "Lukisan layar lipat Willows and Bridge dari awal abad ke-17 menghadirkan lanskap Uji, Kyoto.",
      alt: "Lukisan layar lipat Jepang dengan jembatan, sungai, dan pohon dedalu.",
      credit: "The Met · Public Domain",
      source: "https://www.metmuseum.org/art/collection/search/53241",
    },
    year: "Abad ke-13–14",
    place: "Toganoo & Uji · Kyoto",
    title: "Tumbuhnya Kebun Teh di Uji",
    summary: "Dari Toganoo, kebun teh menyebar ke perbukitan Uji.",
    text: "Benih teh mulai ditanam di Toganoo oleh biksu Myōe lalu menyebar ke perbukitan berkabut di Uji. Sejak itu, tradisi minum matcha berkembang luas di kalangan biara, bangsawan, hingga para samurai.",
  },
  {
    id: "chanoyu",
    artwork: {
      src: "/aset/sejarah/06-chanoyu-rikyu.webp",
      title: "Cawan Raku hitam",
      caption: "Chawan dari Jepang ini dibuat pada awal abad ke-17. Glasir hitam menyelimuti dinding cawan hingga mendekati kakinya.",
      alt: "Chawan Raku hitam dengan bibir sedikit bergelombang.",
      credit: "The Met · Public Domain",
      source: "https://www.metmuseum.org/art/collection/search/62898",
    },
    year: "Abad ke-16",
    place: "Sakai & Kyoto · Jepang",
    title: "Seni Chanoyu dan Teknik Peneduhan",
    summary: "Chanoyu berkembang di ruang teh, sementara petani Uji mulai menaungi daun sebelum panen.",
    text: "Master teh Sen no Rikyū menyempurnakan upacara minum teh (chanoyu) dengan semangat kesederhanaan dan ketenangan. Di masa yang sama, petani Uji menemukan teknik menaungi kebun teh sebelum panen yang melahirkan rasa umami khas matcha Jepang.",
  },
  {
    id: "modern-export",
    artwork: {
      src: "/aset/sejarah/07-ishiusu-global.webp",
      title: "Pengolahan teh di Ashikubo",
      caption: "Jepang, 1907. Dua pandangan stereograf memperlihatkan pekerja menggulung daun teh dengan tangan.",
      alt: "Sepasang foto stereograf pekerja di pabrik teh Ashikubo.",
      credit: "H.C. White Co. · Library of Congress",
      source: "https://www.loc.gov/item/2020634482/",
    },
    year: "Abad ke-19–20",
    place: "Jepang ke Dunia",
    title: "Dari Tradisi Menuju Dunia",
    summary: "Jalur perdagangan baru membawa teh hijau Jepang ke mancanegara.",
    text: "Pembukaan jalur perdagangan pada era Meiji serta hadirnya inovasi pengolahan teh membuat teh hijau Jepang dikenal hingga mancanegara, sembari tetap menjaga akar budaya tradisionalnya.",
  },
  {
    id: "global-lifestyle",
    artwork: {
      src: "/aset/foto/foto-matcha-modern.jpeg",
      stamp: {
        src: "/aset/sejarah/08-modern-matcha.webp",
        credit: "Foto prangko: Brücke-Osteuropa · CC0",
        source: "https://commons.wikimedia.org/wiki/File:Matcha_tea.JPG",
      },
      title: "Matcha dengan marshmallow panggang",
      caption: "Sereal berbentuk bintang dan tusukan marshmallow melengkapi sajian matcha ini.",
      alt: "Segelas matcha dengan sereal berbentuk bintang dan tiga marshmallow panggang.",
      credit: "Dokumentasi pribadi",
    },
    year: "Abad ke-21",
    place: "Gaya Hidup Sehari-hari",
    title: "Matcha di Keseharian Modern",
    summary: "Matcha hadir dalam seduhan usucha, segelas latte, hingga es krim.",
    text: "Kini matcha dinikmati di seluruh penjuru dunia. Selain diseduh murni dengan air hangat sebagai usucha, karakter rasanya hadir akrab lewat matcha latte, minuman buah dingin, es krim, hingga aneka kue dan pastry.",
  },
]

export const matchaGrades: MatchaGrade[] = [
  {
    id: "ceremonial",
    number: "01",
    name: "Ceremonial Grade",
    japanese: "Kualitas Tertinggi · Seduhan Murni",
    image: "/aset/foto/bubuk-matcha-ceremonial.jpeg",
    secondaryImage: "/aset/foto/foto-kedua-matcha-ceremonial.jpeg",
    alt: "Bubuk matcha ceremonial berwarna hijau giok cerah dengan tekstur sangat halus",
    description:
      "Dibuat dari pucuk daun teh termuda pada panen pertama (ichibancha) yang dinaungi penuh sebelum dipetik, menghasilkan warna hijau giok yang cerah dan rasa paling halus.",
    characteristics:
      "Warna hijau cerah (emerald green), tekstur sehalus bedak, aroma segar lembut, rasa umami menonjol dengan manis alami dan nyaris tanpa pahit.",
    use: "Diseduh murni hanya dengan air hangat (usucha atau koicha) tanpa gula maupun susu agar rasa aslinya terasa utuh.",
  },
  {
    id: "premium",
    number: "02",
    name: "Premium Grade",
    japanese: "Kualitas Seimbang · Harian & Latte",
    image: "/aset/foto/bubuk-matcha-grade-premium.jpeg",
    alt: "Bubuk matcha premium berwarna hijau segar sedang dengan tekstur halus",
    description:
      "Menawarkan titik temu yang pas antara kelembutan rasa dan karakter teh yang cukup kuat agar tidak tenggelam saat dipadukan dengan bahan lain.",
    characteristics:
      "Warna hijau segar sedang, tekstur halus, aroma teh hijau khas yang cukup kuat, perpaduan rasa umami, sedikit manis, dan pahit ringan yang seimbang.",
    use: "Matcha latte, iced matcha, atau minuman racikan harian lainnya.",
  },
  {
    id: "culinary",
    number: "03",
    name: "Culinary Grade",
    japanese: "Karakter Kuat · Kreasi Makanan & Minuman",
    image: "/aset/foto/bubuk-matcha-grade-culinary.jpeg",
    secondaryImage: "/aset/foto/foto-kedua-matcha-culinary.jpeg",
    alt: "Bubuk matcha culinary berwarna hijau sedang hingga olive green untuk olahan makanan dan minuman",
    description:
      "Diolah dari daun teh panen lanjutan dengan karakter rasa yang lebih tegas dan pekat, memang dirancang agar rasa tehnya tetap menonjol saat diolah bersama bahan lain.",
    characteristics:
      "Warna hijau sedang hingga hijau zaitun (olive green), tekstur sedikit lebih padat, aroma earthy yang kuat, dengan rasa pahit dan sepat yang lebih terasa.",
    use: "Campuran adonan kue (cake, cookies, brownies), es krim, pastry, dan kreasi dessert.",
  },
]

export const originsPageContent: OriginsPageContent = {
  eyebrow: "Lima Daerah, Lima Karakter",
  heading: "Jelajahi daerah asal",
  headingNote:
    "Pilih wilayah prefektur di peta atau kartu daerah di bawah untuk mengenal sejarah, kondisi alam, kultivar, hingga proses penggilingannya.",
  mapIntro: {
    coordinate: "31°–36° LU · Kepulauan Jepang",
    eyebrow: "Peta Asal Interaktif",
    heading: "Lima daerah. Satu perjalanan rasa.",
    description:
      "Telusuri jalur teh Jepang dari lereng vulkanik Kirishima di Kyushu hingga kaki Gunung Fuji di Shizuoka. Klik wilayah prefektur yang menyala atau penanda pada peta untuk mengenal iklim, kultivar, proses penggilingan, serta karakter rasa di setiap daerah.",
    selectedLabel: "Sedang dijelajahi",
    selectedPrefecturePrefix: "Prefektur ",
    cultivarLabel: "Kultivar",
    seaLeft: "LAUT JEPANG",
    seaRight: "SAMUDRA PASIFIK",
    canvasAriaLabel: "Peta interaktif lima daerah penghasil matcha di Jepang",
    svgAriaLabel:
      "Peta kepulauan Jepang dengan lima prefektur penghasil matcha",
  },
  mapInstruction:
    "Klik prefektur pada peta Jepang atau pilih kartu daerah di bawah",
  cardCountrySuffix: ", Jepang",
  cardActionLabel: "Buka cerita",
  cardAltPrefix: "Perkebunan teh hijau ",
  cardAltSuffix: ", Jepang",
  prefecturePrefix: "Prefektur ",
  terroirMeta: "Kondisi alam",
  terroirHeading: "Alam & Terroir",
  legacyMeta: "Jejak waktu",
  legacyHeading: "Sejarah Daerah",
  storyImageAltPrefix: "Perkebunan teh di kawasan ",
  factLabels: {
    cultivar: "Kultivar Unggulan",
    taste: "Karakter Rasa",
    harvest: "Julukan Daerah",
  },
  detailSections: {
    leaf: { index: "I", heading: "Kultivar Daun" },
    powder: { index: "II", heading: "Rasa & Penyajian" },
    milling: { index: "III", heading: "Proses Pengolahan" },
  },
  leafJourney: {
    eyebrow: "Dari Kebun hingga Chawan",
    headingPrefix: "Perjalanan ",
    description:
      "Matcha bukan daun teh biasa yang sekadar dihaluskan. Pucuk teh dinaungi terlebih dahulu sebelum panen, dikukus singkat, dikeringkan tanpa digulung menjadi tencha, lalu digiling perlahan hingga sehalus bedak.",
    stages: [
      {
        image: "/aset/foto/daun-teh-daerah-uji.jpeg",
        altTemplate: "Kebun teh yang dinaungi untuk kultivar ",
        stepLabel: "01 · Kebun Teduh",
        useDynamicCultivar: true,
        large: true,
      },
      {
        image: "/aset/foto/alat-penggiling-uji.jpeg",
        alt: "Alat penggiling batu granit tradisional ishi-usu untuk menggiling tencha",
        stepLabel: "02 · Penggilingan Batu",
        title: "Digiling perlahan dengan ishi-usu",
      },
      {
        image: "/aset/foto/foto-kedua-matcha-ceremonial.jpeg",
        altTemplate: "Seduhan matcha halus dari daerah ",
        stepLabel: "03 · Seduhan Matcha",
        title: "Tekstur lembut kaya umami",
      },
    ],
  },
}

export const gradesPageContent: GradesPageContent = {
  eyebrow: "Tiga Tingkatan Kualitas Bubuk",
  heading: "Mengenal Tiga Tingkatan Bubuk Matcha",
  headingNote:
    "Tidak semua bubuk matcha diciptakan untuk tujuan yang sama. Perbedaan waktu panen, bagian daun yang dipakai, hingga proses pengolahannya menghasilkan tiga karakter utama, mulai dari yang paling lembut untuk dinikmati murni hingga yang punya rasa tebal untuk campuran minuman dan kue.",
  characteristicsLabel: "Ciri khas",
  bestForLabel: "Paling cocok untuk",
  didYouKnowTitle: "Tahukah Kamu?",
  didYouKnowText:
    "Warna hijau cerah memang sering menjadi tanda kesegaran dan tingginya klorofil pada matcha, tetapi bukan satu-satunya penentu kualitas. Varietas daun, waktu panen, hingga cara penyimpanan (wajib kedap udara dan jauh dari cahaya/panas) sangat memengaruhi rasanya. Selain itu, istilah Ceremonial, Premium, dan Culinary sebenarnya merupakan pengelompokan global untuk memudahkan pembeli. Di Jepang sendiri, tidak ada standar baku tunggal untuk ketiga label tersebut.",
  process: {
    image: "/aset/foto/alat-penggiling-uji.jpeg",
    imageAlt: "Penggilingan daun tencha menggunakan batu granit tradisional ishi-usu",
    eyebrow: "Dari Tencha Menjadi Matcha",
    heading: "Digiling perlahan. Dinikmati sepenuhnya.",
    description:
      "Batu giling granit (ishi-usu) diputar perlahan agar gesekan panas tidak merusak aroma segar, warna hijau cerah, serta kandungan L-theanine pada daun teh. Satu jam kesabaran hanya menghasilkan sekitar satu genggam bubuk matcha halus.",
    statValue: "30–40 gram",
    statLabel: "matcha per batu giling, per jam",
  },
}

export const servePageContent: ServePageContent = {
  eyebrow: "Panduan Menyeduh Matcha",
  heading: "Satu chawan. Empat gerakan.",
  intro:
    "Gunakan air hangat bersuhu 70–80°C dan hindari air mendidih 100°C agar rasa manis serta umami alami daun teh tidak tertutup rasa pahit. Untuk secangkir usucha klasik, siapkan sekitar 2 gram matcha dan 70 ml air hangat.",
  video: {
    videoSrc: "/aset/vidio/cara-buat-matcha.mp4",
    title: "Video tutorial cara menyeduh matcha",
    sourceMeta: "Video Panduan · MATCHA no TABI",
    captionTitle: "Cara Menyeduh Matcha dengan Chasen",
    creditNote: "Dokumentasi tutorial penyajian tradisional matcha Jepang",
  },
  steps: [
    {
      number: "01",
      title: "Saring",
      description:
        "Ayak sekitar 2 gram (1½ sendok bambu chashaku) bubuk matcha ke dalam chawan hangat agar tidak menggumpal saat diseduh.",
    },
    {
      number: "02",
      title: "Tuang",
      description:
        "Tuangkan 70 ml air hangat bersuhu 70–80°C secara perlahan. Air yang terlalu mendidih akan membuat seduhan terasa getir.",
    },
    {
      number: "03",
      title: "Kocok",
      description:
        "Kocok cepat menggunakan pengocok bambu (chasen) membentuk pola huruf W atau M selama 20–30 detik dengan gerakan pergelangan tangan hingga muncul busa halus.",
    },
    {
      number: "04",
      title: "Nikmati",
      description:
        "Angkat chasen perlahan dari tengah chawan setelah satu putaran lembut untuk merapikan busa, lalu nikmati selagi hangat.",
    },
  ],
  tasting: {
    heading: "Cara Menikmati Matcha",
    description:
      "Setelah busa terbentuk, letakkan chasen dan angkat chawan dengan kedua tangan. Hirup aromanya, lalu teguk perlahan. Perhatikan bagaimana rasa umami dan sedikit pahitnya terasa setelah tegukan pertama.",
    videoSrc: "/aset/vidio/TUTORIAL%20MINUM%20MATCHA%20.mp4",
  },
}

export const footerContent: FooterContent = {
  brandHref: "#/home",
  brandMark: "間",
  brandName: "MATCHA no TABI",
  tagline: "Mengenal sejarah, daerah asal, dan cerita di setiap chawan matcha.",
}


export const pageNextNavigation: Record<Page, NextSectionAction> = {
  home: {
    eyebrow: "Langkah berikutnya",
    label: "Lanjut: Telusuri Jejak Sejarah Matcha",
    href: "#/history",
  },
  history: {
    eyebrow: "Setelah mengenal sejarahnya",
    label: "Lanjut: Jelajahi 5 Daerah Matcha Jepang",
    href: "#/origins",
  },
  origins: {
    eyebrow: "Kenali hasil gilingannya",
    label: "Lanjut: Pelajari 3 Tingkatan Bubuk Matcha",
    href: "#/grades",
  },
  grades: {
    eyebrow: "Siap menyeduh sendiri?",
    label: "Lanjut: Panduan Sajikan & Racik Matcha",
    href: "#/serve",
  },
  serve: {
    eyebrow: "Selesai menjelajah",
    label: "Kembali ke Beranda MATCHA no TABI",
    href: "#/home",
  },
}

export const regionComparisonTable = {
  eyebrow: "Perbandingan Ringkas",
  heading: "Sekilas Karakter 5 Daerah",
  columns: {
    region: "Daerah",
    prefecture: "Prefektur",
    nickname: "Julukan",
    highlight: "Karakter Utama",
  },
  rows: [
    {
      id: "uji",
      region: "Uji",
      prefecture: "Kyoto",
      nickname: "Jantung Tradisi Matcha",
      highlight:
        "Umami kompleks, warisan budaya upacara teh, peneduhan tradisional.",
    },
    {
      id: "nishio",
      region: "Nishio",
      prefecture: "Aichi",
      nickname: "Seni Kerajinan Teh",
      highlight:
        "Umami seimbang, spesialisasi tencha, penggilingan batu granit.",
    },
    {
      id: "yame",
      region: "Yame",
      prefecture: "Fukuoka",
      nickname: "Inti Sari Rasa Umami",
      highlight:
        "Manis alami, lembut minim pahit, warisan teknik peneduhan gyokuro.",
    },
    {
      id: "shizuoka",
      region: "Shizuoka",
      prefecture: "Shizuoka",
      nickname: "Negeri Teh Jepang",
      highlight:
        "Segar (vegetal), keragaman lanskap pegunungan, dan inovasi teknologi.",
    },
    {
      id: "kirishima",
      region: "Kirishima",
      prefecture: "Kagoshima",
      nickname: "Lahir dari Tanah Vulkanik",
      highlight:
        "Tanah vulkanik subur, warna hijau cerah, kaya variasi kultivar.",
    },
  ] as RegionComparisonRow[],
}

export const regionDetailTabsContent = {
  flavorCardTitle: "Indikator Profil Rasa",
  flavorScaleNote: "Skala karakter 1–5",
  metrics: [
    { key: "umami" as const, label: "Umami" },
    { key: "sweet" as const, label: "Manis" },
    { key: "bitter" as const, label: "Pahit / Sepat" },
    { key: "creamy" as const, label: "Body / Creamy" },
  ],
  tabs: [
    { id: "history" as const, label: "Sejarah" },
    { id: "terroir" as const, label: "Terroir & Kultivar" },
    { id: "process" as const, label: "Pengolahan" },
  ],
  labels: {
    historyTitle: "Sejarah & Warisan Daerah",
    terroirTitle: "Kondisi Alam (Terroir)",
    cultivarTitle: "Kultivar Unggulan",
    millingTitle: "Proses Pengolahan",
    servingTitle: "Catatan Rasa & Penyajian",
  },
}

export const gradeComparisonTable = {
  eyebrow: "Perbandingan Cepat",
  heading: "Perbedaan Ketiga Grade Sekilas",
  headers: ["Aspek", "Ceremonial Grade", "Premium Grade", "Culinary Grade"],
  rows: [
    {
      aspect: "Warna",
      ceremonial: "Hijau giok cerah",
      premium: "Hijau segar sedang",
      culinary: "Hijau zaitun (olive)",
    },
    {
      aspect: "Tekstur",
      ceremonial: "Sangat halus seperti bedak",
      premium: "Halus",
      culinary: "Sedikit lebih padat",
    },
    {
      aspect: "Aroma",
      ceremonial: "Segar & lembut",
      premium: "Khas teh hijau",
      culinary: "Kuat & earthy",
    },
    {
      aspect: "Umami & Manis",
      ceremonial: "Sangat menonjol",
      premium: "Seimbang",
      culinary: "Rendah",
    },
    {
      aspect: "Rasa Pahit",
      ceremonial: "Sangat rendah",
      premium: "Ringan–sedang",
      culinary: "Cenderung kuat",
    },
    {
      aspect: "Rekomendasi",
      ceremonial: "Seduhan air murni",
      premium: "Latte & minuman dingin",
      culinary: "Kue, pastry, & dessert",
    },
  ] as GradeComparisonRow[],
}

export const brewCalculatorContent: BrewCalculatorContent = {
  eyebrow: "Takaran & Waktu Kocok Presisi",
  heading: "Kalkulator Rasio Seduh & Timer Chasen",
  intro:
    "Pilih gaya seduhan dan jumlah porsi untuk melihat takaran bubuk matcha serta cairan yang pas, lalu nyalakan timer 30 detik sebagai pemandu mengocok.",
  servingsLabel: "Jumlah sajian",
  cupsUnit: "porsi",
  tempWarning:
    "Penting: Jangan gunakan air mendidih 100°C karena panas berlebih melarutkan katekin secara instan dan membuat matcha terasa pahit menyengat.",
  timerHeading: "Timer Kocok Chasen",
  timerReadyNote:
    "Siapkan chawan dan chasen. Tekan tombol untuk mulai menghitung mundur 30 detik.",
  timerRunningNote:
    "Gerakkan pergelangan tangan cepat membentuk pola huruf W atau M agar terbentuk busa mikro yang halus!",
  timerDoneNote:
    "Selesai! Angkat chasen perlahan dari tengah permukaan busa. Matcha siap dinikmati.",
  startTimerLabel: "Mulai Timer 30 Detik",
  pauseTimerLabel: "Jeda Timer",
  resetTimerLabel: "Ulang 30 Detik",
  styles: [
    {
      id: "usucha",
      name: "Usucha",
      subtitle: "Seduhan klasik berbusa lembut",
      matchaGramsPerCup: 2,
      chashakuPerCup: "1,5–2 sendok chashaku",
      waterMlPerCup: 70,
      tempRange: "75–80°C",
      whiskSeconds: 30,
      motionGuide:
        "Kocok cepat membentuk pola huruf W / M selama 25–30 detik hingga muncul lapisan busa halus merata.",
      RecommendedGrade: "Ceremonial Grade",
      tip: "Hangatkan chawan dan rendam ujung chasen di air hangat beberapa detik sebelum menyeduh agar bilah bambu lentur.",
    },
    {
      id: "koicha",
      name: "Koicha",
      subtitle: "Matcha kental khidmat kaya umami",
      matchaGramsPerCup: 4,
      chashakuPerCup: "3–4 sendok chashaku",
      waterMlPerCup: 40,
      tempRange: "70–75°C",
      whiskSeconds: 30,
      motionGuide:
        "Aduk perlahan memutar dan meremas lembut (bukan dikocok berbusa) selama ±30 detik hingga bertekstur kental berkilau.",
      RecommendedGrade: "Ceremonial Grade (Panen Pertama)",
      tip: "Gunakan hanya Ceremonial Grade berkualitas tinggi; bubuk kelas biasa akan terasa terlalu pahit bila diseduh sekental koicha.",
    },
    {
      id: "iced-latte",
      name: "Iced Matcha Latte",
      subtitle: "Segar berlapis dengan susu dingin",
      matchaGramsPerCup: 3,
      chashakuPerCup: "2,5–3 sendok chashaku",
      waterMlPerCup: 40,
      milkMlPerCup: 150,
      iceGramsPerCup: 90,
      tempRange: "75–80°C (untuk melarutkan matcha)",
      whiskSeconds: 30,
      motionGuide:
        "Kocok pekatan matcha + 40 ml air hangat dengan pola W/M selama 30 detik, lalu tuang perlahan di atas gelas berisi es & susu.",
      RecommendedGrade: "Premium Grade",
      tip: "Larutkan bubuk matcha dengan sedikit air hangat terlebih dulu. Mengocok langsung di susu dingin membuat bubuk mudah menggumpal.",
    },
  ],
}
