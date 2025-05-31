/**
 * Penyimpanan Data Buku
 *
 * Modul ini berfungsi sebagai database dalam memori untuk menyimpan data buku.
 * Array books akan berisi objek dengan struktur berikut:
 * {
 *   id: string (otomatis dibuat),
 *   name: string (nama buku),
 *   year: number (tahun terbit),
 *   author: string (penulis),
 *   summary: string (ringkasan),
 *   publisher: string (penerbit),
 *   pageCount: number (jumlah halaman),
 *   readPage: number (halaman yang sudah dibaca),
 *   finished: boolean (status selesai baca),
 *   reading: boolean (status sedang dibaca),
 *   insertedAt: string (waktu ditambahkan),
 *   updatedAt: string (waktu diperbarui)
 * }
 */

const books = [];

module.exports = books;
