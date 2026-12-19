import { useSyncExternalStore } from 'react';

// Use the same static markup on the server and during hydration. In particular,
// don't let a video start before the browser's motion preference is available.
const media = typeof window !== 'undefined' && window.matchMedia
  ? window.matchMedia('(prefers-reduced-motion: reduce)')
  : null;

function subscribe(notify: () => void) {
  media?.addEventListener('change', notify);
  return () => media?.removeEventListener('change', notify);
}

const getSnapshot = () => media?.matches ?? false;
const getServerSnapshot = () => true;

export function useReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
