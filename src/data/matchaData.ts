export type Page = "home" | "history" | "origins" | "grades" | "serve"

export type Region = {
  id: string
  name: string
  prefecture: string
  prefectureCode: string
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
  photographer: string
  photographerUrl: string
}

export type HistoryMoment = {
  id: string
  year: string
  place: string
  title: string
  text: string
}

export type MatchaGrade = {
  id: string
  number: string
  name: string
  japanese: string
  image: string
  alt: string
  description: string
  use: string
  photographer: string
  photographerUrl: string
}

export const pageNames: Record<Exclude<Page, "home">, string> = {
  history: "Jejak Sejarah Matcha",
  origins: "Daerah Penghasil",
  grades: "Jenis Matcha",
  serve: "Cara Menyajikan",
}

export const regions: Region[] = [
  {
    id: "uji",
    name: "Uji",
    prefecture: "Kyoto",
    prefectureCode: "kyoto",
    coordinates: [135.804, 34.889],
    number: "01",
    image:
      "https://images.unsplash.com/photo-1562558742-ec7adb76fe11?auto=format&fit=crop&w=1600&q=85",
    intro:
      "Uji adalah tempat tradisi tencha Jepang mencapai bentuknya yang paling halus. Kebun-kebunnya dinaungi sebelum panen untuk memperbanyak klorofil dan membangun rasa umami yang dalam.",
    leaf: "Daun tencha muda dipetik pada awal musim semi. Kultivar Samidori dan Asahi menghasilkan daun tipis, lembut, dengan warna hijau zamrud.",
    powder:
      "Bubuknya sangat halus dan cerah, dengan aroma rumput segar, nori, dan sedikit bunga. Teksturnya lembut dengan akhir rasa panjang.",
    milling:
      "Tencha kering digiling perlahan dengan batu granit hingga hanya menghasilkan sekitar 30–40 gram per jam agar suhu tetap rendah.",
    cultivar: "Samidori · Asahi",
    taste: "Umami · Floral",
    harvest: "Awal Mei",
    terrain:
      "Kabut Sungai Uji dan perbukitan Ogura menciptakan kelembapan lembut. Petani menutup kebun dengan tana selama 20–30 hari—dahulu memakai jerami dan alang-alang—agar daun membangun L-theanine alih-alih rasa sepat.",
    legacy:
      "Sejak abad ke-14, Uji memasok teh untuk shogun dan keluarga kekaisaran. Metode Uji-seihō kemudian menjadi fondasi pengolahan teh hijau Jepang—sebuah warisan yang masih terasa dalam setiap tegukan.",
    photographer: "Kevin Ma",
    photographerUrl: "https://unsplash.com/@eatallthetofu",
  },
  {
    id: "nishio",
    name: "Nishio",
    prefecture: "Aichi",
    prefectureCode: "aichi",
    coordinates: [137.062, 34.863],
    number: "02",
    image:
      "https://images.unsplash.com/photo-1702480252250-65df40d4c04c?auto=format&fit=crop&w=1400&q=85",
    intro:
      "Nishio tumbuh di tanah merah yang subur dan dikenal sebagai salah satu pusat produksi tencha khusus terbesar di Jepang. Karakternya bulat, ramah, dan sangat mudah dinikmati.",
    leaf: "Peneduhan selama kurang lebih tiga minggu menciptakan daun kaya L-theanine. Yabukita dan Saemidori memberi keseimbangan rasa manis dan vegetal.",
    powder:
      "Hijau pekat dengan tekstur lembut dan creamy. Profilnya halus, sedikit kacang panggang (nutty), dengan pahit yang tipis sehingga cocok untuk usucha maupun latte.",
    milling:
      "Daun dipisahkan dari tulang dan batang, lalu digiling dengan batu giling ishi-usu tradisional dalam putaran lambat untuk menjaga aroma alaminya.",
    cultivar: "Yabukita · Saemidori",
    taste: "Creamy · Nutty",
    harvest: "Pertengahan Mei",
    terrain:
      "Tanah merah Sungai Yahagi yang kaya mineral menyimpan air sekaligus memiliki drainase baik. Hamparan kebunnya memang didedikasikan khusus untuk tencha sejak awal.",
    legacy:
      "Produksi tencha komersial di Nishio berkembang pesat sejak akhir abad ke-19. Hari ini Nishio dikenal karena konsistensinya: matcha bertekstur bulat yang bersahabat bagi penikmat baru.",
    photographer: "Bret Lama",
    photographerUrl: "https://unsplash.com/@sepiatone",
  },
  {
    id: "shizuoka",
    name: "Shizuoka",
    prefecture: "Shizuoka",
    prefectureCode: "shizuoka",
    coordinates: [138.383, 34.976],
    number: "03",
    image:
      "https://images.unsplash.com/photo-1563288486-a36b0718077c?auto=format&fit=crop&w=1400&q=85",
    intro:
      "Di kaki Gunung Fuji, udara pegunungan dan kabut pagi memperlambat pertumbuhan daun. Shizuoka menghasilkan matcha yang segar, bersih, dan berstruktur tegas.",
    leaf: "Yabukita menjadi kultivar utama: daunnya kokoh dan aromatik. Perbedaan suhu siang dan malam membantu membentuk rasa yang jernih.",
    powder:
      "Warnanya hijau alami dengan aroma pucuk muda dan sedikit sentuhan sitrus. Rasa sepatnya bersih, diikuti manis ringan di akhir.",
    milling:
      "Tencha dikeringkan hati-hati, disortir berdasarkan warna dan ukuran, kemudian digiling dengan penggiling batu atau keramik bersuhu terkontrol.",
    cultivar: "Yabukita",
    taste: "Segar · Bersih",
    harvest: "Akhir April",
    terrain:
      "Kebun membentang dari pesisir Suruga hingga kaki Gunung Fuji. Sinar matahari, angin laut, dan perbedaan suhu pegunungan melahirkan daun aromatik dengan garis rasa yang tegas.",
    legacy:
      "Sebagai prefektur teh terbesar di Jepang, Shizuoka mempertemukan keterampilan petani kecil dengan teknologi sortasi modern. Matchanya terasa seperti lanskapnya: terang, lapang, dan presisi.",
    photographer: "Hitoshi Suzuki",
    photographerUrl: "https://unsplash.com/@hitoshi_suzuki",
  },
  {
    id: "yame",
    name: "Yame",
    prefecture: "Fukuoka",
    prefectureCode: "fukuoka",
    coordinates: [130.558, 33.211],
    number: "04",
    image:
      "https://images.unsplash.com/photo-1714383524963-0cf61ae78323?auto=format&fit=crop&w=1400&q=85",
    intro:
      "Kabut sungai dan perbukitan Yame melindungi pucuk teh dari cahaya berlebih. Hasilnya adalah matcha beraroma manis dengan umami yang kaya dan mewah.",
    leaf: "Saemidori dan Okumidori berkembang baik di iklim berkabut. Daunnya kaya klorofil, lembut, dan hampir tanpa rasa getir.",
    powder:
      "Bubuk berwarna giok cerah dengan aroma kacang polong manis dan krim. Tubuhnya penuh, manis, dan memiliki umami yang membulat.",
    milling:
      "Setelah dikukus, daun dikeringkan tanpa digulung menjadi tencha. Penggilingan batu yang sabar menjaga warna zamrud dan rasa manisnya.",
    cultivar: "Saemidori · Okumidori",
    taste: "Manis · Kaya Umami",
    harvest: "Awal Mei",
    terrain:
      "Kabut dari Sungai Yabe menyelimuti lembah pada pagi hari, menjadi peneduh alami yang memperlambat fotosintesis. Malam yang sejuk menjaga aroma dan rasa manis tetap terkunci di pucuk.",
    legacy:
      "Yame terkenal lewat gyokuro pemenang penghargaan, dan keterampilan peneduhan itulah yang membuat tenchanya istimewa. Produksinya dalam skala terpilih, intens, dan sangat berorientasi pada umami.",
    photographer: "WANG Tianfang",
    photographerUrl: "https://unsplash.com/@senchannnn",
  },
  {
    id: "kirishima",
    name: "Kirishima",
    prefecture: "Kagoshima",
    prefectureCode: "kagoshima",
    coordinates: [130.763, 31.839],
    number: "05",
    image:
      "https://images.unsplash.com/photo-1679149797659-794c517b1194?auto=format&fit=crop&w=1400&q=85",
    position: "center 60%",
    intro:
      "Lereng vulkanik Kirishima di selatan Kyushu membentuk matcha dengan energi yang khas. Banyak kebunnya dikelola secara organik, dikelilingi hutan dan kabut pegunungan.",
    leaf: "Kultivar Okumidori dan Kanayamidori tumbuh subur di tanah vulkanik kaya mineral. Daunnya aromatik dengan rasa vegetal yang hidup.",
    powder:
      "Hijau terang, beraroma herbal segar dan kacang muda. Rasanya hidup, sedikit berani, lalu berakhir dengan manis yang bersih.",
    milling:
      "Tencha disortir secara presisi lalu digiling dalam kelompok kecil. Suhu dan kelembapan dipantau ketat untuk mempertahankan karakter rasanya.",
    cultivar: "Okumidori · Kanayamidori",
    taste: "Herbal · Hidup",
    harvest: "Akhir April",
    terrain:
      "Abu vulkanik pegunungan Kirishima membentuk tanah hitam yang subur, sementara dataran tinggi menghadirkan kabut dan suhu malam rendah yang menekan hama secara alami.",
    legacy:
      "Kagoshima menjadi rumah bagi petani generasi baru yang berani menanam kultivar tunggal dan mengembangkan kebun organik. Hasilnya adalah matcha kontemporer dengan identitas terroir yang jelas.",
    photographer: "Matthew Yong",
    photographerUrl: "https://unsplash.com/@mattyong03",
  },
]

