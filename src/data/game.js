// ── Penilaian not ──
export const judgements = [
  { key: 'Super Perfect', short: 'SP', color: '#c084fc', multiplier: 2, desc: 'Tap tepat di garis. Memberi poin penuh (2x dari Perfect).' },
  { key: 'Perfect', short: 'P', color: '#38bdf8', multiplier: 1, desc: 'Tap sangat dekat dengan garis, tapi sedikit di luar area SP.' },
  { key: 'Good', short: 'G', color: '#4ade80', multiplier: 0.5, desc: 'Masih terhitung tap, namun poin yang didapat jauh lebih kecil.' },
  { key: 'Miss', short: 'M', color: '#fb7185', multiplier: 0, desc: 'Not terlewat atau salah tap. Memutus combo.' },
]

export const difficulties = [
  { key: 'Easy', stars: 1, color: '#4ade80', desc: 'Not lebih sedikit & jarak lebih renggang. Tempat yang baik untuk membaca pola.' },
  { key: 'Normal', stars: 2, color: '#38bdf8', desc: 'Kepadatan sedang. Mulai terasa ritme asli lagu.' },
  { key: 'Hard', stars: 3, color: '#f472b6', desc: 'Pola penuh, kecepatan tinggi, dan timing ketat.' },
  { key: 'Challenge', stars: 4, color: '#fbbf24', desc: 'Mode taruhan: skor kamu sendiri jadi target lawan. 3 kesempatan per challenge.' },
]

// ── Kartu ──
export const grades = [
  { key: 'C', color: '#94a3b8', label: 'Dasar', desc: 'Kartu paling umum. Hadiah standar dari clear lagu & misi.' },
  { key: 'B', color: '#4ade80', label: 'Menengah', desc: 'Upgrade dari C. Sering didapat dari misi harian & pack murah.' },
  { key: 'A', color: '#38bdf8', label: 'Kuat', desc: 'Peningkatan signifikan sebelum masuk ke tier S.' },
  { key: 'S', color: '#c084fc', label: 'Langka', desc: 'Kartu premium. Jadi bahan utama untuk naik ke R.' },
  { key: 'R', color: '#fbbf24', label: 'Tertinggi', desc: 'Level tertinggi (R1 ke atas). Butuh upgrade bertahap dari S.' },
]

export const cardSteps = [
  { title: 'Kumpulkan kartu', desc: 'Clear lagu, selesaikan misi, atau buka card pack untuk mendapat kartu C/B/A/S.' },
  { title: 'Power Up (level)', desc: 'Tiap kartu C/B/A/S bisa dinaikkan hingga 5 bintang dengan memakai kartu sebagai material.' },
  { title: 'Upgrade (grade)', desc: 'Gabungkan 2 kartu dengan artis, theme, grade, dan level yang sama untuk naik satu grade.' },
  { title: 'R Card & Power Up', desc: 'Setelah menjadi R, kartu bisa terus dinaikkan ke R2, R3, … dengan material yang sesuai.' },
  { title: 'Pasang theme deck', desc: 'Lengkapi slot anggota dalam satu theme agar bonus skor maksimal saat lagu dimainkan.' },
]

// ── Liga ──
export const leagues = [
  { tier: 'Bronze', roman: 'I–III', color: '#c2805a', range: 'Pemula', desc: 'Titik awal kompetisi mingguan. Fokus bangun deck minimal 5 grup.' },
  { tier: 'Silver', roman: 'I–III', color: '#b8c1cc', range: 'Pemula–Menengah', desc: 'Butuh konsistensi lima skor terbaik tiap minggu.' },
  { tier: 'Gold', roman: 'I–III', color: '#fbbf24', range: 'Menengah', desc: 'Kartu S dengan level tinggi mulai jadi standar.' },
  { tier: 'Platinum', roman: 'I–III', color: '#67e8f9', range: 'Menengah–Atas', desc: 'Persaingan ketat; tiap miss bisa menentukan peringkat.' },
  { tier: 'Master', roman: 'I–III', color: '#d8b4fe', range: 'Tertinggi', desc: 'Tier tertinggi. Pintu masuk ke Master Arena.' },
]

export const leagueModes = [
  { name: 'Weekly League', icon: 'calendar', reset: 'Setiap Senin 02:00 (KST)', desc: '20 pemain dalam satu liga. Diambil skor tertinggi per grup, maksimal 5 lagu yang dihitung.', rewards: 'RP, diamond, dan kenaikan/turunan tier.', color: '#a78bfa' },
  { name: 'SUPERSTAR League', icon: 'star', reset: 'Setiap minggu', desc: 'Challenge harian bertema lagu tertentu. 3 kali kesempatan gratis; tambahan pakai diamond.', rewards: 'Dalcom Coins untuk Special Shop.', color: '#f472b6' },
  { name: 'Master Arena', icon: 'crown', reset: 'Setiap Senin 02:00 (KST)', desc: 'Hanya untuk pemain yang mencapai Master. Perlu biaya masuk dan memakai mata uang khusus arena.', rewards: 'Arena Coins & hadiah peringkat premium.', color: '#fbbf24' },
  { name: 'Challenge Mode', icon: 'target', reset: 'Acak tiap 4–6 lagu', desc: 'Target skor = high score kamu + maksimal 10.000. 3 kesempatan sekali masuk.', rewards: 'Kartu C, 1 headphone, dan 2.500–5.000+ RP.', color: '#34d399' },
]

