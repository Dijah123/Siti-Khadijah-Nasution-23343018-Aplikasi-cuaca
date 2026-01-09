const form = document.getElementById("cuaca-form");
const input = document.getElementById("address");
const loading = document.getElementById("loading");
const hasil = document.getElementById("hasil-cuaca");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const lokasi = input.value;

  loading.textContent = "Mencari informasi cuaca...";
  hasil.textContent = "";

  fetch(`/infocuaca?address=${encodeURIComponent(lokasi)}`)
    .then((response) => response.json())
    .then((data) => {
      loading.textContent = "";
      if (data.error) {
        hasil.textContent = data.error;
      } else {
        hasil.innerHTML = `
          <strong>Lokasi:</strong> ${data.lokasi} <br>
          <strong>Cuaca:</strong> ${data.prediksiCuaca.deskripsi} <br>
          <strong>Suhu:</strong> ${data.prediksiCuaca.suhu} °C <br>
          <strong>Kelembaban:</strong> ${data.prediksiCuaca.kelembaban}% <br>
          <strong>Kecepatan Angin:</strong> ${data.prediksiCuaca.angin} km/h
        `;
      }
    })
    .catch(() => {
      loading.textContent = "";
      hasil.textContent = "Terjadi kesalahan saat mengambil data.";
    });
});
