/**
 * UM-SEM motion engine
 * Smooth scrolling (Lenis) + scroll-driven animation (GSAP ScrollTrigger / SplitText).
 *
 * Pages opt in by passing `motion` to BaseLayout and calling initMotion().
 * Everything is driven by data attributes so content stays in plain markup:
 *
 *   data-split            Headline lines slide up out of a mask when scrolled into view
 *   data-reveal           Fade + rise in (optional data-delay="0.2")
 *   data-reveal-stagger   Children fade + rise in one after another
 *   data-clip             Image container expands from a rounded pill to full frame (scrubbed)
 *   data-count="89.1"     Number counts up (optional data-suffix="nd")
 *   data-speed="0.15"     Parallax drift
 *   data-marquee="1"      Text band that runs faster with scroll speed and flips with direction
 *   data-scrub-words      Paragraph words light up as you scroll through it
 *   data-hscroll          Pinned horizontal scroll section (desktop) with [data-hscroll-track]
 *   data-hover-list       Rows that show a floating image ([data-hover-media]) following the cursor
 *   data-cursor="Read"    Custom cursor shows a label over this element
 *   data-scroll-progress  Bar that fills with page scroll progress
 *   data-page-hero        Subpage header: plays an intro once the page is revealed, using
 *                         [data-intro-word], [data-intro-title] and [data-intro] children
 *   data-curtain          Full-screen curtain that wipes between pages (in BaseLayout)
 *   data-no-transition    Put on a link to skip the page-transition curtain
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger, SplitText };

type MotionWindow = Window & {
  __umsemIntroDone?: boolean;
  __motionReady?: boolean;
  __umsemMotion?: { lenis: Lenis | null };
};

const w = window as MotionWindow;

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const hasFinePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

let lenis: Lenis | null = null;
export const getLenis = () => lenis;

const TRANSITION_KEY = 'umsem-transition';

/** Resolves once the arrival curtain has lifted (immediately if there is none). */
let curtainPromise: Promise<void> = Promise.resolve();
export const curtainDone = () => curtainPromise;

/** Run a callback once the page intro (preloader) has finished, or immediately if there is none. */
export function whenIntroDone(cb: () => void) {
  if (w.__umsemIntroDone) cb();
  else window.addEventListener('umsem:intro', cb, { once: true });
}

export function markIntroDone() {
  if (w.__umsemIntroDone) return;
  w.__umsemIntroDone = true;
  window.dispatchEvent(new Event('umsem:intro'));
}

/**
 * Safe to call more than once (BaseLayout calls it on every page, and a page may call it
 * again to get the Lenis instance); only the first call does any work.
 */
