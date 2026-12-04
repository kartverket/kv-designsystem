import { StrictMode, type ComponentType } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';

const params = new URLSearchParams(window.location.search);
const example = params.get('example') ?? 'tailwind';
const examples = import.meta.glob<{ default: ComponentType }>('./examples/*.tsx');
const loadExample = examples[`./examples/${example}.tsx`];

if (!loadExample) {
  throw new Error(`Unknown test example: ${example}`);
}

if (params.get('tailwind') === '1') {
  await import('./tailwind.css');
} else {
  await import('@kv-designsystem/react/green');
}

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element "#root" not found');
}

const { default: Example } = await loadExample();

createRoot(rootElement).render(
  <StrictMode>
    <App>
      <Example />
    </App>
  </StrictMode>,
);
