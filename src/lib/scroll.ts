// Soft, gliding mouse-wheel and trackpad scrolling. Touch screens keep their own scrolling,
// and people who ask their device for less motion get the normal kind.
// Lower `lerp` = softer and slower to settle (0.1 is Lenis's default). To remove it all, delete the script in Base.astro.
import Lenis from 'lenis';

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const lenis = new Lenis({ autoRaf: true, lerp: 0.075, stopInertiaOnNavigate: true });

  // Links to a place on the same page glide there with the same feel.
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = (e.target as Element).closest?.<HTMLAnchorElement>('a[href*="#"]');
    if (!link || link.target || link.origin !== location.origin || link.pathname !== location.pathname) return;
    const place = document.getElementById(decodeURIComponent(link.hash.slice(1)));
    if (!place) return;
    e.preventDefault();
    if (link.hash !== location.hash) history.pushState(null, '', link.hash);
    lenis.scrollTo(place, { duration: 1.3, easing: (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2) });
    // Keep the keyboard's place in step with the page.
    if (!place.hasAttribute('tabindex')) place.tabIndex = -1;
    place.focus({ preventScroll: true });
  });
}
