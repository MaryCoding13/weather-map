import React, { useEffect, useState } from 'react';

const WeatherInfo = ({ city }) => {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    if (!city) return;

    fetch(`https://wttr.in/${city}?format=j1`)
      .then(res => res.json())
      .then(data => {
        const current = data.current_condition[0];
        setWeather({
          temp: current.temp_C,
          desc: current.weatherDesc[0].value,
          humidity: current.humidity,
          wind: current.windspeedKmph,
        });
      })
      .catch(() => setWeather(null));
  }, [city]);

  if (!city) return <div className="weather-card">Вибери місто на карті 🌍</div>;
  if (!weather) return <div className="weather-card">Завантаження погоди...</div>;

  return (
    <div className="weather-card">
      <h2>{city}</h2>
      <p>Температура: {weather.temp}°C</p>
      <p>Опис: {weather.desc}</p>
      <p>Вологість: {weather.humidity}%</p>
      <p>Вітер: {weather.wind} км/год</p>
    </div>
  );
};

export default WeatherInfo;
