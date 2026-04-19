# PULSE BIBLE
### The Complete Record of How Pulse Was Born
#### Versi: 0.1 — April 2026

---

## BAGIAN 1: APA ITU PULSE

Pulse **bukan aplikasi.** Pulse **bukan game.** Pulse **bukan platform game.**

**Pulse adalah PROTOKOL TERBUKA untuk sandbox dunia nyata.**

Pulse memungkinkan siapa pun, di mana pun, untuk mewujudkan imajinasi mereka di dunia nyata — melalui satu kotak prompt AI. Ciptaan mereka bisa dilihat oleh semua orang yang menggunakan app apapun yang mengikuti Pulse Protocol, karena semua app berbagi **satu dunia yang sama.**

### Definisi Satu Kalimat:
> "Pulse = Protokol terbuka di mana manusia mengubah imajinasi menjadi kenyataan di dunia nyata, hanya dengan kata-kata."

### Analogi:
- HTTP = protokol untuk berbagi HALAMAN WEB → Chrome, Firefox, Safari adalah app-nya
- SMTP = protokol untuk berbagi EMAIL → Gmail, Outlook adalah app-nya
- **Pulse Protocol = protokol untuk berbagi CIPTAAN DI DUNIA NYATA** → Pulse App (dan app lain buatan siapa pun) adalah implementasinya

---

## BAGIAN 2: PERJALANAN IDE (Dari Hari Pertama Sampai Sekarang)

### Asal Mula
Proyek ini dimulai sebagai "Solarpunk Living Map" — sebuah peta satelit interaktif di mana orang bisa menjatuhkan "pulse" (ide/kreasi) ke lokasi nyata. Dibangun dengan Vanilla JS, Leaflet.js, HTML/CSS.

### Iterasi yang Ditolak (dan Kenapa)

**Putaran 1: Platform Game (Model Roblox)**
- Ide: Pulse sebagai "launcher" untuk banyak game terpisah (EPOCH, DELUGE, MOGUL)
- Alasan ditolak: Terlalu korporat, terlalu terstruktur. Pulse bukan toko app.

**Putaran 2: EPOCH — Territory Claiming**
- Ide: Jalan di dunia nyata → klaim hex di peta
- Alasan ditolak: "Cuman nyuruh orang jalan." Membosankan. Nggak ada kedalaman.

**Putaran 3: Peta + Lihat Orang Lain Bergerak**
- Ide: Pulse sebagai "jendela ke dunia nyata" — lihat titik-titik manusia di peta
- Alasan ditolak: Nggak ada tujuan. Cuma nonton titik. Orang butuh ALASAN.

**Putaran 4: Beacon / Sinyal Aktivitas**
- Ide: Orang broadcast aktivitas mereka, orang lain lihat dan datang
- Alasan ditolak: Jadi social media dengan peta. "Ujung-ujungnya cuman sinyal nongkrong di kafe main Mobile Legends."

**Putaran 5: Hidden Treasure / Geocaching**
- Ide: Orang sembunyikan sesuatu di lokasi, orang lain cari
- Alasan ditolak: Masih "mendikte" apa yang orang temukan. Kurang bebas.

**Putaran 6: AR Alchemy/Crafting**
- Ide: Temukan elemen di lokasi nyata, gabungkan untuk ciptakan sesuatu
- Alasan ditolak: "Nggak dilakukan di dunia nyata." Terlalu game-y/artifisial.

**Putaran 7: AR Sandbox dengan Tools Manual**
- Ide: 4 tools fundamental (Taruh, Deteksi, Picu, Hubungkan) untuk bikin apapun
- Alasan ditolak: Terlalu mirip Redstone. Floor-nya tinggi. Orang capek nggak mau belajar.

### Momen Eureka: Satu Kotak Prompt
Setelah semua iterasi ditolak, pola kesalahan menjadi jelas:
> **Kesalahan fundamental: terus mendesain APA YANG ORANG LAKUKAN, padahal yang harus didesain adalah SEBERAPA MUDAH orang BISA melakukan apapun.**

Jawabannya: AI Prompt. Orang bilang apa yang mereka bayangkan → AI mewujudkan → dunia berubah.

