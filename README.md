# Portfolio Zamzam Nurahman

Situs statis dengan Astro dan Tailwind, di Firebase Hosting. Isinya diatur lewat CMS di `/admin/`.

## Mengedit konten online

1. Buat token GitHub sekali saja: **Settings → Developer settings → Fine-grained tokens → Generate new token**.
   - Repository access: hanya `Portfolio`
   - Permissions: **Contents: Read and write**
   - Beri tanggal kedaluwarsa, dan jangan bagikan token ini.
2. Buka <https://zamzamnurahman-portfolio.web.app/admin/>, pilih **Sign In Using Access Token**, lalu tempel tokennya. Token disimpan di browser itu, jadi jangan login di komputer bersama.
3. Edit, lalu **Save**. Perubahan menjadi commit di `main`, dan situs diperbarui setelah GitHub Actions selesai.

Kalau situs tidak berubah, buka tab **Actions** di GitHub. Konten yang tidak valid menghentikan build, dan versi live tetap yang lama.

Teks selalu diisi dalam dua bahasa. Mengubah slug proyek mengubah URL-nya, jadi link lama rusak.

## Mengarsipkan proyek

Buka proyeknya di CMS, nyalakan **Arsipkan proyek**, lalu simpan. Kartu dan halaman detailnya hilang dari web, tetapi datanya tetap ada. Matikan lagi untuk menampilkannya. Daftar proyek bisa disaring dengan filter **Diarsipkan**.

File proyek dan gambarnya tetap ada di repo GitHub yang publik, jadi jangan pakai arsip untuk hal rahasia.

## Mengedit konten di komputer sendiri

1. `npm install`, lalu `npm run dev`.
2. Buka <http://localhost:4321/admin/> di Chrome atau Edge, pilih **Work with Local Repository**, lalu pilih folder proyek ini.
3. Hasil simpanan langsung mengubah file. Commit dan push sendiri kalau sudah cocok.

Jalankan `git pull` dulu kalau sebelumnya mengedit online.

## Letak file

- `src/content/projects/`: satu file per proyek; nama file menjadi URL
- `src/content/site/`: profil, pengalaman, teknologi, teks situs, dan pengaturan
- `public/admin/config.yml`: isian di CMS
- `src/content.config.ts`: aturan validasi. Kalau menambah isian, ubah kedua file ini.
- `src/pages/admin/index.astro`: versi Sveltia CMS yang dipakai
