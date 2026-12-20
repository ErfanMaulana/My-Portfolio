# Product Requirements Document

## 1. Ringkasan

Website ini adalah portofolio personal untuk memperkenalkan profil, latar belakang pendidikan, pengalaman magang, skills, dan proyek kepada recruiter, perusahaan, serta calon kolaborator.

Website harus terlihat profesional, modern, responsif, dan mudah diakses melalui desktop maupun perangkat mobile.

## 2. Tujuan

- Menampilkan identitas dan keahlian secara singkat dan jelas.
- Menunjukkan pengalaman magang, pengalaman lainnya, dan proyek yang pernah dikerjakan.
- Memudahkan recruiter atau pengunjung menghubungi pemilik portofolio.
- Menjadi personal branding yang dapat dibagikan melalui satu URL.

## 3. Target Pengunjung

- Recruiter dan hiring manager.
- Perusahaan yang mencari kandidat magang atau junior.
- Developer, designer, dan calon kolaborator.
- Teman atau komunitas profesional.

## 4. Ruang Lingkup V1

### Wajib

- Landing page satu halaman.
- Section Hero.
- Section About Me.
- Section Education.
- Section Experience.
- Section Skills.
- Section Projects.
- Section Contact.
- Navigasi anchor dengan smooth scrolling.
- Tampilan responsif untuk mobile, tablet, dan desktop.
- Link ke GitHub, LinkedIn, email, dan CV.
- Metadata dasar untuk SEO dan social sharing.

### Opsional

- Dark mode atau theme toggle.
- Animasi saat section masuk viewport.
- Filter kategori proyek.
- Form kontak yang terhubung ke layanan eksternal.
- Halaman detail untuk setiap proyek.

### Di luar ruang lingkup V1

- CMS atau dashboard admin.
- Sistem autentikasi.
- Database remote; data proyek menggunakan SQLite lokal sementara.
- Blog lengkap.
- Multibahasa.

## 5. Struktur Halaman

### Hero

Menampilkan nama, peran atau bidang utama, deskripsi singkat, foto atau visual personal, serta tombol untuk melihat proyek dan mengunduh CV.

### About Me

Menjelaskan siapa pemilik website, minat utama, cara bekerja, dan arah karier.

### Education

Menampilkan institusi pendidikan, program studi, periode, dan informasi relevan lainnya.

### Experience

Menampilkan pengalaman magang atau pekerjaan dalam format timeline atau card, termasuk posisi, perusahaan, periode, dan kontribusi utama.

### Skills

Mengelompokkan skills berdasarkan kategori, misalnya frontend, backend, tools, database, dan soft skills.

### Projects

Menampilkan proyek terpilih dengan deskripsi, teknologi yang digunakan, peran, screenshot, serta link demo dan repository.

### Contact

Menampilkan ajakan untuk terhubung dan informasi kontak utama.

## 6. Kebutuhan Fungsional

- Pengunjung dapat berpindah ke setiap section melalui navigasi.
- Link eksternal terbuka pada URL yang benar.
- Tombol CV mengarah ke file CV yang dapat diunduh.
- Semua informasi utama dapat dibaca tanpa JavaScript yang kompleks.
- Gambar memiliki alt text.
- Navigasi tetap mudah digunakan pada layar kecil.

## 7. Kebutuhan Nonfungsional

- Dibangun dengan Next.js dan TypeScript.
- Menggunakan Tailwind CSS untuk styling.
- Dioptimalkan untuk deployment di Vercel.
- Memiliki performa loading yang baik.
- Memiliki kontras warna dan fokus keyboard yang memadai.
- Tidak menggunakan data sensitif atau credential di repository.

## 8. Kriteria Selesai

- Seluruh section V1 tersedia dan berisi konten nyata.
- Layout tidak rusak pada mobile, tablet, dan desktop.
- Semua tombol dan link utama berfungsi.
- Tidak ada error TypeScript atau lint.
- Metadata halaman sudah diatur.
- Website dapat di-build dan di-deploy ke Vercel.

## 9. Keputusan Awal

- Framework: Next.js.
- Bahasa: TypeScript.
- Styling: Tailwind CSS.
- Database sementara: SQLite lokal untuk data proyek.
- Komponen: shadcn/ui jika diperlukan.
- Animasi: Framer Motion jika animasi dibutuhkan.
- Hosting: Vercel.