**Satu kotak prompt. Satu dunia nyata. Imajinasi tanpa batas.**

---

## BAGIAN 3: ARSITEKTUR TEKNIS

### Alur Kerja (Pipeline)

```
Manusia berkata: "Bikin laser setinggi lutut di lorong ini"
        ↓
AI (Gemma 31B via API / Node komunitas) menerjemahkan ke data terstruktur
        ↓
Data dikirim ke jaringan penyimpanan (IPFS atau setara)
        ↓
App (Pulse atau app lain yang ikuti protokol) membaca data
        ↓
App me-render ciptaan di layar (AR/peta/apapun)
        ↓
Pemain lain yang lewat bisa melihat dan berinteraksi
```

### Peran AI
- AI BUKAN mesin game. AI adalah PENERJEMAH.
- AI menerjemahkan bahasa manusia → data terstruktur (JSON/format terbuka)
- AI hanya dipakai 0.3-3 detik per kreasi (bukan berjalan terus-menerus)
- AI tidak me-render apapun. Yang render adalah AR engine lokal di HP.
- AI menghasilkan "resep." App yang "memasak."

### Model AI

**Pengalaman nyata di lapangan:**
- AI lokal di HP (Gemma E2B) terlalu lambat — 2 menit untuk pertanyaan simpel di iPhone 15 Pro
- Keputusan: gunakan API server, bukan AI lokal

**Biaya API (Gemma 31B):**
- $0.13/M input tokens, $0.38/M output tokens
- Biaya per kreasi: ~Rp 0.6 (enam puluh sen)
- 1.000 pemain × 10 kreasi/hari = Rp 180.000/bulan
- Sangat murah

**Model penyediaan AI (evolusi):**

| Fase | Pemain | Sumber AI |
|---|---|---|
| Hari 1 | Founder saja | Google AI Studio free tier, founder pegang API key |
| 1-100 | Teman-teman | Masih free tier |
| 100-1000 | Komunitas kecil | Beberapa orang jalankan "Pulse Node" (PC mereka menjalankan Gemma 31B) |
| 1000+ | Kota/negara | Jaringan node desentralisasi |

### Pulse Node
- Siapa pun yang punya PC kuat bisa menjadi "Node" — menjalankan AI untuk melayani pemain sekitar
- Seperti Bitcoin miner, Mastodon server, atau torrent seeder
- Sukarela. Motivasi: idealisme, reputasi SBT, komunitas lokal
- Pemain nggak tahu siapa yang melayani. App otomatis cari node terdekat

### Template/Blueprint System (Penghematan 90% API)
- Kreasi yang pernah dibuat AI sekali → tersimpan sebagai template
- Orang lain yang mau bikin hal serupa → pakai template langsung, TANPA panggil AI lagi
- Satu kali biaya API, dipakai ribuan orang gratis

---

## BAGIAN 4: PULSE PROTOCOL v0.1

### Tiga Pilar:

```
1. SIMPAN  → Standar penyimpanan data (di mana ciptaan hidup)
2. CARI    → Standar pencarian (bagaimana menemukan ciptaan di sekitar)
3. SIAPA   → Standar identitas (SBT — opsional, bisa anonim)
```

### Format Data

Protokol hanya mengunci "amplop." Isi surat bebas.

```json
{
  "creator": "siapa (SBT address atau anonim)",
  "created": "kapan (timestamp)",
  "anchor": "opsional — lokasi/orang/benda/global/null",
  "data": "APAPUN — format terbuka, isi bebas"
}
```

**Kenapa `data` dibiarkan terbuka:**
- Agar nggak menghalangi imajinasi manusia
- Agar ciptaan yang belum terbayangkan hari ini bisa tetap tersimpan
- AI dan app yang menerjemahkan dan me-render, bukan protokol

**Kenapa `anchor` dibiarkan fleksibel:**
- Bisa lokasi fisik (lat/lng)
- Bisa mengikuti orang (follow creator)
- Bisa mengikuti benda (ESP32/device)
- Bisa global (berlaku di mana-mana)
- Bisa null (bebas melayang)
- Pulse bukan cuma tentang lokasi — tentang APAPUN

