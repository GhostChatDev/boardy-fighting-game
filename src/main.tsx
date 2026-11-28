import React from 'react';
import { createRoot } from 'react-dom/client';

export function App() {
  return <main><h1>Boardy Fighting Game</h1><p>The Last Parcel Stands.</p><p>The playable prototype is being assembled.</p></main>;
}

if (typeof document !== 'undefined') {
  const root = document.getElementById('root');
  if (root) createRoot(root).render(<App />);
}
