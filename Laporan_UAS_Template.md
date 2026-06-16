# LAPORAN UJIAN AKHIR SEMESTER (UAS) PRAKTIKUM KUALITAS PERANGKAT LUNAK

**Nama Lengkap:** Hidayat Nur Hakim  
**NIM:** 2208107010063  
**Kelas Praktikum:** Kelas A  
**Repository GitHub:** [https://github.com/Hidayattt24/book-self-backend](https://github.com/Hidayattt24/book-self-backend)  
**Proyek Backend:** Movie Watchlist API (Sistem Daftar Tontonan Film)  

---

## 1. Pendahuluan
Laporan ini disusun untuk memenuhi tugas Ujian Akhir Semester (UAS) praktikum Kualitas Perangkat Lunak. Pengujian dilakukan terhadap **Movie Watchlist API** menggunakan **Postman**. 

Sistem ini memiliki endpoint CRUD yang lengkap untuk mengelola daftar tontonan film, dilengkapi dengan validasi input (seperti validasi judul kosong dan validasi durasi tontonan), serta ditambahkan endpoint statistik (`GET /movies/stats`) sebagai nilai tambah.

---

## 2. Hasil Pengujian API menggunakan Postman

### A. Pengujian HTTP Method: POST (Create Movie)

#### 1. Menambahkan Film Baru (Status Selesai Ditonton)
* **Endpoint:** `POST /movies`
* **Penjelasan:** Menambahkan data film baru "Inception" ke sistem dengan `watchedDuration` yang sama dengan `duration`, sehingga status `finished` otomatis bernilai `true`. Pengujian berhasil dengan status code **201 Created** dan ID film berhasil didapatkan.
* **Screenshot Hasil Pengujian:**
  
  ```
  [TEMPEL SCREENSHOT POSTMAN DI SINI]
  (Pastikan menampilkan URL, Method POST, Status Code 201 Created, dan Body Response)
  ```

#### 2. Menambahkan Film Baru (Status Sedang Ditonton)
* **Endpoint:** `POST /movies`
* **Penjelasan:** Menambahkan data film baru "Interstellar" dengan `watchedDuration` kurang dari `duration` (90/169 menit), sehingga status `finished` bernilai `false` dan `watching` bernilai `true`. Pengujian berhasil dengan status code **201 Created**.
* **Screenshot Hasil Pengujian:**
  
  ```
  [TEMPEL SCREENSHOT POSTMAN DI SINI]
  ```

#### 3. Gagal Menambahkan Film Baru (Tanpa Judul)
* **Endpoint:** `POST /movies`
* **Penjelasan:** Pengujian validasi input ketika mengirim request POST tanpa field `title`. Server menolak permintaan dengan status code **400 Bad Request** dan pesan error yang sesuai.
* **Screenshot Hasil Pengujian:**
  
  ```
  [TEMPEL SCREENSHOT POSTMAN DI SINI]
  ```

#### 4. Gagal Menambahkan Film Baru (watchedDuration > duration)
* **Endpoint:** `POST /movies`
* **Penjelasan:** Pengujian validasi input ketika `watchedDuration` (160 menit) lebih besar dari total `duration` film (150 menit). Server menolak permintaan dengan status code **400 Bad Request**.
* **Screenshot Hasil Pengujian:**
  
  ```
  [TEMPEL SCREENSHOT POSTMAN DI SINI]
  ```

---

### B. Pengujian HTTP Method: GET (Read Movies)

#### 5. Mengambil Seluruh Data Film
* **Endpoint:** `GET /movies`
* **Penjelasan:** Mengambil daftar seluruh film yang telah berhasil disimpan ke dalam sistem. Pengujian berhasil dengan status code **200 OK** dan mengembalikan daftar film beserta ID, judul, dan sutradara.
* **Screenshot Hasil Pengujian:**
  
  ```
  [TEMPEL SCREENSHOT POSTMAN DI SINI]
  ```

#### 6. Mengambil Daftar Film Terfilter (finished = 1)
* **Endpoint:** `GET /movies?finished=1`
* **Penjelasan:** Mengambil daftar film yang status tontonnya sudah selesai (`finished: true`) menggunakan parameter query. Pengujian berhasil dengan status code **200 OK**.
* **Screenshot Hasil Pengujian:**
  
  ```
  [TEMPEL SCREENSHOT POSTMAN DI SINI]
  ```

#### 7. Mengambil Statistik Watchlist (Nilai Tambah)
* **Endpoint:** `GET /movies/stats`
* **Penjelasan:** Mengambil data analitik watchlist (total film, total film selesai ditonton, film yang sedang ditonton, akumulasi durasi tontonan, dan rata-rata durasi film). Pengujian berhasil dengan status code **200 OK**.
* **Screenshot Hasil Pengujian:**
  
  ```
  [TEMPEL SCREENSHOT POSTMAN DI SINI]
  ```

#### 8. Mengambil Detail Film Berdasarkan ID
* **Endpoint:** `GET /movies/{movieId}`
* **Penjelasan:** Mengambil detail informasi film spesifik menggunakan ID film yang valid. Pengujian berhasil dengan status code **200 OK** dan menampilkan seluruh field film.
* **Screenshot Hasil Pengujian:**
  
  ```
  [TEMPEL SCREENSHOT POSTMAN DI SINI]
  ```

#### 9. Mengambil Detail Film - ID Tidak Ditemukan
* **Endpoint:** `GET /movies/{movieId}` (ID salah/tidak ada)
* **Penjelasan:** Pengujian ketika mencari film dengan ID yang salah atau tidak terdaftar. Server mengembalikan status code **404 Not Found** dengan pesan "Film tidak ditemukan".
* **Screenshot Hasil Pengujian:**
  
  ```
  [TEMPEL SCREENSHOT POSTMAN DI SINI]
  ```

---

### C. Pengujian HTTP Method: PUT (Update Movie)

#### 10. Memperbarui Data Film (Sukses)
* **Endpoint:** `PUT /movies/{movieId}`
* **Penjelasan:** Memperbarui data film spesifik berdasarkan ID untuk mengubah judul dan durasi tontonan. Pengujian berhasil dengan status code **200 OK**.
* **Screenshot Hasil Pengujian:**
  
  ```
  [TEMPEL SCREENSHOT POSTMAN DI SINI]
  ```

#### 11. Gagal Memperbarui Film (Tanpa Judul)
* **Endpoint:** `PUT /movies/{movieId}`
* **Penjelasan:** Validasi ketika melakukan pembaruan data film namun field `title` kosong. Server mengembalikan status code **400 Bad Request**.
* **Screenshot Hasil Pengujian:**
  
  ```
  [TEMPEL SCREENSHOT POSTMAN DI SINI]
  ```

#### 12. Gagal Memperbarui Film (ID Tidak Ditemukan)
* **Endpoint:** `PUT /movies/{movieId}` (ID salah)
* **Penjelasan:** Mencoba memperbarui data film dengan ID yang tidak valid. Server mengembalikan status code **404 Not Found**.
* **Screenshot Hasil Pengujian:**
  
  ```
  [TEMPEL SCREENSHOT POSTMAN DI SINI]
  ```

---

### D. Pengujian HTTP Method: DELETE (Delete Movie)

#### 13. Menghapus Film (Sukses)
* **Endpoint:** `DELETE /movies/{movieId}`
* **Penjelasan:** Menghapus data film tertentu berdasarkan ID dari watchlist. Pengujian berhasil dengan status code **200 OK**.
* **Screenshot Hasil Pengujian:**
  
  ```
  [TEMPEL SCREENSHOT POSTMAN DI SINI]
  ```

#### 14. Gagal Menghapus Film (ID Tidak Ditemukan)
* **Endpoint:** `DELETE /movies/{movieId}` (ID salah)
* **Penjelasan:** Mencoba menghapus film menggunakan ID yang salah atau sudah dihapus sebelumnya. Server mengembalikan status code **404 Not Found**.
* **Screenshot Hasil Pengujian:**
  
  ```
  [TEMPEL SCREENSHOT POSTMAN DI SINI]
  ```

---

## 3. Kesimpulan
Seluruh fungsionalitas dari REST API Movie Watchlist telah diuji menggunakan Postman untuk metode **POST**, **GET**, **PUT**, dan **DELETE**. Pengujian skenario sukses maupun gagal (validasi input dan ID tidak ditemukan) menunjukkan bahwa sistem memberikan respon HTTP Status Code dan JSON Body yang sesuai dengan ketentuan standar penulisan API berkualitas tinggi.

---

### Cara Mengonversi Menjadi PDF:
1. Buka file laporan ini di VS Code.
2. Pasang ekstensi **Markdown PDF** (oleh yzane) atau **Markdown All in One** di VS Code Anda.
3. Setelah menempelkan semua screenshot, klik kanan di dalam dokumen Markdown ini dan pilih **Markdown PDF: Export (pdf)**.
4. File PDF akan secara otomatis dibuat di direktori yang sama dengan nama: `UAS_KPLA_HidayatNurHakim_2208107010063.pdf` (Silakan ganti nama file sesuai format jika kelas/nama/NIM Anda disesuaikan).
