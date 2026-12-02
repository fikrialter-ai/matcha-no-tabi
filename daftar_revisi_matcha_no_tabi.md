# Daftar Revisi & Pengembangan Utama — MATCHA no TABI

Dokumen ini adalah panduan tunggal (master spec) untuk memperbarui konten, alur navigasi (UX), media, serta komponen interaktif pada website **MATCHA no TABI**.

---

## 1. Aturan Dasar Copywriting & Konsistensi Bahasa

* \[ \] **Gaya Bahasa:** Gunakan gaya **editorial santai**—ramah, mengalir seperti bercerita, mudah dipahami pembaca awam, namun tetap menjaga nuansa tenang dan elegan khas budaya teh Jepang. Hindari kalimat kaku seperti buku teks maupun kata-kata yang terlalu puitis.
* \[ \] **Konsistensi Bahasa Indonesia:** Selaraskan seluruh judul bagian (*heading*) menggunakan Bahasa Indonesia yang rapi (ganti heading Inggris seperti *History & Heritage* atau *From Leaf to Powder* menjadi Bahasa Indonesia), sementara istilah teknis matcha tetap dipertahankan dalam bahasa aslinya (contoh: *tencha*, *usucha*, *koicha*, *honzu*, *ishi-usu*, *umami*) dengan penjelasan singkat.
* \[ \] **Bersihkan Konten Tidak Relevan:** Pastikan tidak ada penyebutan merek dagang/kebun tertentu maupun daftar tautan eksternal mentah di dalam tampilan antarmuka web.

---

## 2. Perbaikan Alur Navigasi (UX Flow)

* \[ \] **Sticky Navigation Bar:** Buat menu navigasi utama (*Profil, Sejarah, 5 Daerah, Jenis Matcha, Sajikan*) menempel di bagian atas layar (atau *floating bottom bar* yang ringkas di tampilan mobile) agar pengunjung bisa langsung berpindah bagian tanpa harus *scroll* kembali ke atas.
* \[ \] **Tombol Lanjut Antar-Bagian:** Tambahkan tombol transisi di bagian bawah setiap *section* utama (contoh: *"Lanjut: Jelajahi 5 Daerah Matcha →"*).
* \[ \] **Tombol Back-to-Top:** Tambahkan tombol panah kecil ke atas di pojok kanan bawah layar.

---

## 3. Halaman Home — Bagian Profil / About

* \[ \] **Judul Utama:**
  * **Ganti menjadi:** `About Matcha no Tabi`
  * **Sub-judul kecil di atas/bawahnya:** `Setiap mangkuk menyimpan cerita.`
* \[ \] **Teks Pengantar:**
  > **MATCHA no TABI** adalah website interaktif yang mengajakmu mengenal sejarah, asal-usul, dan budaya di balik matcha. Di sini, kamu bisa melihat matcha bukan sekadar minuman hijau biasa, melainkan bagian dari tradisi Jepang yang sudah bertahan berabad-abad.
  >
  > Mulai dari perjalanan sejarahnya dari masa ke masa, mengenal lima daerah penghasil matcha terbaik di Jepang beserta karakter rasanya, hingga belajar cara menyeduh matcha sendiri di rumah agar rasanya pas di lidah.

---

## 4. Bagian Peta Asal Interaktif — 5 Daerah Matcha

* \[ \] **Perbaikan Kalimat Pengantar Peta:**
  * Gunakan frasa **`jalur teh`** pada pengantar peta:
  > *"Telusuri jalur teh Jepang dari lereng vulkanik Kirishima di Kyushu hingga kaki Gunung Fuji di Shizuoka. Klik wilayah prefektur yang menyala atau penanda pada peta untuk mengenal iklim, kultivar, proses penggilingan, serta karakter rasa di setiap daerah."*
* \[ \] **Rekomendasi Layout UI (Mobile-Friendly):**
  * Agar halaman tidak terlalu panjang ke bawah saat daerah diklik, tampilkan **Ringkasan + Grafik Skor Rasa (skala 1–5: Umami, Manis, Creamy, Pahit/Sepat)** di bagian atas kartu detail, lalu pecah informasi mendalamnya ke dalam 3 **Tab** interaktif: **`Sejarah`**, **`Alam & Kultivar`**, dan **`Proses & Penyajian`**.
