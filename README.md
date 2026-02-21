# Imam.ko Landing Page

Landing page premium untuk **Imam.ko** (Web Creator UMKM) dengan stack:

- Next.js 14 + React 18
- Tailwind CSS
- GSAP (ScrollTrigger)
- Framer Motion
- Lenis smooth scrolling

## 1) Jalankan di Localhost

> Prasyarat: Node.js 18.18+ (atau 20 LTS) dan npm.

```bash
npm install
npm run dev
```

Buka: [http://localhost:3000](http://localhost:3000)

### Mode production (opsional cek)

```bash
npm run build
npm run start
```

---

## 2) Struktur Utama

- `app/page.tsx` → seluruh section landing page + animasi scroll/reveal
- `components/magnetic-button.tsx` → reusable magnetic CTA button
- `app/globals.css` → theme dasar (dark/lime), utility class dan text mask
- `app/layout.tsx` → font setup + metadata

---

## 3) Setelah ini, apa yang harus dilakukan di GitHub?

Berikut alur paling aman dan rapi:

### A. Push branch kamu

Jika kamu sudah ada di branch kerja (misal `work`):

```bash
git push -u origin work
```

### B. Buat Pull Request (PR)

1. Buka repo GitHub.
2. Klik **Compare & pull request**.
3. Isi judul PR, contoh:
   - `Create premium Imam.ko animated Next.js landing page`
4. Tambahkan deskripsi singkat (fitur + cara run localhost).
5. Request review jika ada tim.
6. Merge jika sudah approved.

### C. Setelah merge

```bash
git checkout main
git pull origin main
```

(Opsional) hapus branch lokal:

```bash
git branch -d work
```

---

## 4) Deploy cepat (direkomendasikan: Vercel)

1. Login [vercel.com](https://vercel.com)
2. **New Project** → import repo GitHub kamu.
3. Framework auto-detect: **Next.js**.
4. Klik **Deploy**.
5. Selesai, kamu dapat URL live.

Jika nanti ingin domain custom, sambungkan domain di settings project Vercel.

---

## 5) Troubleshooting Singkat

### `npm install` gagal (403/registry issue)

Cek registry npm:

```bash
npm config get registry
```

Harusnya:

```text
https://registry.npmjs.org/
```

Set ulang jika perlu:

```bash
npm config set registry https://registry.npmjs.org/
```

Lalu coba ulang `npm install`.

### `next: not found`

Biasanya karena dependency belum ter-install. Jalankan ulang:

```bash
npm install
```

---

## 6) Checklist sebelum share ke client

- [ ] Pastikan semua CTA mengarah ke WhatsApp/link asli.
- [ ] Ganti placeholder demo dengan screenshot/project riil.
- [ ] Tes di mobile (Chrome + Safari).
- [ ] Jalankan `npm run build` tanpa error.
- [ ] Deploy ke Vercel dan cek performa Lighthouse.
