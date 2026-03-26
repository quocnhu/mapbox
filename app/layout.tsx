import 'mapbox-gl/dist/mapbox-gl.css';
import '@mapbox/mapbox-gl-geocoder/dist/mapbox-gl-geocoder.css';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Mapbox Demo',
  description: 'Click map to get coordinates',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          padding: 0,
          fontFamily: 'sans-serif',
        }}
      >
        {children}
      </body>
    </html>
  );
}