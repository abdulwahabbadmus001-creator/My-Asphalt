import { Component, type ErrorInfo, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface AppErrorBoundaryState {
  error: Error | null;
}

class AppErrorBoundary extends Component<{ children: ReactNode }, AppErrorBoundaryState> {
  state: AppErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): AppErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('My Asphalt failed while rendering.', error, errorInfo.componentStack);
  }

  render(): ReactNode {
    if (this.state.error) {
      return (
        <main
          role="alert"
          style={{
            minHeight: '100dvh',
            display: 'grid',
            placeContent: 'center',
            gap: '12px',
            padding: '24px',
            background: '#05070d',
            color: '#e2e8f0',
            fontFamily: 'system-ui, sans-serif',
          }}
        >
          <h1 style={{ margin: 0, color: '#67e8f9', fontSize: '22px' }}>
            My Asphalt could not render
          </h1>
          <p style={{ maxWidth: '680px', margin: 0, overflowWrap: 'anywhere' }}>
            {this.state.error.message || 'An unexpected rendering error occurred.'}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{
              justifySelf: 'start',
              border: '1px solid #38bdf8',
              borderRadius: '8px',
              background: '#0e7490',
              padding: '10px 16px',
              color: '#fff',
              fontWeight: 700,
            }}
          >
            Reload
          </button>
        </main>
      );
    }

    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <AppErrorBoundary>
    <App />
  </AppErrorBoundary>
);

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
