import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const mobileMenu = document.querySelector<HTMLDetailsElement>('[data-mobile-menu]');
const menuSummary = mobileMenu?.querySelector('summary');
const mobilePanel = mobileMenu?.querySelector<HTMLElement>('[data-mobile-panel]');

// Enhance native details, preserving its keyboard and no-JavaScript behavior.
if (mobileMenu && menuSummary && mobilePanel) {
  const desktopMenuQuery = window.matchMedia('(min-width: 961px)');
  const reducedMenuMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const menuItems = [...mobilePanel.querySelectorAll<HTMLElement>(':scope > a, .mobile-panel__contact')];
  let menuExpanded = mobileMenu.open;
  let menuTimeline: gsap.core.Timeline | undefined;

  const syncMenuState = () => {
    mobileMenu.dataset.expanded = String(menuExpanded);
    menuSummary.setAttribute('aria-expanded', String(menuExpanded));
    menuSummary.setAttribute('aria-label', menuExpanded ? 'メニューを閉じる' : 'メニューを開く');
    mobilePanel.inert = !menuExpanded;
    mobilePanel.style.pointerEvents = menuExpanded ? '' : 'none';
  };
  const finishMenu = () => {
    mobileMenu.open = menuExpanded;
    gsap.set(mobilePanel, { clearProps: 'clipPath,opacity,transform,willChange' });
    gsap.set(menuItems, { clearProps: 'opacity,transform' });
    syncMenuState();
  };
  const setMenuOpen = (next: boolean, immediate = false, restoreFocus = false) => {
    if (next === menuExpanded && !immediate) return;
    const wasOpen = mobileMenu.open;
    menuTimeline?.kill();
    menuExpanded = next;

    if (!next && (restoreFocus || mobilePanel.contains(document.activeElement))) menuSummary.focus();
    syncMenuState();

    if (immediate || reducedMenuMotion.matches || desktopMenuQuery.matches) {
      finishMenu();
      return;
    }

    // Keep the content rendered while it animates closed. Reopening mid-animation
    // starts from the current styles rather than resetting to the beginning.
    mobileMenu.open = true;
    if (!wasOpen) {
      mobilePanel.scrollTop = 0;
      gsap.set(mobilePanel, { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0, y: -12 });
      gsap.set(menuItems, { opacity: 0, y: 12 });
    }
    gsap.set(mobilePanel, { willChange: 'clip-path,opacity,transform' });
    menuTimeline = gsap.timeline({ onComplete: finishMenu });
    menuTimeline.to(mobilePanel, {
      clipPath: next ? 'inset(0% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)',
      opacity: next ? 1 : 0,
      y: next ? 0 : -12,
      duration: next ? .4 : .3,
      ease: next ? 'power3.out' : 'power2.inOut',
    }, 0);
    menuTimeline.to(menuItems, {
      opacity: next ? 1 : 0,
      y: next ? 0 : -6,
      duration: next ? .26 : .16,
      stagger: { each: next ? .035 : .025, from: next ? 'start' : 'end' },
      ease: 'power2.out',
    }, next ? .045 : 0);
  };

  syncMenuState();
  menuSummary.addEventListener('click', (event) => {
    event.preventDefault();
    setMenuOpen(!menuExpanded);
  });
  mobilePanel.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('a')) setMenuOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuExpanded) {
      event.preventDefault();
      setMenuOpen(false, false, true);
    }
  });
  document.addEventListener('click', (event) => {
    if (menuExpanded && event.target instanceof Node && !mobileMenu.contains(event.target)) setMenuOpen(false);
  });
  document.addEventListener('focusin', (event) => {
    if (menuExpanded && event.target instanceof Node && !mobileMenu.contains(event.target)) setMenuOpen(false);
  });
  mobileMenu.addEventListener('toggle', () => {
    if (menuTimeline?.isActive()) return;
    menuExpanded = mobileMenu.open;
    syncMenuState();
  });
  desktopMenuQuery.addEventListener('change', ({ matches }) => {
    if (matches) setMenuOpen(false, true);
  });
  window.addEventListener('resize', () => {
    if (menuTimeline?.isActive()) setMenuOpen(menuExpanded, true);
  });
  reducedMenuMotion.addEventListener('change', () => {
    if (menuTimeline?.isActive()) setMenuOpen(menuExpanded, true);
  });
}

const navLinks = [...document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]')];
const sectionObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    for (const link of navLinks) {
      if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
}, { rootMargin: '-20% 0px -65% 0px', threshold: 0 });
for (const section of document.querySelectorAll<HTMLElement>('main section[id]')) sectionObserver.observe(section);