// ── Misi ──
export const missions = {
  Harian: [
    { name: 'Daily Song Play I', condition: 'Clear lagu artis tertentu di difficulty apa pun', reward: '3 Headphone' },
    { name: 'Daily Song Play II', condition: 'Clear lagu yang ditentukan', reward: '1.000 RP' },
    { name: 'Daily Card Enhancement', condition: 'Lakukan power up kartu 1 kali', reward: '1.500 RP' },
    { name: 'Daily Card Purchase', condition: 'Beli 1 kartu di card shop', reward: '1 kartu B' },
    { name: 'Daily Superstar League', condition: 'Mainkan Superstar League 1 kali', reward: '1 kartu C' },
  ],
  Mingguan: [
    { name: 'Weekly missions', condition: 'Selesaikan 7 misi mingguan yang tersedia', reward: '50 Diamond' },
    { name: 'Daily mission streak', condition: 'Selesaikan semua misi harian 5 kali', reward: '1 kartu S' },
    { name: 'Weekly all clear', condition: 'Selesaikan seluruh misi mingguan', reward: '50 Diamond' },
  ],
  Event: [
    { name: 'Comeback event', condition: 'Ikuti event lagu baru sesuai comeback artis', reward: 'Kartu tema, RP, diamond' },
    { name: 'Season / holiday event', condition: 'Misi musiman (New Year, anniversary, dll.)', reward: 'Pack premium & mata uang event' },
    { name: 'Concert event', condition: 'Misi terkait konser SMTOWN', reward: 'Wallpaper, kartu, dan hadiah khusus' },
  ],
}

// ── Mata uang ──
export const currencies = [
  { name: 'Headphone', color: '#a78bfa', icon: 'headphones', source: 'Regenerasi tiap 5 menit (maks 20), misi, beli dengan diamond.', use: 'Satu headphone = satu kali main lagu.' },
  { name: 'Diamond', color: '#67e8f9', icon: 'gem', source: 'Peringkat teratas liga, misi mingguan, event, pembelian.', use: 'Beli pack, headphone, slot inventory, tambahan challenge.' },
  { name: 'Rhythm Points (RP)', color: '#f472b6', icon: 'coins', source: 'Clear lagu, challenge, dan liga.', use: 'Power up kartu, upgrade, dan membeli kartu di shop.' },
  { name: 'Dalcom Coin', color: '#fbbf24', icon: 'ticket', source: 'SUPERSTAR League sesuai peringkat.', use: 'Beli item di Special Shop.' },
  { name: 'Arena Coin', color: '#fda4af', icon: 'crown', source: 'Hasil Master Arena.', use: 'Masuk dan berbelanja di Arena.' },
]

// ── Tips ──
export const tips = [
  {
    q: 'Apa yang harus dilakukan pemula saat mulai main?',
    a: 'Mulai dari difficulty Easy untuk membaca pola lagu, selesaikan seluruh misi harian (gratis headphone & RP), dan kumpulkan kartu dari grup favorit sebelum menghabiskan diamond.',
  },
  {
    q: 'Kenapa skor saya tidak naik-naik?',
    a: 'Skor sangat ditentukan oleh kartu yang dipakai. Fokus power up kartu grade tinggi (S/R) satu theme dulu, daripada menyebar RP ke banyak kartu sekaligus. Lengkapi slot anggota agar bonus theme aktif.',
  },
  {
    q: 'Kapan waktu terbaik untuk upgrade kartu?',
    a: 'Banyak pemain menunggu event boost atau "burning time" agar material lebih hemat. Simpan kartu material jangan langsung dipakai begitu dapat.',
  },
  {
    q: 'Bagaimana cara naik liga dengan cepat?',
    a: 'Weekly League menghitung satu skor terbaik per grup (maksimal 5 grup). Kuatkan minimal 5 grup berbeda dan mainkan secara konsisten tiap hari, bukan hanya satu lagu terus-menerus.',
  },
  {
    q: 'Apakah semua lagu sudah terbuka?',
    a: 'Sejak update 2017, hampir seluruh lagu sudah tersedia tanpa harus dibuka berurutan. Challenge Mode yang terbuka setelah menyelesaikan satu difficulty penuh.',
  },
  {
    q: 'Apakah diamond sebaiknya dibelikan card pack?',
    a: 'Tunggu event atau pack dengan kartu theme yang kamu butuhkan. Beli headphone/slot inventory hanya jika benar-benar diperlukan. Pack reguler biasanya kurang efisien.',
  },
]

