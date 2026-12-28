import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { DEFAULT_ZOOM, STATUS_META } from '../data/constants';

export function createCivicMarkerIcon(status = 'Pending', size = 28) {
  const meta = STATUS_META[status] || STATUS_META.Pending;
  return L.divIcon({
    className: 'civic-marker-wrapper',
    html: `<div class="civic-map-marker" style="width:${size}px;height:${size}px;display:flex;align-items:center;justify-content:center;filter:drop-shadow(0 3px 6px rgba(20,43,74,0.28));">
      <svg viewBox="0 0 32 32" width="${size}" height="${size}" aria-hidden="true">
        <path d="M16 2C9.92 2 5 6.92 5 13c0 8.25 11 17 11 17s11-8.75 11-17c0-6.08-4.92-11-11-11z" fill="${meta.markerColor}" stroke="#FFFFFF" stroke-width="2.4"/>
        <circle cx="16" cy="13" r="4.2" fill="#FFFFFF"/>
      </svg>
    </div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
    popupAnchor: [0, -size + 4],
  });
}

export function MiniMap({
  lat,
  lng,
  status = 'In Progress',
  interactive = false,
  onPickLocation,
  zoom = DEFAULT_ZOOM,
  className = 'h-64 w-full',
  label = 'Location map',
}) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [lat, lng],
      zoom,
      scrollWheelZoom: interactive,
      zoomControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    const marker = L.marker([lat, lng], {
      icon: createCivicMarkerIcon(status, interactive ? 32 : 28),
      draggable: interactive,
    }).addTo(map);

    if (interactive && onPickLocation) {
      marker.on('dragend', () => {
        const pos = marker.getLatLng();
        onPickLocation(Number(pos.lat.toFixed(5)), Number(pos.lng.toFixed(5)));
      });
      map.on('click', (e) => {
        const nextLat = Number(e.latlng.lat.toFixed(5));
        const nextLng = Number(e.latlng.lng.toFixed(5));
        marker.setLatLng([nextLat, nextLng]);
        onPickLocation(nextLat, nextLng);
      });
    }

    mapRef.current = map;
    markerRef.current = marker;

    const timer = setTimeout(() => map.invalidateSize(), 150);

    return () => {
      clearTimeout(timer);
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const marker = markerRef.current;
    if (!map || !marker) return;
    const current = marker.getLatLng();
    if (Math.abs(current.lat - lat) > 0.00001 || Math.abs(current.lng - lng) > 0.00001) {
      marker.setLatLng([lat, lng]);
      map.panTo([lat, lng], { animate: true, duration: 0.35 });
    }
    marker.setIcon(createCivicMarkerIcon(status, interactive ? 32 : 28));
  }, [lat, lng, status, interactive]);

  return (
    <div
      ref={containerRef}
      className={`${className} overflow-hidden rounded-lg border border-line bg-surface-muted`}
      role="region"
      aria-label={label}
    />
  );
}