export function initMotion(): Lenis | null {
  if (w.__umsemMotion) return w.__umsemMotion.lenis;
  w.__motionReady = true;
  const html = document.documentElement;

  if (prefersReducedMotion() || !html.classList.contains('motion')) {
    html.classList.remove('motion', 'is-arriving');
    w.__umsemMotion = { lenis: null };
    return null;
  }

  lenis = new Lenis({ lerp: 0.14 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // Hold the page still while a preloader is on screen
  if (document.querySelector('[data-preloader]') && !w.__umsemIntroDone) {
    lenis.stop();
    whenIntroDone(() => lenis?.start());
  }
  w.__umsemMotion = { lenis };

  initPageTransitions();
  // Pages without a preloader count as "intro done" once the curtain has lifted
  if (!document.querySelector('[data-preloader]')) curtainPromise.then(markIntroDone);

  initPageIntro();
  initScrollProgress();
  initSplits();
  initReveals();
  initClipReveals();
  initCounters();
  initParallax();
  initMarquees();
  initScrubWords();
  initHorizontalScroll();

  if (hasFinePointer()) {
    initCursor();
    initHoverList();
  }

  initDialogLock();
  initLayoutRefresh();

  document.fonts?.ready.then(() => ScrollTrigger.refresh(true));
  window.addEventListener('load', () => ScrollTrigger.refresh(true));

  return lenis;
}

/* ---------------------------------------------------------------- */

function initPageTransitions() {
  const curtain = document.querySelector<HTMLElement>('[data-curtain]');
  if (!curtain) return;
  const html = document.documentElement;
  const label = curtain.querySelector<HTMLElement>('[data-curtain-label]');
  const arriving = html.classList.contains('is-arriving');

  gsap.set(curtain, { yPercent: arriving ? 0 : 100, y: 0, autoAlpha: arriving ? 1 : 0 });
  html.classList.remove('is-arriving');

  if (arriving) {
    try {
      sessionStorage.removeItem(TRANSITION_KEY);
    } catch {
      /* ignore */
    }
    curtainPromise = new Promise((resolve) => {
      gsap
        .timeline({ onComplete: resolve })
        .to(curtain, { yPercent: -100, duration: 0.3, ease: 'power2.inOut' })
        .set(curtain, { autoAlpha: 0, yPercent: 100 });
    });
  }

  let leaving = false;

  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href]');
    if (!a) return;
    if ((a.target && a.target !== '_self') || a.hasAttribute('download')) return;
    if (a.hasAttribute('data-no-transition')) return;

    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;
    if (leaving) {
      e.preventDefault();
      return;
    }
    // Keep native fragment history and focus, and release any in-flight wheel scroll.
    if (url.pathname === location.pathname && url.search === location.search) {
      if (url.hash || a.getAttribute('href')?.startsWith('#')) lenis?.reset();
      return;
    }

    e.preventDefault();
    leaving = true;
    if (label) {
      label.textContent = (a.dataset.transitionLabel || a.textContent || '').trim().slice(0, 40);
    }
    lenis?.reset();
    lenis?.lock();
    gsap
      .timeline()
      .set(curtain, { autoAlpha: 1, yPercent: 100 })
      .to(curtain, { yPercent: 0, duration: 0.24, ease: 'power2.inOut' })
      .call(
        () => {
          try {
            sessionStorage.setItem(TRANSITION_KEY, '1');
          } catch {
            /* ignore */
          }
          location.assign(url.href);
        },
        [],
        '+=0.2'
      );
  });

  // Coming back via the back/forward cache: the page was frozen mid-transition
  window.addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    leaving = false;
    gsap.set(curtain, { autoAlpha: 0, yPercent: 100 });
    if (label) label.textContent = '';
    lenis?.unlock();
    lenis?.reset();
  });
}

function initPageIntro() {
  const hero = document.querySelector<HTMLElement>('[data-page-hero]');
  if (!hero) return;

  whenIntroDone(() => {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

    const word = hero.querySelector('[data-intro-word]');
    if (word) {
      tl.fromTo(word, { autoAlpha: 0, yPercent: 35 }, { autoAlpha: 1, yPercent: 0, duration: 1.7 }, 0);
    }

    hero.querySelectorAll<HTMLElement>('[data-intro-title]').forEach((title) => {
      const split = SplitText.create(title, { type: 'lines', mask: 'lines', linesClass: 'split-line' });
      gsap.set(title, { autoAlpha: 1 });
      // Keep the split after the intro (reverting now can re-wrap hyphenated words and make the
      // title jump). Restore the natural text on the next resize so it can reflow freely.
      tl.from(
        split.lines,
        {
          yPercent: 140,
          duration: 1.2,
          stagger: 0.08,
          onComplete: () =>
            window.addEventListener('resize', () => split.revert(), { once: true }),
        },
        0.12
      );
    });

    const fades = hero.querySelectorAll('[data-intro]');
    if (fades.length) {
      tl.fromTo(fades, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.55, stagger: 0.04 }, 0.1);
    }
  });
}

/** Stop smooth scrolling while a modal <dialog> (e.g. the gallery lightbox) is open. */
function initDialogLock() {
  const sync = () => {
    if (document.querySelector('dialog[open]')) lenis?.stop();
    else lenis?.start();
  };
  new MutationObserver((records) => {
    if (records.some((r) => (r.target as Element).tagName === 'DIALOG')) sync();
  }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] });
}

/** Filters, accordions and lazy images change page height: keep trigger positions in sync. */
function initLayoutRefresh() {
  let last = document.body.scrollHeight;
  ScrollTrigger.addEventListener('refresh', () => {
    last = document.body.scrollHeight;
  });
  new ResizeObserver(() => {
    const height = document.body.scrollHeight;
    if (Math.abs(height - last) < 2) return;
    last = height;
    ScrollTrigger.refresh(true);
  }).observe(document.body);
}

/* ---------------------------------------------------------------- */

function initScrollProgress() {
  document.querySelectorAll<HTMLElement>('[data-scroll-progress]').forEach((bar) => {
    gsap.fromTo(
      bar,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
      }
    );
  });
}

