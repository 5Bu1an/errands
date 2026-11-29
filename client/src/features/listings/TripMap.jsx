import React, { useEffect, useState } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap
} from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { geocodeLocation } from './geocoding';
import { SkeletonBlock } from '../../components/Skeleton';

import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const defaultIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = defaultIcon;

// Zoom to show every pin that was found: both, or just the one.
function FitMapBounds({ pickup, destination }) {
  const map = useMap();

  useEffect(() => {
    const points = [pickup, destination].filter(Boolean);
    if (points.length === 0) return;

    map.fitBounds(points, {
      padding: [40, 40],
      maxZoom: 15
    });
  }, [map, pickup, destination]);

  return null;
}

export default function TripMap({ pickupLabel, destinationLabel }) {
  const [pickup, setPickup] = useState(null);
  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadCoordinates() {
      setLoading(true);
      setError('');
      setPickup(null);
      setDestination(null);

      try {
        const [pickupCoords, destinationCoords] = await Promise.all([
          geocodeLocation(pickupLabel),
          geocodeLocation(destinationLabel)
        ]);

        if (!active) return;

        setPickup(pickupCoords);
        setDestination(destinationCoords);
      } catch (err) {
        if (active) {
          setError(err.message || 'Unable to load map locations.');
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadCoordinates();

    return () => {
      active = false;
    };
  }, [pickupLabel, destinationLabel]);

  if (loading) {
    return <div style={{ marginTop: 16 }}><SkeletonBlock height={350} label="Loading trip map" /></div>;
  }

  if (error) {
    return <p role="alert" className="error">{error}</p>;
  }

  const points = [pickup, destination].filter(Boolean);

  if (points.length === 0) {
    return (
      <p className="empty">
        Couldn't find {pickupLabel || destinationLabel ? 'these places' : 'a pickup or destination'} on the map.
      </p>
    );
  }

  // Say which place is missing when only one of the two was found.
  const missing = !pickup ? 'pickup' : !destination ? 'destination' : null;

  return (
    <div style={{ marginTop: 16 }}>
      {missing && (
        <p className="meta" style={{ marginBottom: 8 }}>
          Couldn't find the {missing} on the map, so only the {missing === 'pickup' ? 'destination' : 'pickup'} is shown.
        </p>
      )}
    <div style={{ height: 350, width: '100%' }}>
      <MapContainer
        center={points[0]}
        zoom={13}
        scrollWheelZoom={false}
        style={{ height: '100%', width: '100%', borderRadius: 12 }}
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {pickup && (
          <Marker position={pickup}>
            <Popup>
              <strong>Pickup</strong>
              <div>{pickupLabel}</div>
            </Popup>
          </Marker>
        )}

        {destination && (
          <Marker position={destination}>
            <Popup>
              <strong>Destination</strong>
              <div>{destinationLabel}</div>
            </Popup>
          </Marker>
        )}

        <FitMapBounds pickup={pickup} destination={destination} />
      </MapContainer>
    </div>
    </div>
  );
}
