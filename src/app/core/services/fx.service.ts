import { Injectable, NgZone, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/**
 * Site-wide motion: scroll reveals, the card spotlight and counting figures.
 * Runs outside Angular so it never triggers change detection.
 * Content is visible by default; motion is added only when scripting runs and the visitor allows motion.
 */
@Injectable({ providedIn: 'root' })
export class FxService {
  private io?: IntersectionObserver;
  private started = false;

  /** Elements that reveal on scroll without each page opting in. */
  private readonly auto = [
    'main .head', 'main .card', 'main .rows > li', 'main .steps > li', 'main .stats > *',
    'main .quote', 'main .frame', 'main [data-reveal]'
  ].join(',');

  constructor(private zone: NgZone, @Inject(PLATFORM_ID) private platformId: object) {}

  start(): void {
    if (this.started || !isPlatformBrowser(this.platformId)) return;
    this.started = true;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.zone.runOutsideAngular(() => {
      this.spotlight();
      if (reduce || !('IntersectionObserver' in window)) return;

      document.documentElement.classList.add('fx');
      this.io = new IntersectionObserver(entries => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.classList.add('is-in');
          this.countUp(el);
          this.io!.unobserve(el);
        }
      }, { rootMargin: '0px', threshold: 0.05 });

      const scan = () => this.scan();
      scan();
      const main = document.querySelector('main') ?? document.body;
      let queued = false;
      new MutationObserver(() => {
        if (queued) return;
        queued = true;
        requestAnimationFrame(() => { queued = false; scan(); });
      }).observe(main, { childList: true, subtree: true });
    });
  }

  private scan(): void {
    document.querySelectorAll<HTMLElement>(this.auto).forEach(el => {
      if (el.dataset['fx']) return;
      el.dataset['fx'] = '1';
      if (!el.hasAttribute('data-reveal')) el.setAttribute('data-reveal', '');
      // stagger siblings of the same kind
      const parent = el.parentElement;
      if (parent && !el.style.getPropertyValue('--i')) {
        const idx = Array.prototype.indexOf.call(parent.children, el);
        el.style.setProperty('--i', String(Math.min(idx, 6)));
      }
      // already on screen: show at once, no flash
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) {
        requestAnimationFrame(() => { el.classList.add('is-in'); this.countUp(el); });
      } else {
        this.io!.observe(el);
      }
    });
  }

  /** Counts "90%", "10+", "50+" up from zero once, keeping prefix and suffix. */
  private countUp(root: HTMLElement): void {
    const targets = root.matches('[data-count], .stats b') ? [root] : Array.from(root.querySelectorAll<HTMLElement>('[data-count], .stats b'));
    for (const el of targets) {
      if (el.dataset['counted']) continue;
      el.dataset['counted'] = '1';
      const text = el.textContent ?? '';
      const m = text.match(/^(\D*)(\d+(?:[.,]\d+)?)(.*)$/s);
      if (!m) continue;
      const [, pre, num, post] = m;
      const end = parseFloat(num.replace(',', '.'));
      if (!isFinite(end) || end === 0 || end >= 2000) continue; // leave years alone
      const decimals = num.includes('.') || num.includes(',') ? 1 : 0;
      const t0 = performance.now();
      const dur = 1400;
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 4);
        el.textContent = pre + (end * eased).toFixed(decimals) + post;
        if (p < 1) requestAnimationFrame(tick); else el.textContent = text;
      };
      requestAnimationFrame(tick);
    }
  }

  /** Feeds the pointer position to the card under it, for the spotlight and lit edge. */
  private spotlight(): void {
    if (!window.matchMedia('(hover: hover)').matches) return;
    document.addEventListener('pointermove', (ev: PointerEvent) => {
      const card = (ev.target as Element | null)?.closest?.('.card, [data-spot]') as HTMLElement | null;
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${ev.clientX - r.left}px`);
      card.style.setProperty('--my', `${ev.clientY - r.top}px`);
    }, { passive: true });
  }
}
