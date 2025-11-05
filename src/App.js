import React, { useState } from 'react';
import MapView from './componets/MapView.js';
import WeatherInfo from './componets/WeatherInfo.js';
import './App.css';

function App() {
  const [selectedCity, setSelectedCity] = useState(null);

  return (
    <div className="app-container">
      <h1>🌤️ Interactive Weather Map</h1>
      <p>Натисни на місто, щоб переглянути поточну погоду.</p>

      <div className="content">
        <MapView onCitySelect={setSelectedCity} />
        <WeatherInfo city={selectedCity} />
      </div>
    </div>
  );
}

export default App;
