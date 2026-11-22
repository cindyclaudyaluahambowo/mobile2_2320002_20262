# Tugas AI Agent: Finalisasi & Push Git Pengumpulan Modul 11

Bertindaklah sebagai Senior DevOps & Full-Stack Engineer. Saya sudah mengerjakan dan sempat melakukan commit Modul 11 kemarin, namun sekarang ada ketentuan pengumpulan terbaru dari dosen yang harus dipenuhi dengan persis sebelum deadline malam ini (23.59 WIB).

Lakukan pengecekan dan eksekusi langkah-langkah berikut secara berurutan pada dua proyek saya (**Mobile React Native Expo** dan **Backend Laravel 13**).

---

## Ketentuan Wajib dari Dosen
1. Proyek Mobile (React Native Expo) sampai Modul 11 di-push ke repository GitHub Mobile yang sudah ada sebelumnya.
2. Proyek Backend Laravel 13 (`CindyClaudyaAppApi`) wajib di-push ke **repository GitHub baru** dengan nama: `Laravel-NOBP-20261`.
3. Pesan commit terakhir pada kedua repository **wajib** bertuliskan persis: `"Tugas Sampai Modul 11"`.
4. Di dalam folder screenshot yang sudah dibuat sebelumnya pada proyek Mobile (misal: `screenshots/` atau `hasil_screenshot/`), wajib ada subfolder baru bernama **`Modul 11`** untuk menampung screenshot hasil Modul 11.

---

## Langkah 1: Audit Struktur Folder & Screenshot (Proyek Mobile)
1. Periksa direktori utama proyek Mobile (`CindyClaudyaApp`).
2. Cari folder screenshot yang sudah ada dari Modul 10 (misalnya `screenshots` atau `hasil_screenshot`).
3. Pastikan di dalam folder tersebut terdapat subfolder bernama **`Modul 11`** (perhatikan huruf besar/kecil dan spasi).
   - Jika belum ada, buatkan foldernya.
   - Jika file screenshot Modul 11 masih tercecer di luar, bantu pindahkan atau beri tahu saya file mana saja yang perlu saya masukkan ke folder `Modul 11` sebelum push.

---

## Langkah 2: Cek Status & Rapikan Commit Proyek Mobile
1. Jalankan `git status` dan `git log -n 3 --oneline` di folder proyek Mobile.
2. Periksa apakah commit terakhir sudah menggunakan pesan persis `"Tugas Sampai Modul 11"`.
3. Setelah folder screenshot `Modul 11` dipastikan sudah terisi dan siap:
   - Jalankan `git add .`
   - Jika ada perubahan baru (misal penambahan screenshot `Modul 11`), lakukan commit dengan perintah:
     ```bash
     git commit -m "Tugas Sampai Modul 11"
     ```
   - Jika tidak ada perubahan file baru tetapi pesan commit sebelumnya belum bertuliskan `"Tugas Sampai Modul 11"`, buat commit kosong atau perbarui pesan commit dengan aman:
     ```bash
     git commit --allow-empty -m "Tugas Sampai Modul 11"
     ```
   - Lakukan `git push` ke branch utama repository Mobile.

---

## Langkah 3: Inisialisasi & Push Repository Baru Backend Laravel (`Laravel-NOBP-20261`)
1. Pindah ke direktori Backend Laravel (`CindyClaudyaAppApi`).
2. Pastikan file `.gitignore` bawaan Laravel ada dan mengabaikan `/vendor`, `.env`, dan `/node_modules` agar tidak ikut ter-push ke GitHub.
3. Pastikan proyek Laravel ini **bukan** subfolder di dalam proyek Mobile (berdiri sendiri).
4. **Tanyakan kepada saya terlebih dahulu** URL repository GitHub baru yang sudah saya buat (format: `https://github.com/<USERNAME>/Laravel-<NOBP>-20261.git`, pastikan visibilitas Public).
5. Setelah saya berikan URL-nya, jalankan rangkaian perintah berikut:
   ```bash
   git init
   git add .
   git commit -m "Tugas Sampai Modul 11"
   git branch -M main
   git remote add origin <URL_REPO_LARAVEL_SAYA>
   git push -u origin main
   ```
   *(Catatan: Jika `git init` atau `remote origin` sebelumnya sudah ada, sesuaikan dengan `git remote set-url origin <URL_REPO_LARAVEL_SAYA>`).*

---

## Langkah 4: Verifikasi Akhir
Setelah kedua repository selesai di-push, tampilkan ringkasan pengecekan kepada saya berupa:
- [ ] Status folder `screenshots/Modul 11` (ada & berisi file gambar).
- [ ] Hasil `git log -n 1` proyek Mobile (memastikan pesan commit `"Tugas Sampai Modul 11"` dan status sudah di-push).
- [ ] Hasil `git log -n 1` dan `git remote -v` proyek Laravel (memastikan mengarah ke `Laravel-NOBP-20261`, pesan commit `"Tugas Sampai Modul 11"`, dan status sudah di-push).

Mulai dari **Langkah 1** sekarang dan beri tahu saya jika ada input (seperti URL GitHub atau file screenshot) yang perlu saya siapkan.