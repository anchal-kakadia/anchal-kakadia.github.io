import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';

// Midnight and coral come from the heartbeat header on Anchal's GitHub profile.
export const anchalTheme = defineTheme({
  name: 'anchal',
  extends: neutralTheme,
  typography: {
    scale: {base: 16, ratio: 1.2},
    body: {family: 'Figtree Variable', fallbacks: 'system-ui, sans-serif'},
    heading: {family: 'Funnel Display Variable', fallbacks: 'system-ui, sans-serif'},
  },
  radius: {base: 5, multiplier: 1},
  tokens: {
    '--color-accent': ['#b92f47', '#ff927f'],
    '--color-on-accent': ['#ffffff', '#17132f'],
    '--color-text-accent': ['#b92f47', '#ff927f'],
    '--color-text-primary': ['#17132f', '#ffffff'],
    '--color-text-secondary': ['#57516f', '#c5c0de'],
    '--color-background-body': ['#ffffff', '#17132f'],
    '--color-background-surface': ['#ffffff', '#17132f'],
    '--color-background-muted': ['#f1effa', '#262046'],
    '--color-background-card': ['#ffffff', '#262046'],
    '--color-border': ['#d9d4ea', '#443c6b'],
  },
});
