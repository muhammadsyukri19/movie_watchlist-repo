/**
 * Handler untuk Movie Watchlist API (Express.js)
 *
 * Modul ini berisi semua fungsi handler untuk endpoint Movie Watchlist API.
 * Setiap handler diimplementasikan dengan parameter req dan res standard Express.
 */

const { nanoid } = require("nanoid");
const movies = require("./movies");

/**
 * Handler untuk menambahkan film baru
 * POST /movies
 *
 * Aturan Validasi:
 * 1. Judul film (title) tidak boleh kosong
 * 2. watchedDuration tidak boleh lebih besar dari duration
 */
const addMovieHandler = (req, res) => {
  const {
    title,
    year,
    director,
    genre,
    duration,
    watchedDuration,
    watching,
  } = req.body;

  if (!title) {
    return res.status(400).json({
      status: "fail",
      message: "Gagal menambahkan film. Mohon isi judul film",
    });
  }

  if (watchedDuration > duration) {
    return res.status(400).json({
      status: "fail",
      message:
        "Gagal menambahkan film. watchedDuration tidak boleh lebih besar dari duration",
    });
  }

  const id = nanoid();
  const finished = duration === watchedDuration;
  const insertedAt = new Date().toISOString();
  const updatedAt = insertedAt;

  const newMovie = {
    id,
    title,
    year,
    director,
    genre,
    duration,
    watchedDuration,
    finished,
    watching,
    insertedAt,
    updatedAt,
  };

  movies.push(newMovie);

  const isSuccess = movies.filter((movie) => movie.id === id).length > 0;

  if (isSuccess) {
    return res.status(201).json({
      status: "success",
      message: "Film berhasil ditambahkan",
      data: {
        movieId: id,
      },
    });
  }

  return res.status(500).json({
    status: "fail",
    message: "Film gagal ditambahkan",
  });
};

/**
 * Handler untuk mendapatkan semua film
 * GET /movies
 *
 * Parameter Query:
 * - title: Filter berdasarkan judul film (tidak case sensitive)
 * - watching: Filter berdasarkan status sedang ditonton (0 atau 1)
 * - finished: Filter berdasarkan status selesai ditonton (0 atau 1)
 */
const getAllMoviesHandler = (req, res) => {
  const { title, watching, finished } = req.query;

  let filteredMovies = movies;

  if (title) {
    filteredMovies = filteredMovies.filter((movie) =>
      movie.title.toLowerCase().includes(title.toLowerCase()),
    );
  }

  if (watching !== undefined) {
    filteredMovies = filteredMovies.filter(
      (movie) => movie.watching === (watching === "1"),
    );
  }

  if (finished !== undefined) {
    filteredMovies = filteredMovies.filter(
      (movie) => movie.finished === (finished === "1"),
    );
  }

  return res.status(200).json({
    status: "success",
    data: {
      movies: filteredMovies.map((movie) => ({
        id: movie.id,
        title: movie.title,
        director: movie.director,
      })),
    },
  });
};

/**
 * Handler untuk mendapatkan detail film berdasarkan ID
 * GET /movies/{movieId}
 */
const getMovieByIdHandler = (req, res) => {
  const { movieId } = req.params;

  const movie = movies.filter((n) => n.id === movieId)[0];

  if (movie !== undefined) {
    return res.status(200).json({
      status: "success",
      data: {
        movie,
      },
    });
  }

  return res.status(404).json({
    status: "fail",
    message: "Film tidak ditemukan",
  });
};

/**
 * Handler untuk memperbarui data film
 * PUT /movies/{movieId}
 *
 * Aturan Validasi:
 * 1. Judul film (title) tidak boleh kosong
 * 2. watchedDuration tidak boleh lebih besar dari duration
 * 3. ID film harus ada
 */
const editMovieByIdHandler = (req, res) => {
  const { movieId } = req.params;

  const {
    title,
    year,
    director,
    genre,
    duration,
    watchedDuration,
    watching,
  } = req.body;

  if (!title) {
    return res.status(400).json({
      status: "fail",
      message: "Gagal memperbarui film. Mohon isi judul film",
    });
  }

  if (watchedDuration > duration) {
    return res.status(400).json({
      status: "fail",
      message:
        "Gagal memperbarui film. watchedDuration tidak boleh lebih besar dari duration",
    });
  }

  const index = movies.findIndex((movie) => movie.id === movieId);

  if (index !== -1) {
    const finished = duration === watchedDuration;
    const updatedAt = new Date().toISOString();

    movies[index] = {
      ...movies[index],
      title,
      year,
      director,
      genre,
      duration,
      watchedDuration,
      finished,
      watching,
      updatedAt,
    };

    return res.status(200).json({
      status: "success",
      message: "Film berhasil diperbarui",
    });
  }

  return res.status(404).json({
    status: "fail",
    message: "Gagal memperbarui film. Id tidak ditemukan",
  });
};

/**
 * Handler untuk menghapus film
 * DELETE /movies/{movieId}
 */
const deleteMovieByIdHandler = (req, res) => {
  const { movieId } = req.params;

  const index = movies.findIndex((movie) => movie.id === movieId);

  if (index !== -1) {
    movies.splice(index, 1);
    return res.status(200).json({
      status: "success",
      message: "Film berhasil dihapus",
    });
  }

  return res.status(404).json({
    status: "fail",
    message: "Film gagal dihapus. Id tidak ditemukan",
  });
};

/**
 * Handler untuk mendapatkan statistik daftar film (Nilai Tambah)
 * GET /movies/stats
 */
const getMovieStatsHandler = (req, res) => {
  const totalMovies = movies.length;
  const finishedMovies = movies.filter((movie) => movie.finished).length;
  const watchingMovies = movies.filter((movie) => movie.watching).length;
  const totalWatchedDuration = movies.reduce((sum, movie) => sum + movie.watchedDuration, 0);
  const totalDuration = movies.reduce((sum, movie) => sum + movie.duration, 0);
  const averageDuration = totalMovies > 0 ? Math.round(totalDuration / totalMovies) : 0;

  return res.status(200).json({
    status: "success",
    data: {
      totalMovies,
      finishedMovies,
      watchingMovies,
      totalWatchedDuration,
      averageDuration,
    },
  });
};

module.exports = {
  addMovieHandler,
  getAllMoviesHandler,
  getMovieByIdHandler,
  editMovieByIdHandler,
  deleteMovieByIdHandler,
  getMovieStatsHandler,
};
