import React from 'react';
import { createRoot } from 'react-dom/client';
import { PlayableApp } from './App';
import './styles.css';

export function App() {
  return (
    <main>
      <h1>Boardy Fighting Game</h1>
      <p>The Last Parcel Stands.</p>
      <PlayableApp />
    </main>
  );
}

if (typeof document !== 'undefined') {
  const root = document.getElementById('root');
  if (root) createRoot(root).render(<PlayableApp />);
}
