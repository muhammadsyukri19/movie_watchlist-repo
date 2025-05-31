/**
 * Bookshelf API
 *
 * Konfigurasi dan inisialisasi server untuk Bookshelf API.
 * File ini mengatur server Hapi dengan CORS dan menentukan port yang digunakan.
 *
 * @pembuat Hidayat Nur Hakim
 * @versi 1.0.0
 */

const Hapi = require("@hapi/hapi");
const routes = require("./routes");

/**
 * Menginisialisasi server Hapi dengan konfigurasi berikut:
 * - Port: 9000 (wajib untuk submission)
 * - Host: localhost
 * - CORS: Diaktifkan untuk semua origin
 */
const init = async () => {
  const server = Hapi.server({
    port: 9000,
    host: "localhost",
    routes: {
      cors: {
        origin: ["*"],
      },
    },
  });

  server.route(routes);

  await server.start();
  console.log(`Server berjalan pada ${server.info.uri}`);
};

init();
