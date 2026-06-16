/**
 * Movie Watchlist API (Express.js)
 *
 * Konfigurasi dan inisialisasi server untuk Movie Watchlist API.
 * File ini mengatur server Express dengan CORS dan mendengarkan port 9000.
 *
 * @pembuat Hidayat Nur Hakim
 * @versi 1.0.0
 */

const express = require("express");
const cors = require("cors");
const routes = require("./routes");

const app = express();
const port = 9000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use(routes);

// Start Server
app.listen(port, () => {
  console.log(`Server berjalan pada http://localhost:${port}`);
});