* \[ \] **Tabel Perbandingan Ringkas (Tampilkan sebelum/sesudah peta):**

| Daerah | Prefektur | Julukan | Karakter Utama |
| :--- | :--- | :--- | :--- |
| **Uji** | Kyoto | Jantung Tradisi Matcha | Umami kompleks, warisan budaya upacara teh, peneduhan tradisional. |
| **Nishio** | Aichi | Seni Kerajinan Teh | Umami seimbang, spesialisasi *tencha*, penggilingan batu granit. |
| **Yame** | Fukuoka | Inti Sari Rasa Umami | Manis alami, lembut minim pahit, warisan teknik peneduhan *gyokuro*. |
| **Shizuoka** | Shizuoka | Negeri Teh Jepang | Segar (*vegetal*), keragaman lanskap pegunungan, dan inovasi teknologi. |
| **Kirishima** | Kagoshima | Lahir dari Tanah Vulkanik | Tanah vulkanik subur, warna hijau cerah, kaya variasi kultivar. |

### Konten Detail 5 Daerah (Sudah Disesuaikan)

#### 01. Uji — Prefektur Kyoto (*Jantung Tradisi Matcha*)
* **Ringkasan:** Terletak di Prefektur Kyoto, Uji adalah kawasan penghasil teh paling bersejarah di Jepang. Daerah ini dikenal luas berkat warisan budaya upacara minum teh serta keterampilan pengolahan daun teh yang diwariskan lintas generasi.
* **Skor Profil Rasa:** Umami `5/5` | Manis `4/5` | Creamy `4/5` | Pahit/Sepat `2/5`
* **Tab 1 — Sejarah:** Sejarah teh Uji bermula sekitar abad ke-13 setelah biksu Myōan Eisai membawa tradisi teh dari Tiongkok ke Jepang pada tahun 1191. Teh Uji kemudian digemari kalangan bangsawan, samurai, hingga para master upacara minum teh. Pada abad ke-16, lahirnya teknik peneduhan tanaman teh membuat reputasi Uji makin kokoh sebagai pusat matcha terbaik di Jepang.
* **Tab 2 — Alam & Kultivar:**
  * **Kondisi Alam (*Terroir*):** Lembah sungai dengan iklim lembap dan kabut alami yang menjaga kelembutan daun teh, didukung tanah berdrainase baik di kawasan perbukitan.
  * **Kultivar Unggulan:** *Asahi* (umami kaya & kompleks), *Samidori* (rasa seimbang & aroma lembut), *Ujihikari* (umami kuat), *Gokou* (cita rasa pekat), dan *Okumidori* (hijau cerah dengan rasa halus).
* **Tab 3 — Proses & Penyajian:**
  * **Pengolahan:** Menggunakan metode peneduhan tradisional bernama *Honzu*—atap alami dari alang-alang dan jerami untuk menyaring sinar matahari sebelum panen. Daun dikukus, dikeringkan tanpa digulung menjadi *tencha*, lalu digiling perlahan dengan batu granit tradisional (*ishi-usu*).
  * **Catatan Rasa & Penyajian:** Umami mendalam, manis alami, tekstur halus dengan *aftertaste* panjang. Paling pas dinikmati sebagai seduhan murni (*usucha* maupun *koicha*) atau *matcha latte* premium.

#### 02. Nishio — Prefektur Aichi (*Seni Kerajinan Teh*)
* **Ringkasan:** Berada di Prefektur Aichi, Nishio adalah kawasan yang secara khusus memfokuskan produksinya pada *tencha* (bahan baku utama matcha). Daerah ini memadukan keahlian tradisional turun-temurun dengan presisi teknologi modern.
* **Skor Profil Rasa:** Umami `4/5` | Manis `4/5` | Creamy `4/5` | Pahit/Sepat `2/5`
* **Tab 1 — Sejarah:** Tradisi teh di Nishio berawal pada tahun 1271 saat biksu Shōichi Kokushi menanam benih teh di sekitar Kuil Jissōji. Budidaya teh mulai meluas sekitar tahun 1872, dan sejak akhir era Taisho (1912–1926), Nishio memantapkan diri sebagai sentra spesialis penghasil *tencha* dan matcha di Jepang.
* **Tab 2 — Alam & Kultivar:**
  * **Kondisi Alam (*Terroir*):** Dataran subur di sekitar aliran Sungai Yahagi dengan tanah endapan aluvial dan iklim sejuk-hangat yang mendukung pembentukan asam amino *L-theanine* (sumber rasa umami).
  * **Kultivar Unggulan:** *Samidori* (umami lembut), *Yabukita* (aroma segar dengan sedikit sepat), *Okumidori* (hijau cerah & halus), dan *Gokou* (aroma kaya).