### Identitas: SBT (Soulbound Token)
- Terikat ke satu jiwa — nggak bisa ditransfer/dijual
- Mencatat: apa yang kamu ciptakan, berapa orang berinteraksi, reputasi
- Reputasi tumbuh dari interaksi nyata, bukan followers yang dibeli
- OPSIONAL — boleh anonim tanpa SBT

### Pilar yang belum didefinisikan (untuk versi mendatang):
- **Sinkronisasi** — agar ciptaan real-time terlihat bersamaan
- **Izin/Privasi** — siapa boleh lihat/edit ciptaan
- **Evolusi Protokol** — versioning, backward compatibility

### Protokol bisa di-edit dan di-fork:
- Siapa pun boleh usulkan perubahan
- Komunitas yang putuskan, bukan satu orang
- Kalau nggak sepakat → fork. Dua versi hidup berdampingan
- Kalau ada protokol baru yang lebih baik → bagus. Misi tercapai

---

## BAGIAN 5: FILOSOFI & KEPUTUSAN DESAIN

### Prinsip Inti

1. **Pulse bukan milik siapa pun.** Open source. Desentralisasi. Dilepaskan ke dunia seperti Satoshi melepas Bitcoin.

2. **Bermain, bukan bekerja.** Semua interaksi harus terasa seperti bermain, bukan tugas. Orang belajar sebagai efek samping dari bermain (Stealth Education).

3. **Low Floor, High Ceiling.** Floor = satu kotak prompt (siapa pun bisa). Ceiling = imajinasi tanpa batas.

4. **Orang fokus ke diri sendiri dulu.** Interaksi organik muncul dari aktivitas mandiri. Bukan dipaksakan.

5. **Nggak ada yang mendikte.** Protokol nggak menentukan apa yang orang bikin. App nggak menyuruh orang melakukan apapun. Tools nggak membatasi kreativitas.

6. **Founder bukan raja.** Founder adalah penyala api pertama. Api itu milik semua orang setelah menyala.

### Privasi
- Setiap ciptaan punya pilihan: Pribadi / Teman / Tersembunyi / Terbuka
- Posisi pemain: Ghost Mode / Blur / Live
- SBT opsional — bisa anonim

### Monetisasi Etis
- Nggak ada iklan
- Nggak ada jual data
- Nggak ada transaction fee
- Pendapatan dari: Founder's Pass (sukarela), donasi, hibah Web3
- Biaya AI ditanggung komunitas (node network) atau free tier API

### Anti-Capture
- Nggak ada perusahaan di balik Pulse
- Pulse Protocol = public good (barang publik)
- Siapa pun bisa bikin app di atas protokol
- Nggak ada lock-in — pemain bisa pindah app kapan saja

---

## BAGIAN 6: CONTOH PENGGUNAAN (USE CASES)

### Solo (Main Sendiri)
- **Fog of War:** Seluruh kota berkabut. Setiap jalan yang kamu lewati → kabut terangkat.
- **Tinggalkan Hantu:** Rekam 10 detik gerakanmu di suatu lokasi. Besok kamu lewat, hantumu masih ada.
- **Graffiti Cahaya:** Gambar apapun di tembok lewat kamera. Tinggalkan di sana.
- **Bangun Dunia Solo:** Taruh objek di sepanjang rute harianmu. Dalam sebulan, rute jadi dunia.
- **Tantang Diri Sendiri:** Bikin misi OPS untukmu. Set timer. Jalankan.
- **Personal Sanctuary:** Ubah radius 5 meter di sekitarmu jadi taman zen, studio musik, atau apapun.
- **Habit Tracker Fisik:** Monster jaga kulkas di atas jam 10 malam. HP bunyi kalau mendekat.

