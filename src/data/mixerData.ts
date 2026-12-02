export type BaseId = "usucha" | "latte"
export type TempId = "hot" | "iced"
export type AddonId = "strawberry" | "mango" | "brownsugar" | "honey" | "foam"

export type DrinkBase = {
  id: BaseId
  name: string
  subtitle: string
  liquidName: string
  color: string
  recipeStep: string
  sweet: number
  umami: number
  fresh: number
}

export type DrinkAddon = {
  id: AddonId
  name: string
  englishName: string
  tag: string
  position: "bottom" | "top"
  color: string
  accentColor: string
  recipeLine: string
  note: string
  sweet: number
  umami: number
  fresh: number
}

export const drinkBases: DrinkBase[] = [
  {
    id: "usucha",
    name: "Usucha Murni",
    subtitle: "70 ml air hangat · ringan & jernih",
    liquidName: "Air murni 80°C",
    color: "#4a6b35",
    recipeStep: "70 ml air hangat (75–80°C), kocok dengan chasen",
    sweet: 18,
    umami: 88,
    fresh: 72,
  },
  {
    id: "latte",
    name: "Matcha Latte",
    subtitle: "150 ml susu segar / oat · lembut & creamy",
    liquidName: "Susu segar / oat",
    color: "#f4efe2",
    recipeStep: "150 ml susu segar atau oat milk",
    sweet: 42,
    umami: 68,
    fresh: 52,
  },
]

export const drinkAddons: DrinkAddon[] = [
  {
    id: "strawberry",
    name: "Stroberi Segar",
    englishName: "Strawberry",
    tag: "Puree buah di dasar",
    position: "bottom",
    color: "#c93b4b",
    accentColor: "#f28c98",
    recipeLine: "2 sdm puree stroberi segar di dasar gelas",
    note: "Asam-manis stroberi mengangkat aroma rumput segar matcha tanpa menutupi umaminya.",
    sweet: 28,
    umami: -6,
    fresh: 26,
  },
  {
    id: "mango",
    name: "Mangga Harum",
    englishName: "Mango",
    tag: "Lapisan tropis manis",
    position: "bottom",
    color: "#e29824",
    accentColor: "#f7c96b",
    recipeLine: "2 sdm puree mangga matang di dasar gelas",
    note: "Tekstur lembut mangga memberi kontras tropis yang cerah dengan akhir rasa teh hijau yang bersih.",
    sweet: 32,
    umami: -8,
    fresh: 24,
  },
  {
    id: "brownsugar",
    name: "Gula Aren",
    englishName: "Brown Sugar",
    tag: "Karamel panggang",
    position: "bottom",
    color: "#6b3814",
    accentColor: "#a86434",
    recipeLine: "15 ml sirup gula aren cair di dinding & dasar gelas",
    note: "Wangi karamel gula aren menyatu hangat dengan karakter kacang panggang pada matcha Nishio atau Latte Blend.",
    sweet: 35,
    umami: 4,
    fresh: -10,
  },
  {
    id: "honey",
    name: "Madu Hutan",
    englishName: "Honey",
    tag: "Manis floral lembut",
    position: "bottom",
    color: "#d48c1c",
    accentColor: "#f0be59",
    recipeLine: "1 sdt madu murni dilarutkan lembut",
    note: "Sentuhan floral madu memperhalus sepat alami daun teh tanpa mengubah warna zamrudnya.",
    sweet: 24,
    umami: 2,
    fresh: 8,
  },
  {
    id: "foam",
    name: "Vanilla Cold Foam",
    englishName: "Cloud Foam",
    tag: "Krim lembut di atas",
    position: "top",
    color: "#fbf8f0",
    accentColor: "#e6dec8",
    recipeLine: "35 ml krim kocok vanila lembut di permukaan",
    note: "Lapisan krim dingin di atas memberi tekstur selembut awan sebelum tegukan matcha pertama.",
    sweet: 20,
    umami: 0,
    fresh: -4,
  },
]

export type MixResult = {
  title: string
  subtitle: string
  recommendedGradeId: string
  recommendedGradeName: string
  tasteProfile: {
    sweet: number
    umami: number
    fresh: number
  }
  steps: string[]
  tastingNote: string
}

