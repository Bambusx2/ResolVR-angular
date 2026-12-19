import { AfterViewInit, Component, ElementRef, Inject, NgZone, OnDestroy, PLATFORM_ID, ViewChild } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const range = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
const easeOut = (t: number) => 1 - (1 - t) ** 3;
const easeInOut = (t: number) => t * t * (3 - 2 * t);
/** A point on a quadratic curve from a through control c to b. */
const quad = (a: number[], c: number[], b: number[], t: number) => [
  (1 - t) ** 2 * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0],
  (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1]
];

interface Step { title: string; body: string; }

/**
 * "How it runs": a pinned stage that plays an engagement as the visitor scrolls.
 * ResolVR sits left, the client's team right. Your message comes in (purple), an NDA links
 * the two, three of our engineers travel into your team, then rings for the years together
 * close around it. One requestAnimationFrame loop outside Angular; the scroll position is eased
 * toward, so the scene glides; reduced motion follows the scrollbar exactly.
 */
@Component({
  selector: 'app-engagement-path',
  standalone: true,
  templateUrl: './engagement-path.component.html',
  styleUrl: './engagement-path.component.css'
})
export class EngagementPathComponent implements AfterViewInit, OnDestroy {
  @ViewChild('stage', { static: true }) stage!: ElementRef<HTMLElement>;

  readonly steps: Step[] = [
    { title: 'You write to us', body: 'A few lines about what you are building. We reply within one business day.' },
    { title: 'NDA, then a call', body: 'We sign your NDA before the first detailed call, then scope the work with you.' },
    { title: 'Engineers join your team', body: 'Within days, not months: in your stand-ups, on your hours, in your workflow.' },
    { title: 'A team that stays', body: '5+ years with Iskratel, 3+ with Kontron, 1.5 with Crealogix, and counting.' }
  ];

  // 0.00–0.05  the stage settles
  // 0.05–0.93  four equal beats: message in, NDA link, engineers join, years ring around
  // 0.93–1.00  the finished scene holds before the stage unpins
  private readonly window: [number, number] = [0.05, 0.93];

  // where our engineers land: the gaps in your team's ring, facing ResolVR
  private readonly slots = [[434.7, 171.5], [412.9, 238.5], [470, 280]];
  private readonly controls = [[300, 120], [290, 220], [300, 330]];
  private readonly hub = [120, 220];
  // the years, as a share of the outer ring (6 years = a full turn)
  private readonly years = [5 / 6, 3 / 6, 1.5 / 6];

  private raf = 0;
  private shown = -1;
  private current = -1;
  private reduced = false;
  private tailFor = '';

  constructor(private zone: NgZone, @Inject(PLATFORM_ID) private platformId: object) {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.zone.runOutsideAngular(() => {
      const loop = () => { this.frame(); this.raf = requestAnimationFrame(loop); };
      this.raf = requestAnimationFrame(loop);
    });
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.raf);
  }

  private frame(): void {
    const root = this.stage.nativeElement;
    const rect = root.getBoundingClientRect();
    const vh = window.innerHeight;
    if (rect.bottom < -vh || rect.top > vh * 2) return;
    this.fitTail(root, vh);
    const target = clamp(-rect.top / Math.max(1, rect.height - vh));

    // glide toward the scroll position; snap when close, or always under reduced motion
    const next = this.shown < 0 || this.reduced ? target : this.shown + (target - this.shown) * 0.14;
    const p = Math.abs(next - target) < 0.0005 ? target : next;
    if (Math.abs(p - this.shown) < 0.00002) return;
    this.shown = p;
    this.render(root, range(p, ...this.window) * this.steps.length);
  }

  /**
   * The pinned frame is a full screen tall and its content sits in the middle, so the frame ends
   * with empty space that depends on the screen height. Pull the next section up by that space,
   * less one normal gap, so the technologies always follow at the same distance.
   */
  private fitTail(root: HTMLElement, vh: number): void {
    const key = `${window.innerWidth}x${vh}`;
    if (key === this.tailFor) return;
    const pin = root.querySelector<HTMLElement>('.path__pin');
    const grid = root.querySelector<HTMLElement>('.path__grid');
    if (!pin || !grid) return;
    this.tailFor = key;
    const empty = pin.getBoundingClientRect().bottom - grid.getBoundingClientRect().bottom;
    const gap = window.innerWidth > 960 ? 72 : 48;
    root.style.marginBottom = `${Math.min(0, gap - empty)}px`;
  }

  private render(root: HTMLElement, u: number): void {
    const q = <T extends Element>(s: string) => root.querySelector<T>(s)!;
    const qa = <T extends Element>(s: string) => [...root.querySelectorAll<T>(s)];

    // 1 · your message travels to ResolVR
    const b1 = easeInOut(range(u, 0.1, 0.9));
    const [mx, my] = quad([470, 100], [300, 10], [120, 176], b1);
    const msg = q<SVGCircleElement>('.path__msg');
    msg.setAttribute('cx', String(mx));
    msg.setAttribute('cy', String(my));
    msg.style.opacity = String(range(u, 0, 0.1) * (1 - range(u, 0.9, 1)));
    q('.path__hub').classList.toggle('is-on', u >= 0.9);

    // 2 · the NDA links the teams
    const b2 = easeOut(range(u, 1, 1.8));
    q<SVGLineElement>('.path__link').style.strokeDashoffset = String(1 - b2);
    const nda = q<SVGGElement>('.path__nda');
    const k2 = easeOut(range(u, 1.3, 1.9));
    nda.style.opacity = String(k2);
    nda.style.transform = `translate(256px, 220px) scale(${0.6 + 0.4 * k2})`;

    // 3 · three engineers travel into your team, one after another
    qa<SVGCircleElement>('.path__eng').forEach((dot, i) => {
      const k = easeInOut(range(u, 2 + i * 0.18, 2.55 + i * 0.18));
      const [x, y] = quad(this.hub, this.controls[i], this.slots[i], k);
      dot.setAttribute('cx', String(x));
      dot.setAttribute('cy', String(y));
      dot.style.opacity = String(range(u, 1.95 + i * 0.18, 2.1 + i * 0.18));
    });
    q('.path__team').classList.toggle('is-on', u >= 2.9);

    // 4 · the years together ring around your team
    qa<SVGCircleElement>('.path__years circle').forEach((ring, i) => {
      const k = easeOut(range(u, 3 + i * 0.15, 3.7 + i * 0.15));
      ring.style.strokeDasharray = `${this.years[i] * k} 1`;
    });
    q<SVGGElement>('.path__legend').style.opacity = String(range(u, 3.5, 3.9));

    // the copy: one step at a time, and the progress bars
    const active = clamp(Math.floor(u), 0, this.steps.length - 1);
    qa<HTMLElement>('.path__bar > i').forEach((bar, i) => {
      bar.style.transform = `scaleX(${clamp(u - i)})`;
    });
    if (active !== this.current) {
      this.current = active;
      q('.path__now').textContent = String(active + 1);
      qa('.path__step').forEach((li, i) => li.classList.toggle('is-active', i === active));
    }
  }
}
