import { useState, useEffect } from 'react';

import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
  useMap,
} from 'react-leaflet';

import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const markerIcon = L.icon({
  iconUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  iconRetinaUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

type LocationMapProps = {
  onLocationSelect: (lat: number, lng: number) => void;
};

type LocationMarkerProps = {
  position: [number, number];
  setPosition: (position: [number, number]) => void;
  onLocationSelect: (lat: number, lng: number) => void;
};

// Fix map sizing
const MapResize = () => {
  const map = useMap();

  useEffect(() => {
    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 500);

    return () => clearTimeout(timer);
  }, [map]);

  return null;
};

// Location marker
const LocationMarker = ({
  position,
  setPosition,
  onLocationSelect,
}: LocationMarkerProps) => {
  useMapEvents({
    click(event) {
      const newPosition: [number, number] = [
        event.latlng.lat,
        event.latlng.lng,
      ];

      setPosition(newPosition);
      onLocationSelect(newPosition[0], newPosition[1]);
    },
  });

  return <Marker position={position} icon={markerIcon} />;
};

const LocationMap = ({ onLocationSelect }: LocationMapProps) => {
  const [position, setPosition] = useState<[number, number]>([
    13.0827,
    80.2707,
  ]);

  return (
    <div
      style={{
        width: '100%',
        height: '400px',
        marginTop: '15px',
        position: 'relative',
      }}
    >
      <MapContainer
        center={position}
        zoom={13}
        scrollWheelZoom={true}
        style={{
          width: '100%',
          height: '100%',
        }}
      >
        <MapResize />

        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <LocationMarker
          position={position}
          setPosition={setPosition}
          onLocationSelect={onLocationSelect}
        />
      </MapContainer>
    </div>
  );
};

export default LocationMap;