export const roadmap = [
  { step: '01', title: 'Bangun fondasi', desc: 'Main di Easy/Normal, kumpulkan kartu C–A, selesaikan misi harian.' },
  { step: '02', title: 'Pilih 5 grup utama', desc: 'Fokus kartu pada 5 grup untuk Weekly League, lengkapi slot theme.' },
  { step: '03', title: 'Power up terarah', desc: 'Naikkan kartu S ke R satu per satu. Simpan RP untuk event boost.' },
  { step: '04', title: 'Taklukkan Hard', desc: 'Latih pola lagu sulit, kejar SP (Super Perfect) dan full combo.' },
  { step: '05', title: 'Masuk Master Arena', desc: 'Capai Master III, kumpulkan Arena Coin, dan saingi skor tertinggi.' },
]

// ── Glosarium ──
export const glossary = [
  { term: 'SSM', def: 'Singkatan dari SuperStar SMTOWN, rhythm game resmi SM Entertainment.' },
  { term: 'Note', def: 'Balik warna yang jatuh dari atas; harus ditekan tepat di garis penilaian.' },
  { term: 'SP / Super Perfect', def: 'Penilaian tertinggi untuk sebuah not; poin dua kali Perfect.' },
  { term: 'Combo', def: 'Rangkaian not yang berhasil dipukul tanpa miss. Combo memberi bonus skor.' },
  { term: 'Headphone', def: 'Tiket untuk memainkan satu lagu. Pulih 1 tiap 5 menit, maksimal 20.' },
  { term: 'RP / Rhythm Points', def: 'Mata uang utama untuk power up dan upgrade kartu.' },
  { term: 'Theme', def: 'Konsep kartu dalam satu grup/era. Lengkapi theme untuk bonus skor tambahan.' },
  { term: 'Deck', def: 'Kumpulan kartu yang dipasang untuk sebuah grup saat memainkan lagu.' },
  { term: 'Power Up', def: 'Men naikkan level kartu dengan material hingga batas bintang.' },
  { term: 'Upgrade', def: 'Men naikkan grade kartu (misal A → S) dengan menggabungkan kartu identik.' },
  { term: 'League', def: 'Tangga kompetisi mingguan: Bronze, Silver, Gold, Platinum, Master.' },
  { term: 'Challenge Mode', def: 'Mode taruhan skor dengan target berdasarkan high score sendiri.' },
  { term: 'Inventory Slot', def: 'Tempat penyimpanan kartu; bisa diperluas dengan diamond.' },
  { term: 'Dalcom Coin', def: 'Mata uang dari SUPERSTAR League untuk Special Shop.' },
  { term: 'Arena Coin', def: 'Mata uang khusus Master Arena.' },
  { term: 'All Perfect / AP', def: 'Clear lagu dengan seluruh not berpenilaian Super Perfect.' },
  { term: 'FC / Full Combo', def: 'Menyelesaikan lagu tanpa satu pun miss.' },
]

export const sources = [
  { name: 'Wikipedia — SuperStar SM TOWN', url: 'https://en.wikipedia.org/wiki/SuperStar_SM_Town', note: 'Sejarah, gameplay, jumlah lagu & kartu, daftar artis.' },
  { name: 'Google Play — SUPERSTAR SMTOWN', url: 'https://play.google.com/store/apps/details?id=kr.co.dalcomsoft.superstar.a&hl=en_US', note: 'Deskripsi resmi: 100+ artis, 1400+ lagu, 4500+ kartu.' },
  { name: 'App Store — SUPERSTAR SMTOWN', url: 'https://apps.apple.com/us/app/superstar-smtown/id890937532', note: 'Fitur resmi: liga, misi, kartu, event.' },
  { name: 'Reddit — A Guide to Gameplay', url: 'https://www.reddit.com/r/superstarsmtown/wiki/guide', note: 'Panduan komunitas: liga, challenge, kartu, dan mekanik.' },
  { name: 'Fandom — The Basics', url: 'https://superstar-smtown.fandom.com/wiki/The_Basics', note: 'Penjelasan groups, kartu, currency, themes, scoring.' },
  { name: 'NamuWiki — SUPERSTAR SMTOWN', url: 'https://en.namu.wiki/w/SUPERSTAR%20SMTOWN', note: 'Daftar 10 lagu tersulit, misi harian, dan detail liga.' },
  { name: 'wikiJAVA — SuperStar Rhythm Games', url: 'https://sites.google.com/view/ssrgdiscord/r99-games/superstar-smtown', note: 'Info multiplier penilaian & komunitas.' },
]
