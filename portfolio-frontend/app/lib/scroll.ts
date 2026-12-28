// Vertical-only smooth scroll. Unlike element.scrollIntoView(), this never
// moves the page horizontally — important because off-screen slide-in
// elements can sit past the viewport edge, and scrollIntoView would scroll
// sideways to reveal them (overflow:hidden does not block programmatic
// horizontal scrolling), shifting the whole layout.
export function scrollToElement(
  el: HTMLElement | null,
  block: 'start' | 'center' = 'start'
) {
  if (!el) return;
  const rect = el.getBoundingClientRect();
  let top = rect.top + window.scrollY;
  if (block === 'center') {
    top -= Math.max(0, (window.innerHeight - rect.height) / 2);
  } else {
    top -= 56; // clear the fixed nav
  }
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion ? 'auto' : 'smooth' });
}

export function scrollToId(id: string, block: 'start' | 'center' = 'start') {
  scrollToElement(document.getElementById(id), block);
}