function initSplits() {
  document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      autoSplit: true,
      linesClass: 'split-line',
      onSplit(self) {
        gsap.set(el, { autoAlpha: 1 });
        return gsap.from(self.lines, {
          yPercent: 140,
          duration: 1.15,
          ease: 'expo.out',
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        });
      },
    });
  });
}

function initReveals() {
  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.fromTo(
      el,
      { autoAlpha: 0, y: 48 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 1.1,
        ease: 'power3.out',
        delay: parseFloat(el.dataset.delay || '0'),
        clearProps: 'transform', // so CSS hover transforms work afterwards
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      }
    );
  });

  document.querySelectorAll<HTMLElement>('[data-reveal-stagger]').forEach((el) => {
    gsap.set(el, { autoAlpha: 1 });
    gsap.fromTo(
      el.children,
      { autoAlpha: 0, y: 40 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.09,
        clearProps: 'transform',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      }
    );
  });
}

function initClipReveals() {
  document.querySelectorAll<HTMLElement>('[data-clip]').forEach((el) => {
    const media = el.querySelector('img, video');
    const endRadius = el.dataset.clipRadius || '18px';
    const tl = gsap.timeline({
      scrollTrigger: { trigger: el, start: 'top 92%', end: 'top 12%', scrub: 1 },
    });
    tl.fromTo(
      el,
      { clipPath: 'inset(16% 20% 16% 20% round 400px)' },
      { clipPath: `inset(0% 0% 0% 0% round ${endRadius})`, ease: 'none' },
      0
    );
    if (media) tl.fromTo(media, { scale: 1.32 }, { scale: 1, ease: 'none' }, 0);
  });
}

function initCounters() {
  document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
    const raw = el.dataset.count || '0';
    const target = parseFloat(raw);
    const decimals = raw.includes('.') ? raw.split('.')[1].length : 0;
    const suffix = el.dataset.suffix || '';
    const obj = { v: 0 };
    const render = () => {
      el.textContent = obj.v.toFixed(decimals) + suffix;
    };
    render();
    // In a page header, count along with the header intro instead of on scroll
    if (el.closest('[data-page-hero]')) {
      whenIntroDone(() =>
        gsap.to(obj, { v: target, duration: 1.8, delay: 0.55, ease: 'power3.out', onUpdate: render })
      );
      return;
    }
    gsap.to(obj, {
      v: target,
      duration: 1.8,
      ease: 'power3.out',
      onUpdate: render,
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  });
}

function initParallax() {
  document.querySelectorAll<HTMLElement>('[data-speed]').forEach((el) => {
    const speed = parseFloat(el.dataset.speed || '0.15');
    gsap.fromTo(
      el,
      { yPercent: speed * 50 },
      {
        yPercent: -speed * 50,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
      }
    );
  });
}

function initMarquees() {
  document.querySelectorAll<HTMLElement>('[data-marquee]').forEach((el) => {
    const track = el.querySelector<HTMLElement>('[data-marquee-track]');
    if (!track) return;
    const base = parseFloat(el.dataset.marquee || '1');
    const wrap = gsap.utils.wrap(-50, 0);
    let x = 0;
    let dir = 1;

    const setPosition = gsap.quickSetter(track, 'xPercent');
    const tick = (_time: number, deltaTime: number) => {
      const dt = Math.min(deltaTime, 50);
      const v = lenis?.velocity ?? 0;
      if (Math.abs(v) > 0.1) dir = Math.sign(v);
      const speed = (0.035 + Math.min(Math.abs(v) * 0.02, 0.6)) * base * dir;
      x = wrap(x - speed * dt * 0.1);
      setPosition(x);
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) gsap.ticker.add(tick);
      else gsap.ticker.remove(tick);
    });
    observer.observe(el);
  });
}

function initScrubWords() {
  document.querySelectorAll<HTMLElement>('[data-scrub-words]').forEach((el) => {
    const split = SplitText.create(el, { type: 'words', wordsClass: 'scrub-word' });
    gsap.fromTo(
      split.words,
      { opacity: 0.14 },
      {
        opacity: 1,
        ease: 'none',
        stagger: 0.05,
        scrollTrigger: { trigger: el, start: 'top 78%', end: 'bottom 45%', scrub: true },
      }
    );
  });
}