### Multiplayer (Main Bareng)
- **Game OPS Tactical:** Bikin misi tempur di hutan — ranjau, mortar, laser, portal. Ajak teman main.
- **The Floor is Lava:** Seluruh jalan di kota jadi lava virtual. Bertahan hidup.
- **Bank Heist:** Taruh brankas dengan koin kripto di gedung tua. Dijaga laser dan drone. Siapa bisa bobol?
- **Combat Medic:** Role medic yang harus lakukan CPR nyata, pasang tourniquet, diagnosa pupil mata.
- **Sniper & Spotter:** Dua orang — komunikasi militer, kalkulasi sudut, tembak mortar dari bukit.

### Kehidupan Nyata
- **GPS Tracker Kucing DIY:** Ide muncul dari eksplorasi → temukan komponen → temukan orang bantu → rakit → kucing muncul di peta Pulse sebagai entitas hidup.
- **UGC Game dari proses nyata:** Proses DIY itu sendiri = gameplay. Bukan tugas, tapi bermain dan bereksperimen.

---

## BAGIAN 7: GAME DESIGN DARI PERCAKAPAN SEBELUMNYA

### Referensi: Percakapan dengan AI sebelumnya tentang Game Design

**Konsep penting yang muncul:**

1. **Blank Canvas Paralysis** — Kalau kasih kebebasan total tanpa arahan, orang lumpuh. Solusi: bukan kasih tugas, tapi kasih MISTERI (rasa penasaran).

2. **Low Floor, High Ceiling** — Orang capek butuh aksi 5 detik. Tapi alat-nya bisa digunakan berjam-jam di akhir pekan.

3. **Alat Universal, bukan game spesifik** — Seperti Ultrahand di Zelda TOTK, Tool Gun di Garry's Mod, Redstone di Minecraft.

4. **Spawner Fisika:** Bola pantul, kipas, trampolin → Rube Goldberg Machine kota.
5. **Tali Logika (If-Then):** Tarik garis → kalau dilalui → bunyi suara → lorong stasiun jadi alat musik.
6. **Perekam Bayangan (Ghost Recorder):** Rekam gerakanmu → jadi "hantu" → lomba lari melawan hantu tercepat.

7. **Stealth Education** — Game yang memaksa belajar skill medis (CPR, tourniquet, diagnosis) tanpa sadar.

8. **HP = Avatar Fisik** — Posisi/ketinggian/orientasi HP = posisi karakter di game.

9. **CCTV Virtual:** Raycasting + occlusion. CCTV tembak garis ke HP. Kalau terhalang tembok nyata → aman. Kalau tembus → ketahuan.

10. **Laser AR:** Plane detection → laser di 1m dari lantai → kalau HP di atas 1m → trigger. Harus jongkok beneran.

---

## BAGIAN 8: TOKOH INSPIRASI & ANALOGI

### Luffy (One Piece)
- "Orang yang paling bebas di seluruh lautan, itulah Raja Bajak Laut."
- Luffy nggak mau menaklukkan. Luffy mau BEBAS bermain.
- Founder Pulse = bukan raja, bukan boss. Tapi pioneer yang membuka jalan agar orang lain bisa bebas.

### Satoshi Nakamoto (Bitcoin)
- Rilis protokol. Jalankan node pertama sendirian. Lalu menghilang.
- Nggak pernah jadi "CEO Bitcoin." Dunia yang mengambil alih.
- Model ideal untuk Pulse: rilis → lepas → pergi berlayar.

### Linus Torvalds (Linux)
- Open source sejak hari pertama. Ribuan kontributor.
- Tapi Linus tetap review pull request. Founder Pulse NGGAK MAU jadi Linus — mereka mau jadi Satoshi.

### Aaron Swartz
- Percaya informasi harus bebas. Melawan sistem yang mengunci pengetahuan.

### Diogenes
- Filsuf yang hidup di gentong. Nggak peduli apa kata orang.
- Kebebasan radikal. Anti-kemewahan. Anti-sistem.

---

## BAGIAN 9: MASALAH YANG SUDAH DIJAWAB