* **Tab 3 — Proses & Penyajian:**
  * **Pengolahan:** Menerapkan teknik peneduhan *Tanashiki* (struktur pelindung di atas kebun). Daun dikeringkan dengan metode bergaya Mikawa sebelum digiling perlahan menggunakan batu granit khas Okazaki—sebuah standar kerajinan yang diakui dalam perlindungan indikasi geografis Jepang.
  * **Catatan Rasa & Penyajian:** Umami lembut yang tahan lama, rasa seimbang, dan aroma elegan. Fleksibel untuk dinikmati sebagai seduhan murni maupun racikan *matcha latte*.

#### 03. Yame — Prefektur Fukuoka (*Inti Sari Rasa Umami*)
* **Ringkasan:** Terletak di Prefektur Fukuoka, Pulau Kyushu, Yame terkenal sebagai penghasil teh kelas atas—terutama *gyokuro*. Keahlian tinggi dalam menaungi tanaman teh menjadikan matcha asal Yame punya karakter manis alami yang khas.
* **Skor Profil Rasa:** Umami `5/5` | Manis `5/5` | Creamy `5/5` | Pahit/Sepat `1/5`
* **Tab 1 — Sejarah:** Berawal pada tahun 1423 ketika biksu Zen Eirin Shuzui membawa benih teh dari Tiongkok dan mengajarkan budidayanya di sekitar Kuil Reiganji, Kurogi. Pada tahun 1904, teknik pengolahan teh teduh premium mulai dikembangkan secara serius di Desa Hoshino dan terus diwariskan hingga kini.
* **Tab 2 — Alam & Kultivar:**
  * **Kondisi Alam (*Terroir*):** Perkebunan bertingkat di pegunungan berkabut dengan perbedaan suhu siang dan malam yang kontras serta aliran air sungai yang jernih.
  * **Kultivar Unggulan:** *Saemidori* (manis alami & hijau cerah), *Okumidori* (lembut & sangat rendah pahit), dan *Yabukita* (umami seimbang).
* **Tab 3 — Proses & Penyajian:**
  * **Pengolahan:** Mewarisi tradisi peneduhan ketat menggunakan jerami alami maupun kain pelindung khusus sebelum panen. Daun dikukus, dikeringkan menjadi *tencha*, lalu digiling halus untuk menjaga kemurnian rasanya.
  * **Catatan Rasa & Penyajian:** Manis alami yang menonjol, umami pekat, tekstur *silky*, dan hampir tanpa rasa pahit. Sangat nikmat diseduh murni (*usucha*) atau dijadikan *latte* dengan sedikit pemanis saja.

#### 04. Shizuoka — Prefektur Shizuoka (*Negeri Teh Jepang*)
* **Ringkasan:** Shizuoka adalah salah satu kawasan teh terbesar di Jepang dengan lanskap yang membentang dari kaki Gunung Fuji hingga dataran tinggi. Meski tersohor lewat *sencha*, Shizuoka juga aktif memproduksi matcha dengan karakter segar.
* **Skor Profil Rasa:** Umami `3/5` | Manis `3/5` | Creamy `2/5` | Pahit/Sepat `3/5`
* **Tab 1 — Sejarah:** Bermula pada periode Kamakura (1185–1333) saat Shōichi Kokushi menanam benih teh di kawasan Ashikubo. Pada akhir abad ke-19, perkebunan meluas pesat di Dataran Tinggi Makinohara dan didukung pembukaan Pelabuhan Shimizu (1899). Di sini pula kultivar legendaris *Yabukita* dikembangkan pada tahun 1908.
* **Tab 2 — Alam & Kultivar:**
  * **Kondisi Alam (*Terroir*):** Iklim relatif hangat dengan curah hujan ideal, serta variasi lanskap mulai dari dataran tinggi Makinohara hingga pegunungan Kawane yang bertanah subur pengaruh vulkanik.
  * **Kultivar Unggulan:** *Yabukita* (aroma teh hijau klasik), *Tsuyuhikari* (hijau cerah & lembut), *Saemidori* (manis halus), dan *Okumidori* (seimbang).
