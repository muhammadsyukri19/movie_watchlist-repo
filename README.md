# Bookshelf API

API sederhana untuk manajemen buku menggunakan Hapi Framework. Proyek ini dibuat untuk memenuhi submission kelas Back-End di Dicoding.

## Fitur Utama

- ✅ Menambahkan buku baru
- ✅ Menampilkan seluruh buku
- ✅ Menampilkan detail buku
- ✅ Mengubah data buku
- ✅ Menghapus buku
- ✅ Filter buku berdasarkan:
  - Nama buku
  - Status sedang dibaca
  - Status selesai dibaca

## Persyaratan Sistem

- Node.js (versi LTS 18.13.0 atau lebih baru)
- npm (Node Package Manager)
- Port 9000 harus tersedia

## Cara Instalasi

1. Clone repositori ini ke komputer Anda
2. Buka terminal dan masuk ke direktori proyek
3. Install semua dependensi yang diperlukan:
```bash
npm install
```

## Cara Penggunaan

1. Jalankan server dalam mode production:
```bash
npm run start
```

2. Untuk pengembangan (dengan fitur auto-reload):
```bash
npm run start-dev
```

3. Periksa kualitas kode dengan ESLint:
```bash
npm run lint
```

Server akan berjalan di `http://localhost:9000`

## Dokumentasi API

### 1. Menambahkan Buku Baru
- **URL** : `/books`
- **Method** : `POST`
- **Request Body** :
```json
{
    "name": "string",
    "year": "number",
    "author": "string",
    "summary": "string",
    "publisher": "string",
    "pageCount": "number",
    "readPage": "number",
    "reading": "boolean"
}
```

### 2. Mendapatkan Seluruh Buku
- **URL** : `/books`
- **Method** : `GET`
- **Query Parameters** (opsional):
  - `name` : Filter berdasarkan nama buku
  - `reading` : Filter buku yang sedang dibaca (0/1)
  - `finished` : Filter buku yang sudah selesai (0/1)

### 3. Mendapatkan Detail Buku
- **URL** : `/books/{bookId}`
- **Method** : `GET`

### 4. Mengubah Data Buku
- **URL** : `/books/{bookId}`
- **Method** : `PUT`
- **Request Body** : (sama seperti menambahkan buku)

### 5. Menghapus Buku
- **URL** : `/books/{bookId}`
- **Method** : `DELETE`

## Struktur Proyek

```
bookshelf-api/
├── src/
│   ├── server.js    # Konfigurasi dan inisialisasi server
│   ├── routes.js    # Definisi rute API
│   ├── handler.js   # Fungsi handler untuk setiap endpoint
│   └── books.js     # Penyimpanan data buku dalam memori
├── .eslintrc.json   # Konfigurasi ESLint
├── package.json     # Konfigurasi proyek dan dependensi
└── README.md        # Dokumentasi proyek
```

## Aturan Validasi

1. **Nama Buku**
   - Wajib diisi
   - Tidak boleh kosong

2. **Halaman Baca (readPage)**
   - Tidak boleh lebih besar dari jumlah halaman (pageCount)
   - Jika lebih besar, permintaan akan gagal

3. **ID Buku**
   - Harus valid untuk operasi GET, PUT, dan DELETE
   - Jika tidak ditemukan, permintaan akan gagal

## Format Response

### Response Sukses
```json
{
    "status": "success",
    "message": "Pesan sukses",
    "data": {
        // Data yang diminta
    }
}
```

### Response Gagal
```json
{
    "status": "fail",
    "message": "Pesan error yang menjelaskan kenapa permintaan gagal"
}
```

## Dependensi Utama

- **@hapi/hapi**: Framework HTTP untuk Node.js
- **nanoid**: Pembuat ID unik
- **nodemon**: (dev) Auto-reload untuk pengembangan
- **eslint**: (dev) Penjaga kualitas kode

## Catatan Penting

- Server berjalan di port 9000 (wajib untuk submission)
- Data disimpan dalam memori (akan hilang jika server di-restart)
- Menggunakan ESLint dengan konfigurasi Airbnb-base
- CORS diaktifkan untuk semua origin 