function initHorizontalScroll() {
  const mm = gsap.matchMedia();
  mm.add('(min-width: 900px) and (hover: hover) and (pointer: fine)', () => {
    const listeners = new AbortController();
    document.querySelectorAll<HTMLElement>('[data-hscroll]').forEach((section) => {
      const track = section.querySelector<HTMLElement>('[data-hscroll-track]');
      const bar = section.querySelector<HTMLElement>('[data-hscroll-bar]');
      if (!track) return;

      const distance = () => Math.max(0, track.scrollWidth - track.clientWidth);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      tl.to(track, { x: () => -distance(), ease: 'none' }, 0);
      if (bar) tl.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: 'none' }, 0);

      // The final link is clipped until the pinned track reaches the end.
      track.addEventListener('focusin', (event) => {
        const link = event.target as HTMLElement;
        if (link.getBoundingClientRect().right > section.getBoundingClientRect().right) {
          const trigger = tl.scrollTrigger;
          if (trigger) lenis?.scrollTo(trigger.end, { immediate: true });
        }
      }, { signal: listeners.signal });
    });
    return () => listeners.abort();
  });
}

function initHoverList() {
  document.querySelectorAll<HTMLElement>('[data-hover-list]').forEach((list) => {
    const media = list.querySelector<HTMLElement>('[data-hover-media]');
    if (!media) return;
    const rows = [...list.querySelectorAll<HTMLElement>('[data-hover-row]')];
    const imgs = [...media.querySelectorAll<HTMLElement>('[data-hover-img]')];

    gsap.set(media, { xPercent: -50, yPercent: -50, autoAlpha: 0, scale: 0.8 });
    const xTo = gsap.quickTo(media, 'x', { duration: 0.6, ease: 'power3' });
    const yTo = gsap.quickTo(media, 'y', { duration: 0.6, ease: 'power3' });
    const rotTo = gsap.quickTo(media, 'rotation', { duration: 0.8, ease: 'power3' });
    let lastX = 0;

    list.addEventListener('pointermove', (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
      rotTo(gsap.utils.clamp(-8, 8, (e.clientX - lastX) * 0.6));
      lastX = e.clientX;
    });

    rows.forEach((row, i) => {
      row.addEventListener('pointerenter', () => {
        imgs.forEach((img, j) => img.classList.toggle('active', i === j));
        gsap.to(media, { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'power3.out', overwrite: 'auto' });
      });
    });

    list.addEventListener('pointerleave', () => {
      gsap.to(media, { autoAlpha: 0, scale: 0.8, duration: 0.35, ease: 'power2.in', overwrite: 'auto' });
    });
  });
}

function initCursor() {
  const dot = document.createElement('div');
  dot.className = 'cursor-dot';
  const ring = document.createElement('div');
  ring.className = 'cursor-ring';
  const label = document.createElement('span');
  label.className = 'cursor-label';
  ring.appendChild(label);
  document.body.append(ring, dot);
  document.documentElement.classList.add('has-cursor');

  gsap.set([dot, ring], { xPercent: -50, yPercent: -50, autoAlpha: 0 });
  const dotX = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power3' });
  const dotY = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power3' });
  const ringX = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3' });
  const ringY = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3' });
  let visible = false;

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    if (!visible) {
      gsap.set([dot, ring], { x: e.clientX, y: e.clientY });
      gsap.to([dot, ring], { autoAlpha: 1, duration: 0.3 });
      visible = true;
    }
    dotX(e.clientX);
    dotY(e.clientY);
    ringX(e.clientX);
    ringY(e.clientY);
  });

  document.documentElement.addEventListener('mouseleave', () => {
    gsap.to([dot, ring], { autoAlpha: 0, duration: 0.3 });
    visible = false;
  });

  document.addEventListener('pointerover', (e) => {
    const target = (e.target as Element | null)?.closest(
      'a, button, summary, label, [data-cursor]'
    );
    if (!target) {
      ring.classList.remove('is-hover', 'has-label');
      return;
    }
    ring.classList.add('is-hover');
    const text = target.getAttribute('data-cursor');
    if (text) {
      label.textContent = text;
      ring.classList.add('has-label');
    } else {
      ring.classList.remove('has-label');
    }
  });

  window.addEventListener('pointerdown', () => ring.classList.add('is-down'));
  window.addEventListener('pointerup', () => ring.classList.remove('is-down'));
}
