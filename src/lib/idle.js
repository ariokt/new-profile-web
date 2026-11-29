// Run a callback once the page has loaded and the browser is idle, so
// non-critical code never competes with the LCP image. Returns a cancel function.
export function onIdleAfterLoad(callback) {
  let idleId;
  let timerId;

  const schedule = () => {
    // Safari has no requestIdleCallback.
    if (window.requestIdleCallback) idleId = requestIdleCallback(callback, { timeout: 1000 });
    else timerId = setTimeout(callback, 200);
  };

  if (document.readyState === 'complete') schedule();
  else window.addEventListener('load', schedule, { once: true });

  return () => {
    window.removeEventListener('load', schedule);
    if (idleId) cancelIdleCallback(idleId);
    clearTimeout(timerId);
  };
}

// Run a callback on the visitor's first interaction, or right away if the page was
// restored to a scrolled position. Returns a cancel function.
export function onFirstInteraction(callback) {
  const events = ['scroll', 'wheel', 'touchstart', 'pointermove', 'pointerdown', 'keydown'];
  const stop = () => events.forEach((name) => window.removeEventListener(name, run));
  const run = () => {
    stop();
    callback();
  };

  if (window.scrollY > 0) {
    callback();
    return () => {};
  }

  events.forEach((name) => window.addEventListener(name, run, { passive: true }));
  return stop;
}
