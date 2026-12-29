import {defineConfig, type Plugin} from 'vite';
import react from '@vitejs/plugin-react';

// On this computer only: answers the to-learn list with a pretend "saved", so the flow can be seen before setup.
const reply = (_: unknown, res: {setHeader: (k: string, v: string) => void; end: (s: string) => void}) => {
  res.setHeader('Content-Type', 'application/json');
  setTimeout(() => res.end('{"ok":true,"demo":true}'), 700);
};
const demo: Plugin = {
  name: 'learn-demo',
  configureServer: s => { s.middlewares.use('/learn-demo', reply); },
  configurePreviewServer: s => { s.middlewares.use('/learn-demo', reply); },
};
export default defineConfig({base: './', plugins: [react(), demo]});
