# Email Template Toco

Repo prototype template email untuk keperluan review dan approval.

## Struktur

```
email-template/
├── index.html        # halaman daftar template
├── viewer.html       # preview desktop / mobile per template
├── templates.js      # daftar template (judul, subject, preview text, status)
└── templates/
    └── <slug>/
        ├── index.html   # kode email (HTML)
        └── img/         # gambar untuk template ini
```

## Menambah template baru

1. Buat folder `templates/<slug>/` dengan `index.html` dan folder `img/`.
2. Tambahkan satu objek di `templates.js` (slug, title, desc, audience, date, status, subject, preview).
3. Commit dan push. Template otomatis muncul di halaman index.

## Preview

Aktifkan GitHub Pages (Settings > Pages) pada branch utama, lalu buka https://ayachyadi.github.io/email-template/

## Catatan gambar

- Email harus memakai URL gambar absolut. Format URL-nya:
  `https://ayachyadi.github.io/email-template/templates/<slug>/img/<nama-file>`
- Template Kado Tahun Baru sudah memakai URL absolut. Untuk template lain yang masih memakai path relatif (`img/...`), ubah dulu sebelum menyalin HTML ke Customer.io:

```bash
sed -i 's#src="img/#src="https://ayachyadi.github.io/email-template/templates/<slug>/img/#g' templates/<slug>/index.html
```

- Beberapa template masih memakai gambar placeholder dari placehold.co. Ganti dengan gambar asli di folder `img/` saat sudah tersedia.
