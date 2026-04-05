/**
 * Global app state — reactive singleton
 */
export const state = {
  audioEnabled: true,
  showNikud: true,
  showTransliteration: true,
  theme: 'light',
  currentRoute: null,
};

const listeners = {};

export function setState(key, value) {
  state[key] = value;
  if (listeners[key]) listeners[key].forEach(fn => fn(value));
}

export function onStateChange(key, fn) {
  if (!listeners[key]) listeners[key] = [];
  listeners[key].push(fn);
}
