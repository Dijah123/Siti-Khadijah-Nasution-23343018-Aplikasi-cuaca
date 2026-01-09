const path = require("path");
const express = require("express");
const hbs = require("hbs");
const geocode = require("./utils/geocode");
const prediksiCuaca = require("./utils/prediksiCuaca");

const app = express();
const port = 4000;

// Path ke folder templates/views
const viewsPath = path.join(__dirname, "../templates/views");
const partialsPath = path.join(__dirname, "../templates/partials");

// Setup handlebars engine dan views location
app.set("view engine", "hbs");
app.set("views", viewsPath);
hbs.registerPartials(partialsPath);

// Setup folder public untuk static files
app.use(express.static(path.join(__dirname, "../public")));

// Route home
app.get("/", (req, res) => {
  res.render("index", {
    judul: "Cek Cuaca",
    nama: "Siti Khadijah Nasution",
  });
});

// Route Tentang Saya
app.get("/tentang", (req, res) => {
  res.render("tentang", {
    judul: "Tentang Saya",
    nama: "Siti Khadijah Nasution",
  });
});

// Route Berita
app.get("/berita", (req, res) => {
  res.render("berita", {
    judul: "Berita",
  });
});

// Route Bantuan
app.get("/bantuan", (req, res) => {
  res.render("bantuan", {
    judul: "Bantuan",
  });
});

// Route prediksi cuaca
app.get("/infocuaca", (req, res) => {
  if (!req.query.address) {
    return res.send({ error: "Kamu harus memasukan lokasi yang ingin dicari" });
  }

  geocode(req.query.address, (error, { latitude, longitude, location } = {}) => {
    if (error) return res.send({ error });

    prediksiCuaca(latitude, longitude, (error, dataPrediksi) => {
      if (error) return res.send({ error });

      res.send({
        prediksiCuaca: dataPrediksi,
        lokasi: location,
        address: req.query.address,
      });
    });
  });
});

app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});