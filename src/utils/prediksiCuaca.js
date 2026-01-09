const request = require("postman-request");

const prediksiCuaca = (latitude, longitude, callback) => {
  const accessKey = "dec7c5d36523aadee263f000020a9bb8"; 
  const url = `http://api.weatherstack.com/current?access_key=${accessKey}&query=${latitude},${longitude}&units=m`;

  request({ url, json: true }, (error, { body } = {}) => {
    if (error) {
      callback("Tidak dapat terkoneksi ke layanan cuaca", undefined);
    } else if (body.error) {
      callback("Tidak dapat menemukan lokasi", undefined);
    } else {
      callback(undefined, {
        deskripsi: body.current.weather_descriptions[0],
        suhu: body.current.temperature,
        kelembaban: body.current.humidity,
        angin: body.current.wind_speed,
      });
    }
  });
};

module.exports = prediksiCuaca;