let lenis: Lenis | undefined;
const motion = gsap.matchMedia();
motion.add({
  allowMotion: '(prefers-reduced-motion: no-preference)',
  desktop: '(min-width: 961px) and (pointer: fine)',
}, (context) => {
  if (!context.conditions?.allowMotion) return;
  let tick: ((time: number) => void) | undefined;
  if (context.conditions.desktop) {
    const headerOffset = (document.querySelector<HTMLElement>('[data-header]')?.offsetHeight ?? 88) + 20;
    const smoothScroll = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      syncTouch: false,
      anchors: { offset: -headerOffset },
      autoRaf: false,
    });
    lenis = smoothScroll;
    smoothScroll.on('scroll', ScrollTrigger.update);
    tick = (time: number) => smoothScroll.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
  }

  gsap.from('[data-hero-reveal]', {
    y: 16, opacity: 0, duration: .65, stagger: .1, delay: .12, ease: 'power2.out', clearProps: 'transform,opacity',
  });
  gsap.from('[data-hero-line]', {
    yPercent: 110, duration: .8, stagger: .1, ease: 'power3.out', clearProps: 'transform',
  });
  gsap.from('[data-hero-visual]', {
    y: 24, opacity: 0, duration: .85, delay: .16, ease: 'power2.out', clearProps: 'transform,opacity',
  });
  gsap.from('[data-hero-label]', {
    y: 12, opacity: 0, duration: .55, stagger: .12, delay: .5, ease: 'power2.out', clearProps: 'transform,opacity',
  });
  for (const artwork of document.querySelectorAll<HTMLElement>('[data-artwork="trailer"]')) {
    gsap.from(artwork, {
      opacity: 0,
      duration: .7,
      ease: 'power1.out',
      clearProps: 'opacity',
      scrollTrigger: { trigger: artwork, start: 'top 88%', once: true },
    });
  }
  for (const element of document.querySelectorAll<HTMLElement>('[data-reveal]')) {
    gsap.from(element, {
      y: 24, opacity: 0, duration: .7, ease: 'power2.out', clearProps: 'transform,opacity',
      scrollTrigger: { trigger: element, start: 'top 93%', once: true },
    });
  }
  return () => {
    if (tick) gsap.ticker.remove(tick);
    lenis?.destroy();
    lenis = undefined;
  };
});

const refreshLayout = () => {
  lenis?.resize();
  ScrollTrigger.refresh();
};
if (document.readyState === 'complete') refreshLayout();
else window.addEventListener('load', refreshLayout, { once: true });
void document.fonts.ready.then(refreshLayout);
const servicesDetails = document.querySelector<HTMLDetailsElement>('[data-services-details]');
const servicesSummary = servicesDetails?.querySelector('summary');
const servicesPanel = servicesDetails?.querySelector<HTMLElement>('[data-services-panel]');

if (servicesDetails && servicesSummary && servicesPanel) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let expanded = servicesDetails.open;
  let accordionTween: gsap.core.Tween | undefined;

  const updateExpandedState = () => {
    servicesSummary.setAttribute('aria-expanded', String(expanded));
    servicesDetails.dataset.expanded = String(expanded);
    servicesPanel.inert = !expanded;
  };
  const finishAccordion = () => {
    servicesDetails.open = expanded;
    gsap.set(servicesPanel, { clearProps: 'height,opacity' });
    updateExpandedState();
    refreshLayout();
  };

  updateExpandedState();
  servicesSummary.addEventListener('click', (event) => {
    event.preventDefault();
    const startHeight = servicesDetails.open ? servicesPanel.getBoundingClientRect().height : 0;
    const startOpacity = servicesDetails.open ? Number(gsap.getProperty(servicesPanel, 'opacity')) : 0;
    accordionTween?.kill();
    expanded = !expanded;
    updateExpandedState();

    if (reducedMotion.matches) {
      finishAccordion();
      return;
    }

    // Keep native details open until the closing animation has finished.
    servicesDetails.open = true;
    gsap.set(servicesPanel, { height: startHeight, opacity: startOpacity });
    accordionTween = gsap.to(servicesPanel, {
      height: expanded ? servicesPanel.scrollHeight : 0,
      opacity: expanded ? 1 : 0,
      duration: .45,
      ease: 'power2.inOut',
      overwrite: true,
      onUpdate: () => lenis?.resize(),
      onComplete: finishAccordion,
    });
  });

  servicesDetails.addEventListener('toggle', () => {
    if (accordionTween?.isActive()) return;
    expanded = servicesDetails.open;
    updateExpandedState();
    refreshLayout();
  });
  // Let the panel return to its natural height when the viewport or motion setting changes.
  const settleAccordion = () => {
    if (!accordionTween?.isActive()) return;
    accordionTween.kill();
    finishAccordion();
  };
  window.addEventListener('resize', settleAccordion);
  reducedMotion.addEventListener('change', settleAccordion);
}
// Lazy photos above a trigger can change section heights after load.
for (const image of document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]')) {
  if (!image.complete) image.addEventListener('load', refreshLayout, { once: true });
}