* **Tab 3 — Proses & Penyajian:**
  * **Pengolahan:** Memadukan keahlian agronomi dengan teknologi pengolahan modern, mulai dari teknik peneduhan jaring langsung hingga fasilitas penggilingan batu dan mesin presisi tinggi.
  * **Catatan Rasa & Penyajian:** Segar (*crisp*), beraroma daun teh muda yang cerah dengan sedikit sentuhan sepat yang menyegarkan. Cocok untuk *iced matcha*, *latte*, hingga bahan olahan kue dan *dessert*.

#### 05. Kirishima — Prefektur Kagoshima (*Lahir dari Tanah Vulkanik*)
* **Ringkasan:** Berada di ujung selatan Pulau Kyushu, Kirishima dikelilingi pegunungan vulkanik aktif yang menciptakan tanah kaya mineral. Perkebunan di sini dikenal inovatif dan banyak menerapkan pertanian berkelanjutan.
* **Skor Profil Rasa:** Umami `4/5` | Manis `4/5` | Creamy `3/5` | Pahit/Sepat `2/5`
* **Tab 1 — Sejarah:** Catatan awal budidaya teh di sekitar wilayah ini sudah ada sejak tahun 1319–1320 di dekat Kuil Hannya-ji. Memasuki era modern sejak tahun 1940-an, perkebunan di Kirishima tumbuh pesat sebagai pelopor inovasi budidaya dan pengolahan matcha di Jepang selatan.
* **Tab 2 — Alam & Kultivar:**
  * **Kondisi Alam (*Terroir*):** Tanah berpasir vulkanik (*shirasu*) dengan drainase alami yang sangat baik, sumber mata air pegunungan, iklim hangat, dan kabut pagi.
  * **Kultivar Unggulan:** *Saemidori* (manis & hijau cerah), *Okumidori* (halus), *Yabukita* (seimbang), *Asanoka* (aroma wangi khas), dan *Tsuyuhikari* (lembut menyegarkan).
* **Tab 3 — Proses & Penyajian:**
  * **Pengolahan:** Menggunakan peneduhan jaring khusus sebelum panen untuk meningkatkan klorofil. Selain penggilingan batu tradisional, produsen di Kirishima juga mengembangkan teknik penggilingan modern untuk menghasilkan tekstur dan karakter rasa yang pas bagi tren minuman masa kini.
  * **Catatan Rasa & Penyajian:** Warna hijau sangat cerah, rasa segar dengan manis alami, umami lembut, dan *clean finish*. Pas untuk diminum murni maupun dikreasikan menjadi *iced matcha latte*, *coconut matcha*, hingga *strawberry matcha*.

---

## 5. Halaman Jenis Matcha (3 Tingkatan Kualitas Bubuk)

* \[ \] **Pengantar Halaman:**
  > **Mengenal Tiga Tingkatan Bubuk Matcha**
  >
  > Tidak semua bubuk matcha diciptakan untuk tujuan yang sama. Perbedaan waktu panen, bagian daun yang dipakai, hingga proses pengolahannya menghasilkan tiga karakter utama—mulai dari yang paling lembut untuk dinikmati murni hingga yang punya rasa tebal untuk campuran minuman dan kue.

