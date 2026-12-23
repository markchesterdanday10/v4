/**
 * Whether the user asked the OS to reduce motion.
 *
 * The server can't know, so it renders the reduced-motion version (no entrance animations) and
 * hydration starts from that same value. useSyncExternalStore then re-renders with the
 * browser's real value, so the first client render always matches the server HTML. Effects
 * that read this value must list it as a dependency: on pages rendered at build time it is
 * `true` on the first render and may flip to `false` right after hydration.
 */

import { useSyncExternalStore } from 'react';

const QUERY = '(prefers-reduced-motion: no-preference)';

const subscribe = onChange => {
  const mediaQueryList = window.matchMedia(QUERY);
  mediaQueryList.addEventListener('change', onChange);
  return () => mediaQueryList.removeEventListener('change', onChange);
};

const getSnapshot = () => !window.matchMedia(QUERY).matches;

const getServerSnapshot = () => true;

const usePrefersReducedMotion = () =>
  useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

export default usePrefersReducedMotion;