export const historyMoments: HistoryMoment[] = [
  {
    id: "tang",
    year: "618–907 M",
    place: "Tiongkok · Dinasti Tang",
    title: "Awal Mula Teh Padat",
    text: "Sejarah teh bubuk berakar di Tiongkok pada masa Dinasti Tang. Daun teh dikukus lalu dipadatkan menjadi bata agar mudah disimpan dan diperdagangkan. Sebelum diminum, teh dipanggang, digiling halus, dan direbus bersama air—cikal bakal tradisi mengonsumsi daun teh secara utuh.",
  },
  {
    id: "heian",
    year: "Awal Abad ke-9",
    place: "Jepang · Era Heian",
    title: "Benih Teh Pertama Tiba di Jepang",
    text: "Biksu Saichō dan Kūkai kembali dari ekspedisi belajar di Tiongkok dengan membawa biji teh. Pada tahun 815, biksu Eichū tercatat menyajikan teh untuk Kaisar Saga. Saat itu teh masih menjadi minuman langka di lingkungan istana dan biara.",
  },
  {
    id: "song",
    year: "960–1279 M",
    place: "Tiongkok · Dinasti Song",
    title: "Lahirnya Metode Teh Kocok",
    text: "Pada masa Dinasti Song, metode dian cha berkembang pesat: daun teh kering digiling menjadi bubuk halus, lalu dikocok bersama air panas di dalam mangkuk menggunakan pengocok bambu. Para penikmat teh bahkan berlomba menghasilkan busa paling lembut—leluhur langsung gerakan chasen masa kini.",
  },
  {
    id: "eisai",
    year: "1191 M",
    place: "Kyoto & Kamakura · Jepang",
    title: "Myōan Eisai Membawa Tradisi Matcha",
    text: "Biksu Zen Myōan Eisai pulang dari Tiongkok membawa benih teh berkualitas dan metode penyajian teh bubuk. Pada tahun 1211 ia menulis Kissa Yōjōki ('Catatan Meminum Teh untuk Memelihara Kehidupan'), memperkenalkan teh sebagai penunjang kesehatan dan kejernihan meditasi.",
  },
  {
    id: "uji-samurai",
    year: "Abad ke-13–14",
    place: "Toganoo & Uji · Kyoto",
    title: "Kebangkitan Kebun Uji",
    text: "Biksu Myōe menanam benih pemberian Eisai di Toganoo, sebelum budidaya teh menyebar ke perbukitan berkabut di Uji. Matcha tumbuh menjadi bagian penting dari kehidupan spiritual biara, jamuan kaum bangsawan, hingga disiplin para samurai.",
  },
  {
    id: "chanoyu",
    year: "Abad ke-16",
    place: "Sakai & Kyoto · Jepang",
    title: "Seni Chanoyu dan Teknik Peneduhan",
    text: "Master teh Sen no Rikyū menyempurnakan upacara minum teh (chanoyu) lewat filosofi wabi-cha: kesederhanaan, ketenangan, dan penghormatan pada setiap pertemuan. Di era yang sama, petani Uji mengembangkan teknik peneduhan kebun (ōishita) yang melahirkan rasa umami khas matcha Jepang.",
  },
  {
    id: "modern-export",
    year: "Abad ke-19–20",
    place: "Jepang ke Dunia",
    title: "Dari Tradisi Menuju Pengakuan Dunia",
    text: "Pembukaan perdagangan pada era Meiji serta inovasi mesin sortasi dan penggilingan bersuhu terkontrol memperluas jangkauan teh Jepang ke mancanegara. Matcha mulai dikenal lebih luas tanpa meninggalkan akar upacara tradisionalnya.",
  },
  {
    id: "global-lifestyle",
    year: "Abad ke-21",
    place: "Gaya Hidup Global",
    title: "Matcha dalam Keseharian Modern",
    text: "Matcha bertransformasi menjadi bagian gaya hidup global. Selain diseduh murni sebagai usucha, karakter rasanya kini hadir dalam matcha latte, sajian buah dingin, kue pastri, hingga kreasi kuliner kontemporer di seluruh dunia.",
  },
]