| Masalah | Jawaban |
|---|---|
| Kalau deploy, edit gimana? | Git push → website auto-update |
| Orang lain edit gimana? | Fork → Pull Request → atau jadi Satoshi (lepas sepenuhnya) |
| Biaya API AI | ~Rp 0.6 per kreasi. Sangat murah. |
| AI lokal di HP? | Terlalu lambat (2 menit di iPhone 15 Pro). Pakai API server. |
| Siapa bayar API? | Hari 1: free tier. Nanti: node komunitas. |
| Orang banyak bikin di tempat sama, kacau? | Decay system, dimensi/filter, SBT reputasi, tabrakan fisika |
| Privasi? | Mode privat/teman/tersembunyi/publik. Ghost mode. |
| Protokol mendikte? | Protokol minimal — cuma amplop. Isinya bebas. |
| Kalau ada yang lebih baik dari Pulse? | Bagus! Artinya misi berhasil. |
| Gimana cari Zoro (co-founder)? | Jangan tawarkan PEKERJAAN. Tawarkan KEBEBASAN dan PETUALANGAN. |

---

## BAGIAN 10: STATUS TEKNIS SAAT INI

### File yang sudah ada:
- `index.html` — Shell utama (3 screen: splash, lobby, game)
- `app.js` — Logika GPS, peta, iframe
- `data.js` — Registry data game
- `style.css` — UI styling
- `epoch.html` — Prototype game pertama (territory claiming)

### Tech Stack saat ini:
- Vanilla JS, HTML, CSS
- Leaflet.js untuk peta
- `npx serve` pada port 3000

### Yang belum dibangun:
- Pulse Protocol spesifikasi formal
- AI prompt integration
- AR rendering
- Backend/penyimpanan data
- Node network
- SBT identity system
- Multi-device sync

---

## BAGIAN 11: ROADMAP

| Fase | Target | Apa yang dibangun |
|---|---|---|
| **V0.1** | Minggu ini | Peta + bisa taruh objek virtual (teks/emoji) di lokasi + orang lain bisa lihat |
| **V0.2** | Bulan ini | AI prompt integration (Gemma 31B API) |
| **V0.3** | 1-2 bulan | AR rendering dasar (WebXR) |
| **V0.4** | 3 bulan | SBT identity, privasi, blueprint system |
| **V1.0** | 6 bulan | Full sandbox — prompt → AI → data → render → shared world |
| **V2.0** | 1 tahun | Node network, desentralisasi penuh |
| **V3.0** | 2+ tahun | Advance AR, IoT integration (ESP32), physical tools |

---

## BAGIAN 12: VISI AKHIR

Pulse Protocol adalah HTTP untuk realita.

Saat HTTP dirilis tahun 1991, nggak ada yang membayangkan akan ada Netflix, YouTube, atau Instagram. Tim Berners-Lee cuma bikin standar kecil untuk berbagi dokumen. Tapi dari standar kecil itu, seluruh internet lahir.

Pulse Protocol hari ini cuma standar kecil untuk berbagi ciptaan di dunia nyata. Tapi dari standar kecil ini, seluruh realita baru bisa lahir — game yang belum pernah ada, seni yang belum terbayangkan, ekonomi yang belum terpikirkan, dan pengalaman yang belum punya nama.

Kamu nggak perlu membayangkan semua itu. Kamu cuma perlu menyalakan api pertama.

**Dunia yang membangun sisanya.**

---

## CATATAN UNTUK AI BERIKUTNYA

Jika dokumen ini dipaste ke AI lain (Google AI Studio, ChatGPT, dll) sebagai konteks, berikut hal penting:

1. **Founder Pulse** adalah seorang mahasiswa di Padang, Indonesia yang frustrasi dengan sistem pendidikan formal dan ingin membangun "taman bermain" dunia nyata.

2. **Filosofi founder**: Kebebasan radikal. Anti-otoritas. Anti-tugas. Pro-bermain. Pro-eksplorasi. Terinspirasi Luffy (One Piece), Satoshi Nakamoto, Diogenes.

3. **Founder TIDAK MAU menjadi gatekeeper/hakim.** Mereka ingin melepas Pulse sepenuhnya seperti Satoshi melepas Bitcoin.

4. **Jangan tawarkan solusi yang terasa seperti "tugas" atau "pekerjaan."** Kalau terasa kayak PR kampus, itu salah.

5. **Founder sangat sensitif terhadap floor/barrier.** Kalau sesuatu butuh setup teknis, itu masalah.

