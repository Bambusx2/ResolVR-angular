import { AfterViewInit, Component, ElementRef, Inject, NgZone, OnDestroy, PLATFORM_ID, ViewChild } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const range = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
const easeOut = (t: number) => 1 - (1 - t) ** 3;

interface Tenure { client: string; years: number; label: string; }

/**
 * Years together, drawn: one purple bar per team engagement, filling as the section scrolls
 * through the screen, with the figure counting up beside it. Not pinned. Every figure is the one
 * the case studies state; the bars are drawn to a 6-year scale.
 */
@Component({
  selector: 'app-tenure-bars',
  standalone: true,
  template: `
    <div #root class="tb">
      <p class="tb__title" id="tb-title">Years together, per team engagement</p>
      <ul class="tb__rows" aria-labelledby="tb-title">
        @for (t of tenures; track t.client) {
          <li class="tb__row">
            <span class="tb__client">{{ t.client }}</span>
            <span class="tb__track" aria-hidden="true"><i class="tb__bar" [style.--w]="t.years / scale"></i></span>
            <span class="tb__value"><span class="tb__num" aria-hidden="true">{{ t.label }}</span><span class="visually-hidden">{{ t.label }}</span></span>
          </li>
        }
      </ul>
      <p class="tb__scale" aria-hidden="true"><span>0</span><span>{{ scale }} years</span></p>
    </div>
  `,
  styles: [`
    :host { display: block; }
    .tb__title { margin-bottom: var(--space-lg); font: 600 var(--text-lg)/1.3 var(--font-display); color: var(--color-ink); }
    .tb__rows { display: grid; gap: var(--space-md); }
    .tb__row { display: grid; grid-template-columns: minmax(8rem, 12rem) minmax(0, 1fr) 4.5rem; gap: var(--space-md); align-items: center; }
    .tb__client { font-weight: 600; color: var(--color-ink); }
    .tb__track { position: relative; height: 14px; border-radius: var(--radius-pill); background: var(--color-paper-2); overflow: hidden; }
    .tb__bar { position: absolute; inset: 0 auto 0 0; width: calc(var(--w) * 100%); min-width: 6px; border-radius: inherit; background: var(--color-purple); transform: scaleX(var(--k, 1)); transform-origin: left; }
    .tb__value { font: 700 var(--text-lg)/1 var(--font-display); font-variant-numeric: tabular-nums; color: var(--color-purple); text-align: right; }
    .tb__scale { display: flex; justify-content: space-between; margin: var(--space-sm) 0 0 calc(min(12rem, 30%) + var(--space-md)); margin-right: calc(4.5rem + var(--space-md)); font-size: var(--text-sm); color: var(--color-muted); }
    @media (max-width: 40rem) {
      .tb__row { grid-template-columns: minmax(0, 1fr) 4rem; row-gap: var(--space-xs); }
      .tb__track { grid-column: 1 / -1; grid-row: 2; }
      .tb__scale { margin-left: 0; margin-right: 0; }
    }
  `]
})
export class TenureBarsComponent implements AfterViewInit, OnDestroy {
  @ViewChild('root', { static: true }) root!: ElementRef<HTMLElement>;

  readonly scale = 6;
  readonly tenures: Tenure[] = [
    { client: 'Iskratel', years: 5, label: '5+' },
    { client: 'Kontron', years: 3, label: '3+' },
    { client: 'SPAR ICS', years: 2, label: '2' },
    { client: 'Crealogix', years: 1.5, label: '1.5' },
    { client: 'Porsche Informatik', years: 0.1, label: 'New' }
  ];

  private raf = 0;
  private last = -1;

  constructor(private zone: NgZone, @Inject(PLATFORM_ID) private platformId: object) {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    // bars start empty only once the script runs, so without it the chart is simply full
    this.root.nativeElement.querySelectorAll<HTMLElement>('.tb__bar').forEach((b) => b.style.setProperty('--k', '0'));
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
    if (r.bottom < 0 || r.top > vh) return;
    // 0 when the chart's top reaches 90% of the screen, 1 when it reaches 35%
    const p = clamp((vh * 0.9 - r.top) / (vh * 0.55));
    if (Math.abs(p - this.last) < 0.0005) return;
    this.last = p;
    const bars = el.querySelectorAll<HTMLElement>('.tb__bar');
    const nums = el.querySelectorAll<HTMLElement>('.tb__num');
    this.tenures.forEach((t, i) => {
      const k = easeOut(range(p, i * 0.12, 0.6 + i * 0.12));
      bars[i].style.setProperty('--k', String(k));
      // the figure counts up with its bar; "+" and "New" stay as written
      if (t.label === 'New') nums[i].style.opacity = String(range(k, 0.6, 1));
      else nums[i].textContent = k >= 1 ? t.label : (t.years * k).toFixed(t.years % 1 ? 1 : 0);
    });
  }
}
