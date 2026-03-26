'use client';

import dynamic from 'next/dynamic';

const MapboxMap = dynamic(() => import('@/components/MapboxMap'), {
  ssr: false,
});

export default function Home() {
  return (
    <main style={{ padding: 20 }}>
      <MapboxMap />
    </main>
  );
}