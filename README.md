# 📚 NovelEntity Visualizer (Chrome Extension)

**NovelEntity Visualizer** adalah ekstensi Google Chrome pintar yang berfungsi sebagai pemindai konten otomatis (*automated text scanner*) dan pendeteksi *lore/entity* visual untuk platform bacaan online. Ekstensi ini sangat membantu pembaca *Light Novel, Manga, Manhwa,* maupun *Manhua* untuk mengingat kembali informasi karakter, pusaka/benda, atau lokasi fiksi hanya dengan mengarahkan kursor (*hover*) pada kata kunci yang muncul di teks cerita.

---

## ✨ Fitur Utama

* **Dropdown Pemilihan Konten Dinamis:** Pengguna dapat memilih konteks novel/komik yang sedang dibaca langsung melalui menu pop-up ekstensi. Daftar ini ditarik secara dinamis dari API server.
* **Identifikasi Tipe Konten Visual:** Dilengkapi dengan badge otomatis dan emoji penanda format bacaan seperti:
    * 🇰🇷 `[MANHWA]` (Korean Webtoon)
    * 🇯🇵 `[MANGA]` (Japanese Comic)
    * 🇨🇳 `[MANHUA]` (Chinese Comic)
    * 📝 `[NOVEL]` (Standard Text / Light Novel)
* **Multi-Bahasa (Localization):** Mendukung pengubahan bahasa pop-up deskripsi (*English* & *Indonesia*) secara instan lewat memori lokal browser.
* **Pop-up Visual Lore Mewah:** Ketika kursor diarahkan ke nama karakter/item yang terdaftar, pop-up akan muncul menampilkan:
    * Foto/Gambar Entitas (Mendukung fallback avatar siluet berdasarkan gender).
    * Nama Utama & Nama Alias (*Display Aliases*).
    * Badge Gender (♂ Male / ♀ Female) & Tipe Entitas.
    * Deskripsi ringkas yang telah dilokalisasi.
* **Anti Browser Cache:** Dilengkapi dengan fitur `no-store` fetch untuk memastikan ekstensi selalu mendapatkan data kata kunci paling segar sesaat setelah Admin melakukan *update* di database.

---

## 🏗️ Struktur Berkas Proyek

```text
├── manifest.json         # Manifest Ekstensi V3 (Konfigurasi Utama Chrome)
├── popup.html            # Tampilan Menu UI Pop-up Ekstensi (Catppuccin Dark Theme)
├── popup.js              # Otak logika Dropdown API & Penyimpanan Memori Lokal
├── content.js            # Content Script (Injeksi otomatis pemindai teks pada halaman web)
├── styles.css            # Desain layout Pop-up visual lore pada halaman web
├── icon-16.png           # Ikon Ekstensi Browser (16x16)
├── icon-48.png           # Ikon Ekstensi Browser (48x48)
├── icon-128.png          # Ikon Ekstensi Browser (128x128)
├── avatar-male.png       # Siluet Default Karakter Pria (Aset Web Accessible)
├── avatar-female.png     # Siluet Default Karakter Wanita (Aset Web Accessible)
└── avatar-default.png    # Siluet Default Objek/Tempat (Aset Web Accessible)
```

### 📦 Cara Menginstal Manual Menggunakan Berkas ZIP

Jika kamu mendapatkan ekstensi ini dalam bentuk arsip berkas (`.zip`), berikut adalah langkah-langkah mudah untuk memasangnya di browser Google Chrome:

#### Langkah 1: Ekstrak Berkas ZIP
1. Cari berkas ZIP ekstensi yang sudah kamu unduh (misalnya: `novel-entity-visualizer.zip`).
2. Klik kanan pada berkas tersebut, lalu pilih **Extract All...** atau **Extract Here** menggunakan aplikasi pengekstrak (seperti WinRAR, 7-Zip, atau bawaan Windows/Mac).
3. Pastikan hasil ekstraknya menghasilkan satu folder utuh yang di dalamnya berisi berkas `manifest.json`, `content.js`, dan berkas ekstensi lainnya.

#### Langkah 2: Buka Menu Ekstensi di Google Chrome
1. Buka browser **Google Chrome** di komputer kamu.
2. Klik ikon **Tiga Titik** di pojok kanan atas browser, lalu arahkan kursor ke menu **Extensions** (Ekstensi) dan pilih **Manage Extensions** (Kelola Ekstensi).
3. *Atau cara cepatnya:* Ketik atau salin alamat URL berikut pada kolom address bar browser lalu tekan Enter:
   ```text
   chrome://extensions/
   ```

#### Langkah 3: Aktifkan Developer Mode
1. Perhatikan pojok kanan atas halaman ekstensi tersebut.
2. Cari tombol sakelar (toggle) bernama Developer mode (Mode pengembang).
3. Klik sakelar tersebut hingga posisinya menjadi Aktif (On). Setelah aktif, menu baru akan muncul di sisi kiri atas halaman.

#### Langkah 4: Muat Folder Ekstensi
1. Klik tombol Load unpacked (Muat ekstensi tidak dikemas) yang muncul di pojok kiri atas halaman.
2. Jendela penjelajah berkas (File Explorer) akan terbuka. Cari dan pilih folder hasil ekstrak berkas ZIP yang sudah kamu lakukan pada Langkah 1 tadi.
3. Klik tombol Select Folder (Pilih Folder).

#### Langkah 5: Pasang Pin pada Toolbar (Selesai!)
1. Ekstensi NovelEntity Visualizer kini sudah resmi terpasang di browser kamu!
2. Agar mudah digunakan saat membaca, klik ikon Puzzle 🧩 di pojok kanan atas toolbar Chrome kamu.
3. Cari nama ekstensi NovelEntity Visualizer, lalu klik ikon Pin 📌 di sebelahnya agar menu pop-up ekstensi selalu muncul di toolbar utama browser.