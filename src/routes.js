/**
 * Konfigurasi Rute API (Express.js Router) - Movie Watchlist
 *
 * Modul ini mendefinisikan rute dan memetakan setiap endpoint ke handlernya.
 */

const express = require("express");
const {
  addMovieHandler,
  getAllMoviesHandler,
  getMovieByIdHandler,
  editMovieByIdHandler,
  deleteMovieByIdHandler,
  getMovieStatsHandler,
} = require("./handler");

const router = express.Router();

router.post("/movies", addMovieHandler);
router.get("/movies", getAllMoviesHandler);
router.get("/movies/stats", getMovieStatsHandler);
router.get("/movies/:movieId", getMovieByIdHandler);
router.put("/movies/:movieId", editMovieByIdHandler);
router.delete("/movies/:movieId", deleteMovieByIdHandler);

module.exports = router;
