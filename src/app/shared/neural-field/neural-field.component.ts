import {
  AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, Inject, Input, NgZone, OnDestroy, PLATFORM_ID, ViewChild
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

interface Node { x: number; y: number; vx: number; vy: number; r: number; hue: 0 | 1; }
interface Signal { a: number; b: number; t: number; speed: number; }

/**
 * A living neural network: drifting nodes, links that form by proximity,
 * signals that travel along the links, and a pull towards the pointer.
 * Decorative only (aria-hidden). Pauses off screen; one still frame under reduced motion.
 */
@Component({
  selector: 'app-neural-field',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<canvas #cv aria-hidden="true"></canvas>`,
  styles: [`
    :host { position: absolute; inset: 0; display: block; pointer-events: none; }
    canvas { width: 100%; height: 100%; display: block; }
  `]
})
export class NeuralFieldComponent implements AfterViewInit, OnDestroy {
  /** Nodes per 10,000 px² of area. */
  @Input() density = 0.9;
  @Input() linkDistance = 150;

  @ViewChild('cv', { static: true }) cv!: ElementRef<HTMLCanvasElement>;

  private ctx!: CanvasRenderingContext2D;
  private nodes: Node[] = [];
  private signals: Signal[] = [];
  private w = 0; private h = 0; private dpr = 1;
  private raf = 0;
  private running = false;
  private visible = true;
  private pointer = { x: -9999, y: -9999, active: false };
  private cleanup: Array<() => void> = [];
  private reduce = false;

  // ResolVR teal and bone: the brand's own two inks, nothing else
  private readonly colors = ['46, 205, 184', '240, 233, 220'];

  constructor(private host: ElementRef<HTMLElement>, private zone: NgZone, @Inject(PLATFORM_ID) private platformId: object) {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const ctx = this.cv.nativeElement.getContext('2d');
    if (!ctx) return;
    this.ctx = ctx;
    this.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.zone.runOutsideAngular(() => {
      this.resize();
      const ro = new ResizeObserver(() => { this.resize(); if (!this.running) this.draw(); });
      ro.observe(this.host.nativeElement);
      this.cleanup.push(() => ro.disconnect());

      const io = new IntersectionObserver(([e]) => { this.visible = e.isIntersecting; this.toggle(); });
      io.observe(this.host.nativeElement);
      this.cleanup.push(() => io.disconnect());

      const onVis = () => this.toggle();
      document.addEventListener('visibilitychange', onVis);
      this.cleanup.push(() => document.removeEventListener('visibilitychange', onVis));

      const onMove = (e: PointerEvent) => {
        const r = this.host.nativeElement.getBoundingClientRect();
        const x = e.clientX - r.left, y = e.clientY - r.top;
        this.pointer.active = x >= 0 && y >= 0 && x <= r.width && y <= r.height;
        this.pointer.x = x; this.pointer.y = y;
      };
      const onLeave = () => { this.pointer.active = false; };
      window.addEventListener('pointermove', onMove, { passive: true });
      document.documentElement.addEventListener('pointerleave', onLeave);
      this.cleanup.push(() => { window.removeEventListener('pointermove', onMove); document.documentElement.removeEventListener('pointerleave', onLeave); });

      if (this.reduce) this.draw(); else this.toggle();
    });
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.raf);
    this.cleanup.forEach(f => f());
  }

  private toggle(): void {
    const should = !this.reduce && this.visible && document.visibilityState === 'visible';
    if (should && !this.running) { this.running = true; this.raf = requestAnimationFrame(this.loop); }
    else if (!should && this.running) { this.running = false; cancelAnimationFrame(this.raf); }
  }

  private resize(): void {
    const rect = this.host.nativeElement.getBoundingClientRect();
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pw = this.w, ph = this.h;
    this.w = Math.max(1, rect.width); this.h = Math.max(1, rect.height);
    // spread existing nodes over the new size, so a field born tiny fills out
    if (pw > 0 && ph > 0) {
      const sx = this.w / pw, sy = this.h / ph;
      for (const n of this.nodes) { n.x *= sx; n.y *= sy; }
    }
    const c = this.cv.nativeElement;
    c.width = Math.round(this.w * this.dpr); c.height = Math.round(this.h * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

    const target = Math.round(Math.min(130, Math.max(28, (this.w * this.h) / 10000 * this.density)));
    while (this.nodes.length < target) this.nodes.push(this.spawn());
    this.nodes.length = target;
    this.signals = this.signals.filter(s => s.a < target && s.b < target);
  }

  private spawn(): Node {
    const roll = Math.random();
    return {
      x: Math.random() * this.w, y: Math.random() * this.h,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      r: 1 + Math.random() * 1.8,
      hue: roll < 0.7 ? 0 : 1
    };
  }

  private loop = () => {
    if (!this.running) return;
    this.step();
    this.draw();
    this.raf = requestAnimationFrame(this.loop);
  };

  private step(): void {
    const { w, h, pointer } = this;
    for (const n of this.nodes) {
      if (pointer.active) {
        const dx = pointer.x - n.x, dy = pointer.y - n.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 220 * 220 && d2 > 1) {
          const f = 0.012 * (1 - Math.sqrt(d2) / 220);
          n.vx += dx * f * 0.02; n.vy += dy * f * 0.02;
        }
      }
      n.vx *= 0.995; n.vy *= 0.995;
      const sp = Math.hypot(n.vx, n.vy);
      if (sp < 0.08) { n.vx += (Math.random() - 0.5) * 0.04; n.vy += (Math.random() - 0.5) * 0.04; }
      if (sp > 1.2) { n.vx *= 0.9; n.vy *= 0.9; }
      n.x += n.vx; n.y += n.vy;
      if (n.x < -20) n.x = w + 20; else if (n.x > w + 20) n.x = -20;
      if (n.y < -20) n.y = h + 20; else if (n.y > h + 20) n.y = -20;
    }
    // fire new signals along existing links
    if (this.signals.length < 14 && Math.random() < 0.12) {
      const a = (Math.random() * this.nodes.length) | 0;
      const na = this.nodes[a];
      let best = -1, bestD = this.linkDistance;
      for (let i = 0; i < this.nodes.length; i++) {
        if (i === a) continue;
        const d = Math.hypot(this.nodes[i].x - na.x, this.nodes[i].y - na.y);
        if (d < bestD && Math.random() < 0.5) { best = i; bestD = d; }
      }
      if (best >= 0) this.signals.push({ a, b: best, t: 0, speed: 0.012 + Math.random() * 0.02 });
    }
    for (const s of this.signals) s.t += s.speed;
    // a finished signal hops on once in a while, so thoughts travel across the field
    const next: Signal[] = [];
    for (const s of this.signals) {
      if (s.t < 1) { next.push(s); continue; }
      if (Math.random() < 0.55) {
        const nb = this.nodes[s.b];
        for (let i = 0; i < this.nodes.length; i++) {
          if (i === s.a || i === s.b) continue;
          if (Math.hypot(this.nodes[i].x - nb.x, this.nodes[i].y - nb.y) < this.linkDistance) {
            next.push({ a: s.b, b: i, t: 0, speed: s.speed });
            break;
          }
        }
      }
    }
    this.signals = next;
  }

  private draw(): void {
    const { ctx, nodes, w, h, linkDistance: L, pointer } = this;
    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = 1;

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        if (Math.abs(dx) > L || Math.abs(dy) > L) continue;
        const d = Math.hypot(dx, dy);
        if (d > L) continue;
        const alpha = (1 - d / L) * 0.32;
        ctx.strokeStyle = `rgba(${this.colors[a.hue]}, ${alpha})`;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
      if (pointer.active) {
        const d = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        if (d < 200) {
          ctx.strokeStyle = `rgba(46, 205, 184, ${(1 - d / 200) * 0.55})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(pointer.x, pointer.y); ctx.stroke();
        }
      }
    }

    for (const n of nodes) {
      ctx.fillStyle = `rgba(${this.colors[n.hue]}, 0.85)`;
      ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fill();
    }

    ctx.globalCompositeOperation = 'lighter';
    for (const s of this.signals) {
      const a = nodes[s.a], b = nodes[s.b];
      if (!a || !b) continue;
      const x = a.x + (b.x - a.x) * s.t, y = a.y + (b.y - a.y) * s.t;
      const g = ctx.createRadialGradient(x, y, 0, x, y, 14);
      g.addColorStop(0, 'rgba(240, 233, 220, 0.95)');
      g.addColorStop(0.35, 'rgba(46, 205, 184, 0.35)');
      g.addColorStop(1, 'rgba(46, 205, 184, 0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, 14, 0, Math.PI * 2); ctx.fill();
      // a short bright trail along the link
      const tx = a.x + (b.x - a.x) * Math.max(0, s.t - 0.18), ty = a.y + (b.y - a.y) * Math.max(0, s.t - 0.18);
      const lg = ctx.createLinearGradient(tx, ty, x, y);
      lg.addColorStop(0, 'rgba(46, 205, 184, 0)');
      lg.addColorStop(1, 'rgba(240, 233, 220, 0.9)');
      ctx.strokeStyle = lg; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(x, y); ctx.stroke();
      ctx.lineWidth = 1;
    }
    ctx.globalCompositeOperation = 'source-over';
  }
}
