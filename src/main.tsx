import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);

// Remove the legacy offline worker that can pin old hashed bundles.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .getRegistrations()
      .then((registrations) =>
        Promise.all(registrations.map((registration) => registration.unregister()))
      )
      .then(() => caches.keys())
      .then((keys) =>
        Promise.all(keys.filter((key) => key.startsWith('my-asphalt-offline-')).map((key) => caches.delete(key)))
      )
      .catch(() => undefined);
  });
}
