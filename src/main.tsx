import {createRoot} from 'react-dom/client';
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import '@fontsource-variable/figtree';
import '@fontsource-variable/funnel-display';
import './themes/anchal.css';
import './scenes.css';
import './fit.css';
import {Theme} from '@astryxdesign/core/theme';
import {anchalTheme} from './themes/anchal.js';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <Theme theme={anchalTheme} mode="light">
    <App />
  </Theme>,
);