export const matchaGrades: MatchaGrade[] = [
  {
    id: "ceremonial",
    number: "01",
    name: "Ceremonial",
    japanese: "Koicha · Usucha",
    image:
      "https://images.unsplash.com/photo-1565117661210-fd54898de423?auto=format&fit=crop&w=1000&q=85",
    alt: "Bubuk matcha ceremonial berwarna hijau cerah di dalam mangkuk",
    description:
      "Dibuat dari pucuk daun panen pertama yang paling muda, dengan warna hijau giok cerah, tekstur sangat halus, umami tinggi, dan pahit minimal. Ideal diseduh murni hanya dengan air hangat.",
    use: "Upacara teh · diminum murni",
    photographer: "Alice Pasqual",
    photographerUrl: "https://unsplash.com/@stri_khedonia",
  },
  {
    id: "premium",
    number: "02",
    name: "Premium",
    japanese: "Matcha Harian",
    image:
      "https://images.unsplash.com/photo-1704079698754-5e621edb610b?auto=format&fit=crop&w=1000&q=85",
    alt: "Tekstur halus bubuk matcha premium berwarna hijau",
    description:
      "Kualitas tinggi untuk konsumsi harian. Rasanya seimbang antara umami, manis alami, dan sepat ringan—cukup lembut untuk diseduh murni, tetapi juga fleksibel untuk campuran susu.",
    use: "Usucha harian · latte lembut",
    photographer: "Kairi Kaljo",
    photographerUrl: "https://unsplash.com/@kairika",
  },
  {
    id: "latte",
    number: "03",
    name: "Latte Blend",
    japanese: "Racikan Kafe",
    image:
      "https://images.unsplash.com/photo-1708573106073-e27e43ec7fda?auto=format&fit=crop&w=1000&q=85",
    alt: "Sendok kayu berisi bubuk matcha untuk latte",
    description:
      "Paduan daun panen awal dan kedua dengan karakter rasa lebih tegas agar identitas matcha tetap menonjol saat bertemu susu, buah, atau pemanis. Kategori praktis yang populer di kedai modern.",
    use: "Matcha latte · kreasi es & buah",
    photographer: "Andrea Lacasse",
    photographerUrl: "https://unsplash.com/@andrealacasse",
  },
  {
    id: "culinary",
    number: "04",
    name: "Culinary",
    japanese: "Ryōri-yō",
    image:
      "https://images.unsplash.com/photo-1565802700474-1c8b57596859?auto=format&fit=crop&w=1000&q=85",
    alt: "Bubuk matcha culinary untuk campuran makanan",
    description:
      "Memiliki profil rasa paling berani dan sedikit pahit sehingga aroma teh hijau tetap terasa jelas setelah dipanggang atau dibekukan bersama tepung, krim, maupun gula.",
    use: "Kue · es krim · hidangan penutup",
    photographer: "Phuong Nguyen",
    photographerUrl: "https://unsplash.com/@np254",
  },
]
