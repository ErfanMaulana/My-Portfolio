# Design Brief

## 1. Arah Visual

Gunakan gaya minimalis, modern, profesional, dan personal. Visual harus memberikan kesan seorang developer yang rapi, kreatif, dan dapat dipercaya tanpa terlalu ramai.

## 2. Referensi Visual

Gunakan gambar referensi yang dibagikan pengguna sebagai acuan utama komposisi dan nuansa visual, bukan untuk menyalin konten atau identitasnya. Adaptasikan elemen berikut untuk portofolio Erfan:

- Hero terang dengan tipografi nama yang sangat besar, navigasi ringkas, dan foto profil sebagai fokus visual.
- Section profil yang lapang dengan kombinasi teks dan foto.
- Skills ditampilkan dalam card sederhana, lalu proyek ditonjolkan dalam section gelap dengan grid thumbnail.
- Section lanjutan seperti testimoni dan FAQ hanya digunakan jika tersedia konten yang relevan; jangan mengarang isinya.
- Penutup dengan CTA yang kuat dan footer ringkas.
- Pertahankan kontras terang-gelap dan aksen kuning dari referensi secara secukupnya, sambil menjaga keterbacaan dan kesan profesional.

## 3. Konsep Layout

- Satu halaman dengan navigasi berbasis anchor.
- Lebar konten dibatasi agar teks tetap mudah dibaca.
- Section memiliki jarak vertikal yang konsisten.
- Hero menjadi fokus utama saat halaman pertama dibuka.
- Timeline atau card digunakan untuk pengalaman dan pendidikan.
- Project card menjadi elemen visual utama setelah section profile.

## 4. Rekomendasi Warna

Ikuti komposisi gambar referensi dengan latar terang, hero bernuansa biru lembut, dan section proyek gelap. Gunakan sistem deep navy berikut agar kontras tetap terjaga:

- Canvas: `#FFFFFF` atau `#F8FAFC`
- Surface sekunder: `#F1F5F9`
- Section proyek dan footer: `#071329`
- Aksen utama: `#0F274C`
- Aksen interaktif: `#1D4ED8` atau `#1E3A8A`
- Teks utama: `#071329`
- Teks sekunder: `#475569`
- Border: `#DCE4EF`

Warna dapat disesuaikan setelah foto atau identitas personal tersedia.

## 5. Tipografi

- Font utama: Geist atau Inter.
- Heading: tebal, ukuran besar, dan memiliki hierarchy yang jelas.
- Body text: ukuran nyaman dibaca dengan line-height longgar.
- Gunakan maksimal dua jenis font.
- Hindari penggunaan terlalu banyak warna pada teks.

## 6. Komponen Utama

### Navbar

- Nama atau logo singkat di sisi kiri.
- Link About, Experience, Skills, Projects, dan Contact.
- Tombol CV atau theme toggle jika diperlukan.
- Pada mobile, gunakan menu yang sederhana.

### Hero

- Eyebrow text seperti “Hello, I am”.
- Nama besar dan peran utama.
- Deskripsi maksimal dua atau tiga kalimat.
- CTA utama: “View Projects”.
- CTA sekunder: “Download CV”.
- Tambahkan visual personal yang tidak mengganggu hierarki teks.

### Experience dan Education

- Gunakan timeline atau card yang konsisten.
- Tampilkan periode dengan jelas.
- Gunakan bullet point untuk pencapaian atau tanggung jawab.
- Prioritaskan hasil dan kontribusi, bukan hanya daftar tugas.

### Skills

- Kelompokkan skills berdasarkan kategori.
- Gunakan badge atau daftar sederhana.
- Hindari progress bar yang memberikan ukuran kemampuan secara tidak akurat.

### Projects

- Gunakan grid responsive.
- Setiap card berisi thumbnail, nama proyek, ringkasan, tech stack, dan link.
- Tampilkan tiga sampai enam proyek terbaik saja.

### Contact

- Gunakan headline yang mengundang interaksi.
- Tampilkan email sebagai kontak utama.
- Sediakan link GitHub dan LinkedIn.
- Form kontak hanya digunakan jika memang dibutuhkan.

## 7. Animasi dan Interaksi

- Gunakan animasi masuk viewport secara halus.
- Gunakan durasi pendek dan easing yang natural.
- Berikan hover state pada tombol, link, dan project card.
- Hindari animasi berlebihan atau yang mengganggu pembacaan.
- Hormati preferensi `prefers-reduced-motion`.

## 8. Responsiveness

### Mobile

- Satu kolom.
- Navbar berubah menjadi menu compact.
- Heading hero diperkecil tetapi tetap dominan.
- Project card ditampilkan satu per baris.

### Tablet

- Gunakan grid dua kolom jika ruang mencukupi.
- Pertahankan padding dan ukuran teks yang nyaman.

### Desktop

- Gunakan container dengan lebar terbatas.
- Experience dan project dapat menggunakan layout dua atau tiga kolom.
- Manfaatkan ruang kosong untuk menjaga tampilan tetap elegan.

## 9. Accessibility

- Gunakan semantic HTML.
- Semua gambar memiliki alt text yang bermakna.
- Pastikan kontras warna cukup.
- Semua elemen interaktif dapat digunakan dengan keyboard.
- Gunakan focus state yang terlihat.
- Jangan menyampaikan informasi hanya melalui warna.

## 10. Acceptance Checklist

- Tampilan terlihat baik pada mobile dan desktop.
- Hierarki heading konsisten.
- CTA utama mudah ditemukan.
- Tidak ada teks yang terlalu kecil atau sulit dibaca.
- Hover, focus, dan active state tersedia.
- Animasi tidak mengganggu pengguna.

