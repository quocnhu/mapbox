'use client';

import { useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';

mapboxgl.accessToken = 'YOUR_MAPBOX_ACCESS_TOKEN';

export default function MapboxMap() {
  const mapContainer = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const markerRef = useRef<mapboxgl.Marker | null>(null);

  useEffect(() => {
    const map = new mapboxgl.Map({
      container: mapContainer.current!,
      style: 'mapbox://styles/mapbox/streets-v11',
      center: [106.6297, 10.8231],
      zoom: 10,
    });

    mapRef.current = map;

    map.on('load', () => {
      // 🚀 Fly to District 1
      map.flyTo({
        center: [106.70098, 10.77689],
        zoom: 15,
        speed: 1.2,
        curve: 1.4,
        essential: true,
      });

      // 📍 ADD GPS BUTTON
      const geolocate = new mapboxgl.GeolocateControl({
        positionOptions: {
          enableHighAccuracy: true,
        },
        trackUserLocation: true,
        showUserHeading: true,
      });

      map.addControl(geolocate);

      // 🎯 OPTIONAL: when GPS finds location → add marker
      geolocate.on('geolocate', (e) => {
        const lng = e.coords.longitude;
        const lat = e.coords.latitude;

        console.log('GPS:', { lng, lat });

        // Remove old marker
        if (markerRef.current) {
          markerRef.current.remove();
        }

        // Add marker at GPS location
        const marker = new mapboxgl.Marker({ color: 'blue' })
          .setLngLat([lng, lat])
          .addTo(map);

        markerRef.current = marker;
      });
    });

    // 👇 HANDLE CLICK (unchanged)
    map.on('click', (e) => {
      const { lng, lat } = e.lngLat;

      console.log('Clicked:', { lng, lat });

      if (markerRef.current) {
        markerRef.current.remove();
      }

      const marker = new mapboxgl.Marker()
        .setLngLat([lng, lat])
        .addTo(map);

      markerRef.current = marker;

      map.flyTo({
        center: [lng, lat],
        zoom: 16,
      });
    });

    return () => map.remove();
  }, []);

  return (
    <div
      ref={mapContainer}
      style={{ width: '50%', height: '100vh' }}
    />
  );
}