* \[ \] **3 Kartu / Bagian Utama:**
  1. **Ceremonial Grade** *(Kualitas Tertinggi · Seduhan Murni)*
     * **Deskripsi:** Dibuat dari pucuk daun teh termuda pada panen pertama (*ichibancha*) yang dinaungi penuh sebelum dipetik, menghasilkan warna hijau giok yang cerah dan rasa paling halus.
     * **Ciri Khas:** Warna hijau cerah (*emerald green*), tekstur sehalus bedak, aroma segar lembut, rasa umami menonjol dengan manis alami dan nyaris tanpa pahit.
     * **Paling Cocok Untuk:** Diseduh murni hanya dengan air hangat (*usucha* atau *koicha*) tanpa gula maupun susu agar rasa aslinya terasa utuh.
  2. **Premium Grade** *(Kualitas Seimbang · Harian & Latte)*
     * **Deskripsi:** Menawarkan titik temu yang pas antara kelembutan rasa dan karakter teh yang cukup kuat agar tidak tenggelam saat dipadukan dengan bahan lain.
     * **Ciri Khas:** Warna hijau segar sedang, tekstur halus, aroma teh hijau khas yang cukup kuat, perpaduan rasa umami, sedikit manis, dan pahit ringan yang seimbang.
     * **Paling Cocok Untuk:** *Matcha latte*, *iced matcha*, atau minuman racikan harian lainnya.
  3. **Culinary Grade** *(Karakter Kuat · Kreasi Makanan & Minuman)*
     * **Deskripsi:** Diolah dari daun teh panen lanjutan dengan karakter rasa yang lebih tegas dan pekat, memang dirancang agar rasa tehnya tetap menonjol saat diolah bersama bahan lain.
     * **Ciri Khas:** Warna hijau sedang hingga hijau zaitun (*olive green*), tekstur sedikit lebih padat, aroma *earthy* yang kuat, dengan rasa pahit dan sepat yang lebih terasa.
     * **Paling Cocok Untuk:** Campuran adonan kue (*cake*, *cookies*, *brownies*), es krim, *pastry*, dan kreasi *dessert*.

* \[ \] **Tabel Perbandingan Cepat:**

| Aspek | Ceremonial Grade | Premium Grade | Culinary Grade |
| :--- | :--- | :--- | :--- |
| **Warna** | Hijau giok cerah | Hijau segar sedang | Hijau zaitun (*olive*) |
| **Tekstur** | Sangat halus seperti bedak | Halus | Sedikit lebih padat |
| **Aroma** | Segar & lembut | Khas teh hijau | Kuat & *earthy* |
| **Umami & Manis** | Sangat menonjol | Seimbang | Rendah |
| **Rasa Pahit** | Sangat rendah | Ringan–sedang | Cenderung kuat |
| **Rekomendasi** | Seduhan air murni | *Latte* & minuman dingin | Kue, *pastry*, & *dessert* |

* \[ \] **Kotak Info Tambahan (*Tahukah Kamu?*):**
  > Warna hijau cerah memang sering menjadi tanda kesegaran dan tingginya klorofil pada matcha, tetapi bukan satu-satunya penentu kualitas. Varietas daun, waktu panen, hingga cara penyimpanan (wajib kedap udara dan jauh dari cahaya/panas) sangat memengaruhi rasanya. Selain itu, istilah *Ceremonial*, *Premium*, dan *Culinary* sebenarnya merupakan pengelompokan global untuk memudahkan pembeli—di Jepang sendiri tidak ada standar baku tunggal untuk ketiga label tersebut.

---

## 6. Halaman Sajikan — Video Lokal & Panduan Seduh Interaktif

* \[ \] **Ganti Video YouTube ke Video Lokal:**
  * Hapus seluruh komponen/embed video YouTube yang lama.
  * Tampilkan video tutorial cara menikmati matcha di Jepang dari file lokal `public/videos/tutorial-matcha.mp4` menggunakan elemen `<video controls playsInline>` dalam bingkai vertikal rapi dengan sudut membulat agar menyatu dengan estetika halaman.
  * Tambahkan keterangan kredit pembuat konten di bawah video.
* \[ \] **Kalkulator Takaran & Timer Kocok (*Chasen*) Interaktif:**
  * Buat pemilih tab gaya seduhan (**Usucha**, **Koicha**, **Iced Matcha Latte**) yang menampilkan takaran gram matcha, ml air/susu, suhu ideal ($70\text{--}80^\circ\text{C}$, lengkap dengan pengingat agar tidak memakai air mendidih $100^\circ\text{C}$), serta tombol **Mulai Timer 30 Detik** sebagai panduan mengocok dengan gerakan huruf W/M.