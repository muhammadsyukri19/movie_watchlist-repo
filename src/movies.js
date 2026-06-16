/**
 * Penyimpanan Data Film
 *
 * Modul ini berfungsi sebagai database dalam memori untuk menyimpan data film.
 * Array movies akan berisi objek dengan struktur berikut:
 * {
 *   id: string (otomatis dibuat),
 *   title: string (judul film),
 *   director: string (sutradara),
 *   year: number (tahun rilis),
 *   genre: string (genre film),
 *   duration: number (durasi total dalam menit),
 *   watchedDuration: number (durasi menonton dalam menit),
 *   finished: boolean (status selesai menonton),
 *   watching: boolean (status sedang ditonton),
 *   insertedAt: string (waktu ditambahkan),
 *   updatedAt: string (waktu diperbarui)
 * }
 */

const movies = [];

module.exports = movies;