const clampStat = (n: number) => Math.max(12, Math.min(98, Math.round(n)))

export function buildMixResult(
  baseId: BaseId,
  temp: TempId,
  addonIds: AddonId[],
): MixResult {
  const base = drinkBases.find((b) => b.id === baseId) ?? drinkBases[1]
  const addons = addonIds
    .map((id) => drinkAddons.find((a) => a.id === id))
    .filter((a): a is DrinkAddon => Boolean(a))

  const tempPrefix = temp === "iced" ? "Iced" : "Hot"
  const addonNames = addons.map((a) => a.englishName).join(" & ")
  const coreName = baseId === "latte" ? "Matcha Latte" : "Pure Usucha"

  const title = addonNames
    ? `${tempPrefix} ${addonNames} ${coreName}`
    : `${tempPrefix} ${coreName}`

  const indoTemp = temp === "iced" ? "Dingin dengan es" : " Disajikan hangat"
  const indoAddons = addons.length
    ? ` · dipadukan dengan ${addons.map((a) => a.name.toLowerCase()).join(" & ")}`
    : " · tanpa tambahan pemanis"
  const subtitle = `${base.name} · ${indoTemp.trim()}${indoAddons}`

  const sweet = clampStat(
    base.sweet + addons.reduce((s, a) => s + a.sweet, 0),
  )
  const umami = clampStat(
    base.umami + addons.reduce((s, a) => s + a.umami, 0),
  )
  const fresh = clampStat(
    base.fresh +
      (temp === "iced" ? 16 : -6) +
      addons.reduce((s, a) => s + a.fresh, 0),
  )

  let recommendedGradeId = "ceremonial"
  let recommendedGradeName = "Ceremonial (Koicha · Usucha)"
  if (baseId === "latte" && addons.length > 0) {
    recommendedGradeId = "latte"
    recommendedGradeName = "Latte Blend"
  } else if (baseId === "latte" || addons.length > 0) {
    recommendedGradeId = "premium"
    recommendedGradeName = "Premium (Matcha Harian)"
  }

  const bottomAddons = addons.filter((a) => a.position === "bottom")
  const topAddons = addons.filter((a) => a.position === "top")

  const steps: string[] = []
  steps.push(
    "Ayak 2 gram (1½ chashaku) bubuk matcha, lalu kocok dengan 40 ml air 80°C hingga berbusa halus.",
  )
  for (const b of bottomAddons) {
    steps.push(`Masukkan ${b.recipeLine}.`)
  }
  if (temp === "iced") {
    steps.push("Isi gelas dengan es batu kristal hingga ¾ penuh untuk menjaga lapisan warna.")
  }
  if (baseId === "latte") {
    steps.push(
      temp === "iced"
        ? "Tuang 150 ml susu dingin perlahan di atas es, lalu tuang kocokan matcha di permukaan."
        : "Panaskan dan buihkan 150 ml susu (65°C), lalu tuang perlahan menyatu dengan kocokan matcha.",
    )
  } else {
    steps.push(
      temp === "iced"
        ? "Tambahkan 60 ml air dingin jernih di atas es, lalu tuang kocokan matcha segar."
        : "Tambahkan sisa air hangat 80°C hingga mencapai 70–80 ml di dalam chawan hangat.",
    )
  }
  for (const t of topAddons) {
    steps.push(`Akhiri dengan ${t.recipeLine}.`)
  }

  const tastingNote = addons.length
    ? addons.map((a) => a.note).join(" ")
    : baseId === "usucha"
      ? "Sajian paling jujur untuk membaca terroir daun teh: umami alami, aroma rumput musim semi, dan akhir rasa manis yang bersih."
      : "Susu membulatkan sepat tipis daun teh dan menonjolkan karakter creamy serta aroma kacang lembut dari matcha."

  return {
    title,
    subtitle,
    recommendedGradeId,
    recommendedGradeName,
    tasteProfile: { sweet, umami, fresh },
    steps,
    tastingNote,
  }
}
