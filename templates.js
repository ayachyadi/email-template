// Daftar template email. Untuk menambah template baru:
// 1) buat folder templates/<slug>/ berisi index.html dan img/
// 2) tambahkan satu objek di bawah ini.
const TEMPLATES = [
  {
    slug: "kado-tahun-baru",
    title: "Kado Tahun Baru Toco",
    desc: "Info disbursement seller tetap berjalan di tanggal 1, 3, dan 4 Januari 2027 (termasuk tanggal merah dan akhir pekan).",
    audience: "Seller",
    date: "30 Des 2026",
    status: "Draft",
    subject: "Kado Tahun Baru Toco: dana cair di tanggal merah 🎁",
    preview: "Tanggal merah dan weekend pun, dana penjualanmu tetap kami cairkan. Cek jadwalnya di sini."
  },
  {
    slug: "survey-meetup",
    title: "Survei Board Game & TCG Meetup",
    desc: "Ajakan mengisi survei singkat untuk menentukan lokasi, jadwal, dan permainan di offline meetup komunitas.",
    audience: "Komunitas",
    date: "15 Des 2026",
    status: "Draft",
    subject: "Mau ketemuan? Bantu tentukan meetup-nya 🎲",
    preview: "Isi survei singkat (kurang dari 2 menit) untuk bantu kami tentukan lokasi, jadwal, dan permainannya."
  },
  {
    slug: "sabtu-station-2",
    title: "Sabtu Station Part 2 (Natal)",
    desc: "PlayStation bertema Natal: diskon s.d. 50% untuk konsol, game, dan aksesoris. Kartu kategori 2x2, stack di mobile.",
    audience: "Konsumen",
    date: "14 Des 2026",
    status: "Draft",
    subject: "Natalan tanpa mabar? Sayang banget 🎮",
    preview: "Diskon s.d. 50% untuk konsol, game, dan aksesoris PlayStation. Sabtu ini aja!"
  },
  {
    slug: "sabtu-stack",
    title: "Sabtu Stack (TCG)",
    desc: "Kampanye kartu koleksi TCG: diskon s.d. 80%, kartu kategori Mega Deals, Pokémon, Yu-Gi-Oh!, dan Hidden Gems.",
    audience: "Konsumen",
    date: "1 Des 2026",
    status: "Draft",
    subject: "Diskon s.d. 80%: saatnya tambah koleksi kartu",
    preview: "Mega Deals, Pokémon TCG, Yu-Gi-Oh!, sampai Hidden Gems. Stok terbatas, cek sekarang!"
  },
  {
    slug: "sabtu-station-1",
    title: "Sabtu Station (GTA VI Ready)",
    desc: "PlayStation bertema GTA VI: diskon s.d. 10%, empat kartu koleksi Best Deal, Konsol PS5, GTA VI Ready, dan Preloved Picks.",
    audience: "Konsumen",
    date: "26 Nov 2026",
    status: "Draft",
    subject: "",
    preview: "GTA VI Ready! Diskon s.d. 10% untuk konsol, game, dan aksesoris PlayStation di Sabtu Station."
  }
];
