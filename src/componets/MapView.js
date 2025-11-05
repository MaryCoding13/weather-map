import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

const cities = [
  { name: 'Kyiv', coords: [50.45, 30.52] },
  { name: 'Lviv', coords: [49.84, 24.03] },
  { name: 'Odesa', coords: [46.48, 30.73] },
  { name: 'Kharkiv', coords: [49.99, 36.23] },
];

const MapView = ({ onCitySelect }) => {
  const customIcon = new L.Icon({
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
  });

  return (
    <MapContainer center={[49.0, 31.0]} zoom={6} style={{ height: '80vh', width: '100%' }}>
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {cities.map((city, i) => (
        <Marker
          key={i}
          position={city.coords}
          icon={customIcon}
          eventHandlers={{
            click: () => onCitySelect(city.name),
          }}
        >
          <Popup>{city.name}</Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default MapView;
