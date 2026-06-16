# Panduan Lengkap Pengujian Movie Watchlist API Menggunakan Postman

Panduan ini menjelaskan langkah-demi-langkah cara menguji setiap endpoint pada **Movie Watchlist API** menggunakan Postman.

Sebelum memulai, pastikan server Anda sudah berjalan dengan perintah:
```bash
npm run start
```
Server Anda akan berjalan pada URL basis: `http://localhost:9000`

---

## Konsep Penting Pengujian API di Postman

Dalam pengujian API ini, ada tiga cara mengirim data/input ke server:
1. **Request Body (JSON)**: Digunakan saat mengirim data kompleks (misal untuk menambahkan film baru pada `POST` atau memperbarui film pada `PUT`). Input dikirim melalui tab **Body** -> pilih **raw** -> ubah tipe ke **JSON**.
2. **Path Parameters (Params)**: Digunakan untuk merujuk pada resource spesifik berdasarkan ID (misal `GET /movies/:movieId`). Di Postman, variabel ditulis sebagai `{{movieId}}` di dalam URL.
3. **Query Parameters (Queries)**: Parameter opsional di belakang tanda tanya `?` pada URL untuk memfilter hasil (misal `GET /movies?finished=1`). Di Postman, ini diatur pada tab **Params**.

---

## Langkah-Langkah Pengujian (1 - 14)

### 1. Tambah Film Baru - Sukses Selesai Ditonton (POST)
* **URL:** `http://localhost:9000/movies`
* **Method:** `POST`
* **Jenis Input:** **Request Body (JSON)**
* **Konfigurasi Body (raw -> JSON):**
  ```json
  {
      "title": "Inception",
      "year": 2010,
      "director": "Christopher Nolan",
      "genre": "Sci-Fi",
      "duration": 148,
      "watchedDuration": 148,
      "watching": false
  }
  ```
* **Respon yang Diharapkan (201 Created):**
  ```json
  {
      "status": "success",
      "message": "Film berhasil ditambahkan",
      "data": {
          "movieId": "RANDOM_ID_FILM"
      }
  }
  ```
* **Catatan Penting:** Di dalam koleksi Postman yang telah disediakan, request ini memiliki skrip otomatis di tab **Tests** untuk menyimpan nilai `movieId` yang dihasilkan ke dalam variabel Postman. ID ini akan otomatis digunakan pada request nomor 8, 10, 11, dan 13.

---

### 2. Tambah Film Baru - Sukses Sedang Ditonton (POST)
* **URL:** `http://localhost:9000/movies`
* **Method:** `POST`
* **Jenis Input:** **Request Body (JSON)**
* **Konfigurasi Body (raw -> JSON):**
  ```json
  {
      "title": "Interstellar",
      "year": 2014,
      "director": "Christopher Nolan",
      "genre": "Sci-Fi",
      "duration": 169,
      "watchedDuration": 90,
      "watching": true
  }
  ```
* **Respon yang Diharapkan (201 Created):** Film berhasil disimpan, status `finished` otomatis menjadi `false` karena `watchedDuration` < `duration`.

---

### 3. Tambah Film Baru - Gagal Tanpa Judul (POST)
* **URL:** `http://localhost:9000/movies`
* **Method:** `POST`
* **Jenis Input:** **Request Body (JSON)**
* **Konfigurasi Body (raw -> JSON):**
  ```json
  {
      "year": 2020,
      "director": "Tenet",
      "genre": "Action",
      "duration": 150,
      "watchedDuration": 0,
      "watching": false
  }
  ```
  *(Perhatikan bahwa field `"title"` sengaja dihapus)*
* **Respon yang Diharapkan (400 Bad Request):**
  ```json
  {
      "status": "fail",
      "message": "Gagal menambahkan film. Mohon isi judul film"
  }
  ```

---

### 4. Tambah Film Baru - Gagal watchedDuration > duration (POST)
* **URL:** `http://localhost:9000/movies`
* **Method:** `POST`
* **Jenis Input:** **Request Body (JSON)**
* **Konfigurasi Body (raw -> JSON):**
  ```json
  {
      "title": "Tenet",
      "year": 2020,
      "director": "Christopher Nolan",
      "genre": "Action",
      "duration": 150,
      "watchedDuration": 160,
      "watching": true
  }
  ```
  *(Field `"watchedDuration"` lebih besar dari `"duration"`)*
* **Respon yang Diharapkan (400 Bad Request):**
  ```json
  {
      "status": "fail",
      "message": "Gagal menambahkan film. watchedDuration tidak boleh lebih besar dari duration"
  }
  ```

---

### 5. Ambil Semua Film (GET)
* **URL:** `http://localhost:9000/movies`
* **Method:** `GET`
* **Jenis Input:** Tidak ada (kosong)
* **Respon yang Diharapkan (200 OK):** Mengembalikan daftar seluruh film yang terdaftar dalam format ringkas (id, title, director).

---

