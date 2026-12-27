// Hydrating the interactive globe adds scroll space above these sections.
// The browser may already be scrolling toward their pre-hydration positions.
export function alignHomeAnchor(win: Window) {
  const {hash} = win.location;
  if (hash !== '#gbt' && hash !== '#integrations') return;
  const navigation = win.performance.getEntriesByType?.('navigation')[0] as PerformanceNavigationTiming | undefined;
  if (navigation?.type === 'back_forward') return;
  const section = win.document.getElementById(hash.slice(1));
  if (!section) return;

  const events = ['wheel', 'touchstart', 'pointerdown', 'keydown', 'hashchange', 'pagehide'];
  let cancelled = false;
  function cancel() {
    cancelled = true;
    win.cancelAnimationFrame(frame);
    for (const event of events) win.removeEventListener(event, cancel);
  }
  function align() {
    if (!cancelled && win.location.hash === hash) {
      section?.scrollIntoView({block: 'start', behavior: 'instant'});
    }
  }

  for (const event of events) win.addEventListener(event, cancel, {passive: true});
  const frame = win.requestAnimationFrame(() => {
    align();
    // Font swaps can reflow the sections above the destination.
    const fonts = win.document.fonts;
    if (fonts?.status === 'loading') void fonts.ready.then(align).finally(cancel);
    else cancel();
  });
  return cancel;
}
