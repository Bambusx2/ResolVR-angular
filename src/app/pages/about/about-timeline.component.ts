import { AfterViewInit, Component, ElementRef, Inject, NgZone, OnDestroy, PLATFORM_ID, ViewChild } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

interface Milestone { when: string; title: string; body: string; client?: boolean; }

/**
 * The story so far, as a line that draws itself while the section scrolls through the screen.
 * Each milestone lights when the line reaches it. Horizontal on desktop, vertical on phones.
 * Dates come from the tenures the case studies state; no names of people.
 */
@Component({
  selector: 'app-about-timeline',
  standalone: true,
  template: `
    <div #root class="tl">
      <div class="tl__rail" aria-hidden="true"><i class="tl__fill"></i></div>
      <ol class="tl__list">
        @for (m of milestones; track m.when) {
          <li class="tl__item" [class.tl__item--client]="m.client">
            <span class="tl__dot" aria-hidden="true"></span>
            <p class="tl__when">{{ m.when }}</p>
            <h3 class="tl__title">{{ m.title }}</h3>
            <p class="tl__body">{{ m.body }}</p>
          </li>
        }
      </ol>
    </div>
  `,
  styles: [`
    :host { display: block; }
    .tl { position: relative; --dot: 14px; }
    .tl__rail { position: absolute; left: 0; right: 0; top: calc(var(--dot) / 2 - 1px); height: 2px; background: var(--color-rule); }
    .tl__fill { position: absolute; inset: 0; background: var(--color-accent); transform: scaleX(var(--p, 1)); transform-origin: left; }
    .tl__list { position: relative; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: var(--space-lg); }
    .tl__item { display: grid; gap: var(--space-2xs); align-content: start; }
    .tl__dot { width: var(--dot); height: var(--dot); margin-bottom: var(--space-md); border: 2px solid var(--color-rule); border-radius: 50%; background: var(--color-paper); transition: border-color var(--dur-long) var(--ease-out), background-color var(--dur-long) var(--ease-out), transform var(--dur-long) var(--ease-out); }
    .tl__when { font: 600 var(--text-sm)/1.3 var(--font-display); font-variant-numeric: tabular-nums; color: var(--color-muted); }
    .tl__title { font: 600 var(--text-lg)/1.3 var(--font-display); color: var(--color-ink); }
    .tl__body { max-width: 30ch; font-size: var(--text-md); color: var(--color-ink-2); }
    .tl__when, .tl__title, .tl__body { transition: opacity var(--dur-long) var(--ease-out), transform var(--dur-long) var(--ease-out); }

    /* lit: the line has reached this milestone */
    .tl__item.is-on .tl__dot { border-color: var(--color-accent); background: var(--color-accent); transform: scale(1.15); }
    .tl__item--client.is-on .tl__dot { border-color: var(--color-purple); background: var(--color-purple); }
    .tl__item.is-on .tl__when { color: var(--color-accent-text); }
    .tl__item--client.is-on .tl__when { color: var(--color-purple); }
    /* waiting: only once the script runs, so without it every milestone simply shows */
    .tl.is-live .tl__item:not(.is-on) .tl__when,
    .tl.is-live .tl__item:not(.is-on) .tl__title,
    .tl.is-live .tl__item:not(.is-on) .tl__body { opacity: 0.35; transform: translateY(8px); }

    @media (max-width: 60rem) {
      .tl { padding-left: calc(var(--dot) + var(--space-md)); }
      .tl__rail { left: calc(var(--dot) / 2 - 1px); right: auto; top: 4px; bottom: 4px; width: 2px; height: auto; }
      .tl__fill { transform: scaleY(var(--p, 1)); transform-origin: top; }
      .tl__list { grid-template-columns: minmax(0, 1fr); gap: var(--space-xl); }
      .tl__item { position: relative; }
      .tl__dot { position: absolute; left: calc(-1 * (var(--dot) + var(--space-md))); top: 2px; margin: 0; }
      .tl__body { max-width: 46ch; }
    }
    @media (prefers-reduced-motion: reduce) {
      .tl__dot, .tl__when, .tl__title, .tl__body { transition: none; }
      .tl.is-live .tl__item:not(.is-on) .tl__when,
      .tl.is-live .tl__item:not(.is-on) .tl__title,
      .tl.is-live .tl__item:not(.is-on) .tl__body { transform: none; }
    }
  `]
})
export class AboutTimelineComponent implements AfterViewInit, OnDestroy {
  @ViewChild('root', { static: true }) root!: ElementRef<HTMLElement>;

  readonly milestones: Milestone[] = [
    { when: 'Before 2023', title: 'Inside Iskratel', body: 'From telecom to leading IoT, smart city, smart building and smart grid projects.' },
    { when: '2023', title: 'ResolVR is founded', body: 'Remote-first from day one, working with clients directly and through partner companies.' },
    { when: '2023 – 2025', title: 'Retail', body: "Two years inside SPAR ICS's development team." },
    { when: '2025', title: 'Digital banking', body: "Leading development inside Crealogix's team." },
    { when: '2026', title: 'Automotive retail IT', body: 'A team engagement with Porsche Informatik begins.' },
    { when: 'Today', title: '50+ projects', body: 'For 20+ clients in 15+ industries, across Europe and the US.', client: true }
  ];

  private raf = 0;
  private last = -1;
  private shown = -1;

  constructor(private zone: NgZone, @Inject(PLATFORM_ID) private platformId: object) {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const el = this.root.nativeElement;
    el.classList.add('is-live');
    el.style.setProperty('--p', '0');
    this.zone.runOutsideAngular(() => {
      const loop = () => { this.frame(); this.raf = requestAnimationFrame(loop); };
      this.raf = requestAnimationFrame(loop);
    });
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.raf);
  }

  private frame(): void {
    const el = this.root.nativeElement;
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    if (r.bottom < -vh || r.top > vh * 2) return;
    const vertical = window.innerWidth <= 960;
    // desktop: draws while the row climbs from 85% to 45% of the screen; phones: as the list passes the middle
    const target = vertical
      ? clamp((vh * 0.6 - r.top) / Math.max(1, r.height))
      : clamp((vh * 0.85 - r.top) / (vh * 0.4));
    // glide toward the scroll position, so the line never jumps with the wheel
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const p = this.shown < 0 || reduce ? target : this.shown + (target - this.shown) * 0.12;
    this.shown = Math.abs(p - target) < 0.001 ? target : p;
    if (Math.abs(this.shown - this.last) < 0.0005) return;
    this.last = this.shown;
    el.style.setProperty('--p', String(this.shown));

    // a milestone lights once the line reaches its dot
    const items = el.querySelectorAll<HTMLElement>('.tl__item');
    const n = items.length;
    items.forEach((li, i) => {
      const at = vertical ? (li.offsetTop + 8) / Math.max(1, el.offsetHeight) : i / (n - 1) * 0.98;
      li.classList.toggle('is-on', this.shown >= at);
    });
  }
}