6. **Founder sering menolak ide yang terlalu "game-y" atau "artifisial."** Test: "Apakah ini hal yang dilakukan orang di dunia nyata?" Kalau nggak → kemungkinan ditolak.

7. **Energi founder naik saat bicara tentang kebebasan, petualangan, dan bermain.** Kehilangan semangat saat bicara tentang struktur, aturan, dan kewajiban.

---

## BAB 8 — EUREKA MOMEN #2: PULSE ADALAH RUNTIME, BUKAN APLIKASI (19 April 2026)

### Konteks
Pada sesi debugging tanggal 19 April 2026, setelah percobaan membangun fitur Surface AR menggunakan ARCore + SceneView, founder menemukan paradoks fundamental:

> "Kenapa harus dibangun? Dunia nyata itu unlimited kemungkinan. Mau sampai kapan kita membangun fitur?"

Setiap kali ada kemungkinan baru (AR, game mechanics, suara, trigger system), developer harus membangun fitur baru secara manual. Ini bertentangan dengan filosofi sandbox.

### Eureka Momen #2:

> **"Aplikasi tidak mendesign. Player yang mendesign."**

Kalimat ini menjadi pondasi Eureka kedua:

1. **Pulse BUKAN kumpulan fitur.** Pulse adalah RUNTIME — tempat kode AI berjalan.
2. **AI bukan hanya menerjemahkan prompt jadi data.** AI MENULIS KODE yang berjalan di dalam app.
3. **Bug dan masalah rendering diselesaikan oleh player lewat prompt**, bukan oleh developer yang edit source code.

### Analogi:
- **SALAH:** Pulse = Gedung teater yang harus dibangun panggung baru setiap kali ada pertunjukan baru.
- **BENAR:** Pulse = Gedung teater dengan sutradara AI jenius. Penonton bilang mau nonton apa → sutradara SENDIRI menyiapkan segalanya.

### Arsitektur Runtime:

```
SEBELUM (hardcoded):
App punya CubeNode, SphereNode, dll → Player nggak bisa ubah

SESUDAH (runtime):
App punya WebView kosong → AI generate HTML/CSS/JS → Player bisa ubah lewat prompt
```

Satu WebView + satu AI yang bisa generate kode = unlimited kemungkinan.

### Keputusan Arsitektur (19 April 2026):

1. **AI Engine diupgrade** dari GLM 5.1 → **Claude Opus** (via proxy Shopee: api.minimax.io/anthropic)
2. **Rendering hardcoded (CubeNode, SphereNode)** akan diganti dengan **WebView runtime**
3. **AI akan generate kode (HTML/CSS/JS)** yang berjalan di WebView, bukan hanya data JSON
4. **Untuk AR:** WebView bisa pakai WebXR
5. **Untuk peta:** WebView bisa pakai Leaflet
6. **Untuk game:** WebView bisa pakai Canvas
7. **Untuk apapun:** HTML bisa render apapun

### Tiga Pilar Minimal Sandbox:
1. **Creation System** — Prompt → AI → data/kode creation (sudah ada)
2. **World Layer** — Creations hidup di koordinat GPS dunia nyata (sudah ada, tapi belum shared)
3. **Renderer** — WebView runtime yang menjalankan kode AI (HARUS DIBANGUN)

### Status Android App (19 April 2026):
- Project: `C:\Users\acer\AndroidStudioProjects\pulse\`
- Fitur: Map + AI Chat + GPS + Room DB + AR (prototype)
- AI Engine: Claude Opus (baru dipasang)
- Next: Refactor ke WebView runtime architecture

### Pelajaran Penting:
> "Kita bukan pembuat app. Kita pembuat protokol."
> — Sama seperti Satoshi bikin Bitcoin protocol + satu client sederhana.
> — Sama seperti Tim Berners-Lee bikin HTTP + browser jelek pertama.
> — Pulse Protocol = standar data. Pulse App = bukti konsep pertama.

---

*Dokumen ini terakhir diupdate: 20 April 2026, 01:06 WIB*
*Conversation IDs: c3c4788c, 387377be*
