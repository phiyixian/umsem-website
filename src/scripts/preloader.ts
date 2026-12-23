import { gsap, markIntroDone, curtainDone } from './motion';

const STORAGE_KEY = 'umsem-intro';

function introAlreadySeen() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function rememberIntro() {
  try {
    sessionStorage.setItem(STORAGE_KEY, '1');
  } catch {
    /* private mode: ignore */
  }
}

/**
 * Counts 0 → 100 while the 3D scene loads, then wipes the preloader away.
 * Shown once per browser session; later visits skip straight to the hero.
 */
export async function runPreloader(waitFor: Promise<unknown>): Promise<void> {
  const el = document.querySelector<HTMLElement>('[data-preloader]');
  const motionOn = document.documentElement.classList.contains('motion');

  if (!el || !motionOn || introAlreadySeen()) {
    el?.remove();
    // Arriving from another page: let the transition curtain lift before the hero plays
    curtainDone().then(markIntroDone);
    return;
  }

  const count = el.querySelector<HTMLElement>('[data-pre-count]');
  const bar = el.querySelector<HTMLElement>('[data-pre-bar]');
  const obj = { v: 0 };
  const render = () => {
    const v = Math.round(obj.v);
    if (count) count.textContent = String(v).padStart(3, '0');
    if (bar) bar.style.transform = `scaleX(${obj.v / 100})`;
  };

  const ready = Promise.race([waitFor, new Promise((r) => setTimeout(r, 1200))]);

  await new Promise<void>((resolve) => {
    gsap.to(obj, {
      v: 82,
      duration: 0.65,
      ease: 'power2.inOut',
      onUpdate: render,
      onComplete: () => {
        ready.then(() => {
          gsap.to(obj, { v: 100, duration: 0.2, ease: 'power2.out', onUpdate: render, onComplete: resolve });
        });
      },
    });
  });

  rememberIntro();

  await new Promise<void>((resolve) => {
    gsap
      .timeline({
        onComplete: () => {
          el.remove();
          resolve();
        },
      })
      .to(el.querySelectorAll('[data-pre-fade]'), {
        y: -24,
        autoAlpha: 0,
        duration: 0.2,
        stagger: 0.025,
        ease: 'power2.in',
      })
      .to(el, { yPercent: -100, duration: 0.45, ease: 'power2.inOut' }, '-=0.05')
      .add(markIntroDone, '-=0.15');
  });
}
