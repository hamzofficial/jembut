# 📸 CARA ISI GAMBAR THUMBNAIL & VIDEO KECIL

## 📁 Lokasi File yang Perlu Diubah
File utama: `components/HeroSection.tsx`

---

## 🖼️ 1. THUMBNAIL UTAMA (gambar besar)

### Cara A — Pakai gambar dari folder lokal (REKOMENDASI)
1. Siapkan file gambar kamu (jpg/png/webp)
2. Rename file jadi `thumbnail.jpg`
3. Letakkan di folder: `public/thumbnail.jpg`
4. Di file `HeroSection.tsx`, bagian atas ada:
   ```
   const THUMBNAIL_SRC = "/thumbnail.jpg";
   ```
   → Biarkan seperti itu, sudah benar ✅

### Cara B — Pakai URL gambar dari internet
1. Copy URL gambar kamu (harus https://)
2. Di `HeroSection.tsx` ubah:
   ```
   const THUMBNAIL_SRC = "https://url-gambar-kamu.com/gambar.jpg";
   ```

---

## 🎬 2. VIDEO KECIL (5 thumbnail di bawah)

### Cara — Pakai gambar preview lokal
1. Siapkan 5 gambar preview video kamu
2. Rename jadi: `video1.jpg`, `video2.jpg`, `video3.jpg`, `video4.jpg`, `video5.jpg`
3. Letakkan semua di folder: `public/`
4. Di `HeroSection.tsx` bagian:
   ```js
   const VIDEO_PREVIEWS = [
     { src: "/video1.jpg", dur: "2:27" },
     { src: "/video2.jpg", dur: "0:28" },
     { src: "/video3.jpg", dur: "0:35" },
     { src: "/video4.jpg", dur: "0:36" },
     { src: "/video5.jpg", dur: "0:59" },
   ];
   ```
   → Ganti `dur` sesuai durasi video asli kamu
   → Ganti `src` jika nama file berbeda

### ⚠️ Jika gambar belum ada
Tidak masalah! Akan tampil warna gradien otomatis sebagai fallback.

---

## 🚀 CARA DEPLOY KE VERCEL

### Langkah 1 — Siapkan akun & tools
- Daftar/login di https://vercel.com (gratis)
- Daftar/login di https://github.com (gratis)
- Install Git di komputer: https://git-scm.com

### Langkah 2 — Upload project ke GitHub
```bash
# Buka terminal di folder project
cd WEBSTOCKHAMZ-final

# Inisialisasi git
git init
git add .
git commit -m "first commit"

# Buat repo baru di GitHub (lewat website GitHub)
# Lalu hubungkan:
git remote add origin https://github.com/USERNAME/nama-repo.git
git branch -M main
git push -u origin main
```

### Langkah 3 — Isi .env dulu (WAJIB sebelum deploy)
Isi file `.env` dengan data asli:

| Variabel | Cara Dapat |
|---|---|
| `TELEGRAM_BOT_TOKEN` | Buat bot di @BotFather di Telegram |
| `TELEGRAM_DEVELOPER_CHAT_ID` | Kirim pesan ke @userinfobot |
| `TELEGRAM_OWNER_IDS` | Sama dengan DEVELOPER_CHAT_ID |
| `API_ID` | Login ke https://my.telegram.org → API Development Tools |
| `API_HASH` | Sama seperti API_ID |
| `DATABASE_URL` | Daftar di https://neon.tech → buat DB → copy Connection String |
| `APP_URL` | Isi setelah deploy, format: https://nama-project.vercel.app |

### Langkah 4 — Deploy di Vercel
1. Buka https://vercel.com/new
2. Klik **Import Git Repository**
3. Pilih repo GitHub yang tadi dibuat
4. Klik **Environment Variables** → masukkan semua isi `.env` satu per satu
5. Klik **Deploy**
6. Tunggu sekitar 1-2 menit
7. Copy URL project (contoh: `https://nama-project.vercel.app`)
8. Kembali ke Vercel → Settings → Environment Variables → update `APP_URL` dengan URL tersebut
9. **Redeploy** (Deployments → klik titik 3 → Redeploy)

### Langkah 5 — Setup Webhook Bot Telegram
Setelah deploy berhasil, buka URL ini di browser:
```
https://nama-project.vercel.app/api/bot/setup-webhook
```
Kalau muncul `{"ok":true}` berarti bot sudah aktif ✅

---

## ❓ FAQ

**Q: Gambar tidak muncul setelah deploy?**
A: Pastikan file ada di folder `public/` dan nama file sudah benar (huruf kecil semua)

**Q: Error saat deploy?**
A: Cek semua Environment Variables sudah diisi dengan benar

**Q: DATABASE_URL dapat dari mana gratis?**
A: Daftar di https://neon.tech — gratis, langsung dapat PostgreSQL
