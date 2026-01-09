const request = require("postman-request");

const geocode = (address, callback) => {
  if (!address) return callback("Alamat harus diisi!", undefined);

  const accessToken = "pk.eyJ1IjoiZGlqYWgwNTgiLCJhIjoiY21oNjg4YmE4MGFmbjJqbjEzcHZqM2lvaiJ9.MrRqCH1V8yIjpLX47c3Jxg";
  const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(address)}.json?access_token=${accessToken}&limit=1`;

  request({ url, json: true }, (error, { body } = {}) => {
    if (error) {
      callback("Tidak dapat terhubung ke layanan lokasi!", undefined);
    } else if (!body.features || body.features.length === 0) {
      callback("Lokasi tidak ditemukan. Periksa penulisan!", undefined);
    } else {
      const data = body.features[0];
      callback(undefined, {
        latitude: data.center[1],
        longitude: data.center[0],
        location: data.place_name,
      });
    }
  });
};

module.exports = geocode;