### 6. Ambil Semua Film - Filter Selesai Ditonton (GET dengan Query Params)
* **URL:** `http://localhost:9000/movies?finished=1`
* **Method:** `GET`
* **Jenis Input:** **Query Parameter**
* **Konfigurasi Params:**
  * Key: `finished`, Value: `1` (menandakan status selesai ditonton / `finished: true`)
* **Respon yang Diharapkan (200 OK):** Hanya mengembalikan film yang sudah selesai ditonton (contoh: "Inception").

---

### 7. Ambil Statistik Watchlist (GET - Nilai Tambah)
* **URL:** `http://localhost:9000/movies/stats`
* **Method:** `GET`
* **Jenis Input:** Tidak ada
* **Respon yang Diharapkan (200 OK):**
  ```json
  {
      "status": "success",
      "data": {
          "totalMovies": 2,
          "finishedMovies": 1,
          "watchingMovies": 1,
          "totalWatchedDuration": 238,
          "averageDuration": 159
      }
  }
  ```

---

### 8. Ambil Detail Film Berdasarkan ID (GET dengan Path Params)
* **URL:** `http://localhost:9000/movies/{{movieId}}`
* **Method:** `GET`
* **Jenis Input:** **Path Parameter** (`movieId` diambil otomatis dari variabel koleksi Postman)
* **Respon yang Diharapkan (200 OK):** Mengembalikan informasi lengkap film pertama yang dibuat ("Inception").

---

### 9. Ambil Detail Film - ID Tidak Ditemukan (GET)
* **URL:** `http://localhost:9000/movies/invalid-id-12345`
* **Method:** `GET`
* **Jenis Input:** ID sengaja diisi nilai yang salah
* **Respon yang Diharapkan (404 Not Found):**
  ```json
  {
      "status": "fail",
      "message": "Film tidak ditemukan"
  }
  ```

---

### 10. Perbarui Film (PUT dengan Path Params & Body JSON)
* **URL:** `http://localhost:9000/movies/{{movieId}}`
* **Method:** `PUT`
* **Jenis Input:** Kombinasi **Path Parameter** (`movieId` di URL) dan **Request Body (JSON)**
* **Konfigurasi Body (raw -> JSON):**
  ```json
  {
      "title": "Inception (Special Edition)",
      "year": 2010,
      "director": "Christopher Nolan",
      "genre": "Sci-Fi",
      "duration": 148,
      "watchedDuration": 100,
      "watching": true
  }
  ```
* **Respon yang Diharapkan (200 OK):**
  ```json
  {
      "status": "success",
      "message": "Film berhasil diperbarui"
  }
  ```

---

### 11. Perbarui Film - Gagal Tanpa Judul (PUT)
* **URL:** `http://localhost:9000/movies/{{movieId}}`
* **Method:** `PUT`
* **Jenis Input:** **Request Body (JSON)**
* **Konfigurasi Body (raw -> JSON):**
  ```json
  {
      "year": 2010,
      "director": "Christopher Nolan",
      "genre": "Sci-Fi",
      "duration": 148,
      "watchedDuration": 100,
      "watching": true
  }
  ```
  *(Field `"title"` sengaja dikosongkan)*
* **Respon yang Diharapkan (400 Bad Request):**
  ```json
  {
      "status": "fail",
      "message": "Gagal memperbarui film. Mohon isi judul film"
  }
  ```

---

### 12. Perbarui Film - Gagal ID Tidak Ditemukan (PUT)
* **URL:** `http://localhost:9000/movies/invalid-id-12345`
* **Method:** `PUT`
* **Jenis Input:** **Request Body (JSON)** dan ID salah di URL
* **Konfigurasi Body (raw -> JSON):**
  ```json
  {
      "title": "Avatar",
      "year": 2009,
      "director": "James Cameron",
      "genre": "Sci-Fi",
      "duration": 162,
      "watchedDuration": 162,
      "watching": false
  }
  ```
* **Respon yang Diharapkan (404 Not Found):**
  ```json
  {
      "status": "fail",
      "message": "Gagal memperbarui film. Id tidak ditemukan"
  }
  ```

---

### 13. Hapus Film - Sukses (DELETE dengan Path Params)
* **URL:** `http://localhost:9000/movies/{{movieId}}`
* **Method:** `DELETE`
* **Jenis Input:** **Path Parameter** (`movieId` di URL)
* **Respon yang Diharapkan (200 OK):**
  ```json
  {
      "status": "success",
      "message": "Film berhasil dihapus"
  }
  ```

---

### 14. Hapus Film - Gagal ID Tidak Ditemukan (DELETE)
* **URL:** `http://localhost:9000/movies/invalid-id-12345`
* **Method:** `DELETE`
* **Jenis Input:** ID salah di URL
* **Respon yang Diharapkan (404 Not Found):**
  ```json
  {
      "status": "fail",
      "message": "Film gagal dihapus. Id tidak ditemukan"
  }
  ```
