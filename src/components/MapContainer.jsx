import React, { useState, useEffect, useCallback } from 'react';
import { GoogleMap, useJsApiLoader, Marker, Polyline, Circle } from '@react-google-maps/api';
import { useSafety } from '../context/SafetyContext';
import { MOCK_SAFETY_ZONES } from '../data/mockData';

const containerStyle = {
  width: '100%',
  height: '100vh'
};

const center = {
  lat: 40.7128,
  lng: -74.0060
};

// Map styles for a modern, clean look (Snazzy Maps style)
const mapStyles = [
  {
    "featureType": "all",
    "elementType": "labels.text.fill",
    "stylers": [{ "color": "#7c93a3" }, { "lightness": "-10" }]
  },
  {
    "featureType": "administrative.country",
    "elementType": "geometry",
    "stylers": [{ "visibility": "on" }]
  },
  {
    "featureType": "administrative.country",
    "elementType": "geometry.stroke",
    "stylers": [{ "color": "#a0a4a5" }]
  },
  {
    "featureType": "landscape",
    "elementType": "geometry.fill",
    "stylers": [{ "color": "#dde3e3" }]
  },
  {
    "featureType": "poi",
    "elementType": "all",
    "stylers": [{ "visibility": "off" }]
  },
  {
    "featureType": "road",
    "elementType": "all",
    "stylers": [{ "saturation": "-100" }, { "lightness": "45" }]
  },
  {
    "featureType": "road",
    "elementType": "geometry.fill",
    "stylers": [{ "color": "#eeeeee" }]
  },
  {
    "featureType": "road",
    "elementType": "labels.text.fill",
    "stylers": [{ "color": "#7b7b7b" }]
  },
  {
    "featureType": "road",
    "elementType": "labels.text.stroke",
    "stylers": [{ "color": "#ffffff" }]
  },
  {
    "featureType": "road.highway",
    "elementType": "all",
    "stylers": [{ "visibility": "simplified" }]
  },
  {
    "featureType": "road.arterial",
    "elementType": "labels.icon",
    "stylers": [{ "visibility": "off" }]
  },
  {
    "featureType": "transit",
    "elementType": "all",
    "stylers": [{ "visibility": "off" }]
  },
  {
    "featureType": "water",
    "elementType": "all",
    "stylers": [{ "color": "#b1c3c3" }, { "visibility": "on" }]
  }
];

const MapContainer = () => {
  const { setSelectedZone, isSOSActive } = useSafety();
  const [map, setMap] = useState(null);

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "" // Placeholder
  });

  const onLoad = useCallback((map) => {
    setMap(map);
  }, []);

  const onUnmount = useCallback(() => {
    setMap(null);
  }, []);

  if (!isLoaded) {
    return (
      <div className="w-full h-screen bg-slate-200 animate-pulse flex items-center justify-center">
        <p className="text-slate-500 font-medium">Loading Intelligent Map...</p>
      </div>
    );
  }

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={center}
      zoom={15}
      onLoad={onLoad}
      onUnmount={onUnmount}
      options={{
        styles: mapStyles,
        disableDefaultUI: true,
        zoomControl: false,
        gestureHandling: 'greedy'
      }}
    >
      {/* Safety Heatmap Circles */}
      {MOCK_SAFETY_ZONES.map((zone) => (
        <Circle
          key={zone.id}
          center={zone.coordinates}
          radius={300}
          options={{
            fillColor: zone.risk === 'low' ? '#10b981' : zone.risk === 'medium' ? '#f59e0b' : '#ef4444',
            fillOpacity: 0.2,
            strokeColor: zone.risk === 'low' ? '#10b981' : zone.risk === 'medium' ? '#f59e0b' : '#ef4444',
            strokeOpacity: 0.5,
            strokeWeight: 1,
          }}
          onClick={() => setSelectedZone(zone)}
        />
      ))}

      {/* User Marker */}
      <Marker 
        position={center}
        icon={{
          path: "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z",
          fillColor: isSOSActive ? "#ef4444" : "#f43f5e",
          fillOpacity: 1,
          strokeWeight: 2,
          strokeColor: "#ffffff",
          scale: 1.5,
          anchor: { x: 12, y: 22 }
        }}
      />
    </GoogleMap>
  );
};

export default React.memo(MapContainer);
