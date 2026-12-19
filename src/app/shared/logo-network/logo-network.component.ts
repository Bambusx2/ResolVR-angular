import {
  AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, Inject, Input, NgZone, OnDestroy, PLATFORM_ID, ViewChild
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/**
 * knockout removes a logo's own background before it is inked white:
 * 'corner' drops pixels matching the top-left colour (a logo on a solid square),
 * 'dark' drops dark, unsaturated pixels (line art on a dark badge).
 * 'light' drops light pixels (a solid mark with light lettering: the letters become cut-outs).
 */
export interface NetworkLogo { src: string; name: string; knockout?: 'corner' | 'dark' | 'light'; }

interface Tile { logo: NetworkLogo; img?: HTMLCanvasElement; angle: number; ring: number; }
interface Signal { from: number; to: number; t: number; speed: number; }

/**
 * ResolVR's mark at the centre, the clients as nodes on a slowly turning orbit,
 * signals travelling between them. Decorative (aria-hidden); the page lists the clients as text.
 * Pauses off screen; under reduced motion it drifts at a third of the pace with fewer signals.
 */
@Component({
  selector: 'app-logo-network',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<canvas #cv aria-hidden="true"></canvas>`,
  styles: [`
    :host { position: relative; display: block; width: 100%; height: 100%; }
    canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
  `]
})
export class LogoNetworkComponent implements AfterViewInit, OnDestroy {
  @Input() logos: NetworkLogo[] = [];
  @Input() hub = 'assets/resolvr-logo.webp';

  @ViewChild('cv', { static: true }) cv!: ElementRef<HTMLCanvasElement>;

  private ctx!: CanvasRenderingContext2D;
  private tiles: Tile[] = [];
  private signals: Signal[] = [];
  private hubImg?: HTMLImageElement;
  private dust: { x: number; y: number; r: number; a: number }[] = [];
  private w = 0; private h = 0; private dpr = 1;
  private spin = 0;
  private tilt = 0.34; private tiltTarget = 0.34;
  private speedBoost = 0;
  private raf = 0; private running = false; private visible = true; private reduce = false;
  private last = 0;
  private cleanup: Array<() => void> = [];

  // brand inks: teal goes out from ResolVR, purple comes back from clients; navy sheet; rule
  private readonly teal = '46, 205, 184';
  private readonly purple = '155, 125, 255';
  private readonly sheet = '#0f1d38';
  private readonly edge = 'rgba(255, 255, 255, 0.12)';

  constructor(private host: ElementRef<HTMLElement>, private zone: NgZone, @Inject(PLATFORM_ID) private platformId: object) {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const ctx = this.cv.nativeElement.getContext('2d');
    if (!ctx) return;
    this.ctx = ctx;
    this.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // two rings: the inner one turns the other way, so the orbit never reads as a wheel
    const n = this.logos.length;
    const inner = Math.ceil(n * 0.42);
    this.tiles = this.logos.map((logo, i) => {
      const ring = i < inner ? 0 : 1;
      const k = ring === 0 ? i : i - inner;
      const count = ring === 0 ? inner : n - inner;
      return { logo, ring, angle: (k / count) * Math.PI * 2 + (ring ? 0.35 : 0) };
    });
    this.tiles.forEach(t => this.whiten(t));
    this.hubImg = new Image();
    this.hubImg.src = this.hub;
    for (let i = 0; i < 70; i++) this.dust.push({ x: Math.random(), y: Math.random(), r: 0.6 + Math.random() * 1.2, a: 0.15 + Math.random() * 0.35 });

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
        const ny = (e.clientY - r.top) / Math.max(1, r.height);
        const nx = (e.clientX - r.left) / Math.max(1, r.width);
        if (ny < -0.2 || ny > 1.4) return;
        this.tiltTarget = 0.26 + Math.min(1, Math.max(0, ny)) * 0.18;
        this.speedBoost = (nx - 0.5) * 0.6;
      };
      window.addEventListener('pointermove', onMove, { passive: true });
      this.cleanup.push(() => window.removeEventListener('pointermove', onMove));

      // redraw once images land, even when still
      const ready = () => { if (!this.running) this.draw(); };
      this.hubImg!.onload = ready;
      setTimeout(ready, 600);

      this.toggle();
    });
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.raf);
    this.cleanup.forEach(f => f());
  }

  /** Logos arrive in their own colours; the network shows them as one white ink. */
  private whiten(t: Tile): void {
    const img = new Image();
    img.onload = () => {
      // draw, find the visible pixels, crop to them, then paint them white
      const src = document.createElement('canvas');
      const scale = Math.min(1, 480 / Math.max(img.naturalWidth, 1));
      src.width = Math.max(1, Math.round(img.naturalWidth * scale));
      src.height = Math.max(1, Math.round(img.naturalHeight * scale));
      const sx = src.getContext('2d')!;
      sx.drawImage(img, 0, 0, src.width, src.height);
      const pixels = sx.getImageData(0, 0, src.width, src.height);
      const data = pixels.data;
      if (t.logo.knockout) {
        const [br, bg, bb] = [data[0], data[1], data[2]];
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i], g = data[i + 1], b = data[i + 2];
          const drop = t.logo.knockout === 'corner'
            ? Math.abs(r - br) + Math.abs(g - bg) + Math.abs(b - bb) < 90
            : t.logo.knockout === 'light'
              ? Math.min(r, g, b) > 200
              : Math.max(r, g, b) < 90 && Math.max(r, g, b) - Math.min(r, g, b) < 30;
          if (drop) data[i + 3] = 0;
        }
        sx.putImageData(pixels, 0, 0);
      }
      let x0 = src.width, y0 = src.height, x1 = -1, y1 = -1;
      for (let y = 0; y < src.height; y++) {
        for (let x = 0; x < src.width; x++) {
          if (data[(y * src.width + x) * 4 + 3] > 24) {
            if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
          }
        }
      }
      if (x1 < 0) return;
      const c = document.createElement('canvas');
      c.width = x1 - x0 + 1; c.height = y1 - y0 + 1;
      const x = c.getContext('2d')!;
      x.drawImage(src, x0, y0, c.width, c.height, 0, 0, c.width, c.height);
      x.globalCompositeOperation = 'source-in';
      x.fillStyle = '#ffffff';
      x.fillRect(0, 0, c.width, c.height);
      t.img = c;
      if (!this.running) this.draw();
    };
    img.src = t.logo.src;
  }

  private toggle(): void {
    // a slow drift runs even under reduced motion: no flashing, no sudden movement
    const should = this.visible && document.visibilityState === 'visible';
    if (should && !this.running) { this.running = true; this.last = performance.now(); this.raf = requestAnimationFrame(this.loop); }
    else if (!should && this.running) { this.running = false; cancelAnimationFrame(this.raf); }
  }

  private resize(): void {
    const rect = this.host.nativeElement.getBoundingClientRect();
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = Math.max(1, rect.width); this.h = Math.max(1, rect.height);
    const c = this.cv.nativeElement;
    c.width = Math.round(this.w * this.dpr); c.height = Math.round(this.h * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  private loop = (now: number) => {
    if (!this.running) return;
    const dt = Math.min(48, now - this.last) / 16.67;
    this.last = now;
    // a slow, calm orbit: about one turn a minute (half that pace with reduced motion, no pointer push)
    const pace = this.reduce ? 0.5 : 1;
    this.spin += (0.0017 + (this.reduce ? 0 : this.speedBoost * 0.0012)) * pace * dt;
    this.tilt += (this.tiltTarget - this.tilt) * 0.02 * dt;
    if (this.signals.length < (this.reduce ? 3 : 6) && Math.random() < (this.reduce ? 0.02 : 0.04) * dt) {
      const to = (Math.random() * this.tiles.length) | 0;
      const fromHub = Math.random() < 0.6;
      const from = fromHub ? -1 : (to + 1 + ((Math.random() * 3) | 0)) % this.tiles.length;
      this.signals.push(Math.random() < 0.5 ? { from, to, t: 0, speed: 0.008 + Math.random() * 0.006 } : { from: to, to: from, t: 0, speed: 0.008 + Math.random() * 0.006 });
    }
    for (const s of this.signals) s.t += s.speed * dt;
    this.signals = this.signals.filter(s => s.t < 1);
    this.draw();
    this.raf = requestAnimationFrame(this.loop);
  };

  /** Screen position, scale and depth of a tile, or of the hub (-1). */
  private place(i: number) {
    const cx = this.w / 2, cy = this.h / 2;
    if (i < 0) return { x: cx, y: cy, s: 1, z: 0.5 };
    const t = this.tiles[i];
    // the outer ring keeps every tile inside the frame
    const R = Math.min(this.w / 2 - this.tileBase() * 0.55 - 8, this.h * 1.3) * (t.ring === 0 ? (this.w < 640 ? 0.56 : 0.5) : 1);
    const a = t.angle + this.spin * (t.ring === 0 ? -1.3 : 1);
    const depth = (Math.sin(a) + 1) / 2; // 0 back, 1 front
    const tilt = this.w < 640 ? this.tilt * 4.2 : this.tilt;
    // the vertical reach stops short of the frame, so no tile is ever cut at the top or bottom
    const tileH = this.tileBase() * 1.07 * 0.6;
    let ry = Math.min(R * tilt, this.h / 2 - tileH / 2 - 10);
    // the inner ring always clears the hub, so no client tile ever sits on the ResolVR mark
    if (t.ring === 0) ry = Math.min(Math.max(ry, this.hubR() + tileH / 2 + 14), this.h / 2 - tileH / 2 - 10);
    const s = this.w < 640 ? 0.86 + depth * 0.2 : 0.74 + depth * 0.34;
    return { x: cx + Math.cos(a) * R, y: cy + Math.sin(a) * ry, s, z: depth };
  }

  private draw(): void {
    const { ctx, w, h } = this;
    ctx.clearRect(0, 0, w, h);

    for (const d of this.dust) {
      ctx.fillStyle = `rgba(${this.teal}, ${d.a * 0.5})`;
      ctx.beginPath(); ctx.arc(d.x * w, d.y * h, d.r, 0, Math.PI * 2); ctx.fill();
    }

    const pts = this.tiles.map((_, i) => this.place(i));
    const hub = this.place(-1);

    // links: hub to every client, each client to its ring neighbour
    ctx.lineWidth = 1;
    pts.forEach((p, i) => {
      ctx.strokeStyle = `rgba(${this.teal}, ${0.05 + p.z * 0.16})`;
      ctx.beginPath(); ctx.moveTo(hub.x, hub.y); ctx.lineTo(p.x, p.y); ctx.stroke();
      const nIdx = this.tiles.findIndex((t, j) => j > i && t.ring === this.tiles[i].ring);
      const next = nIdx >= 0 ? nIdx : this.tiles.findIndex(t => t.ring === this.tiles[i].ring);
      if (next !== i) {
        const q = pts[next];
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.03 + Math.min(p.z, q.z) * 0.07})`;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
      }
    });

    // signals
    for (const s of this.signals) {
      const a = s.from < 0 ? hub : pts[s.from], b = s.to < 0 ? hub : pts[s.to];
      if (!a || !b) continue;
      const x = a.x + (b.x - a.x) * s.t, y = a.y + (b.y - a.y) * s.t;
      const tx = a.x + (b.x - a.x) * Math.max(0, s.t - 0.12), ty = a.y + (b.y - a.y) * Math.max(0, s.t - 0.12);
      const g = ctx.createLinearGradient(tx, ty, x, y);
      const ink = s.to < 0 ? this.purple : this.teal;
      g.addColorStop(0, `rgba(${ink}, 0)`); g.addColorStop(1, `rgba(${ink}, 0.95)`);
      ctx.strokeStyle = g; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(x, y); ctx.stroke();
      ctx.fillStyle = `rgba(${ink}, 1)`;
      ctx.beginPath(); ctx.arc(x, y, 2.4, 0, Math.PI * 2); ctx.fill();
      ctx.lineWidth = 1;
    }

    // tiles, back to front; the hub sits between the rings' back and front halves
    const order = pts.map((p, i) => ({ p, i })).sort((a, b) => a.p.z - b.p.z);
    let hubDrawn = false;
    for (const { p, i } of order) {
      if (!hubDrawn && p.z > 0.5) { this.drawHub(hub); hubDrawn = true; }
      this.drawTile(this.tiles[i], p);
    }
    if (!hubDrawn) this.drawHub(hub);
  }

  private drawHub(p: { x: number; y: number }): void {
    const { ctx } = this;
    const r = this.hubR();
    ctx.fillStyle = this.sheet;
    ctx.strokeStyle = `rgba(${this.teal}, 0.55)`;
    ctx.lineWidth = 1.5;
    this.round(p.x - r, p.y - r, r * 2, r * 2, r * 0.42);
    ctx.fill(); ctx.stroke();
    ctx.lineWidth = 1;
    if (this.hubImg?.complete && this.hubImg.naturalWidth) {
      const s = r * 1.15;
      ctx.drawImage(this.hubImg, p.x - s / 2, p.y - s / 2, s, s);
    }
  }

  private drawTile(t: Tile, p: { x: number; y: number; s: number; z: number }): void {
    const { ctx } = this;
    const tw = this.tileBase() * p.s, th = tw * 0.6;
    ctx.globalAlpha = 0.55 + p.z * 0.45;
    ctx.fillStyle = this.sheet;
    ctx.strokeStyle = this.edge;
    this.round(p.x - tw / 2, p.y - th / 2, tw, th, Math.min(16, th * 0.28));
    ctx.fill(); ctx.stroke();
    if (t.img) {
      // wide wordmarks are bound by width, square marks get more height
      const square = t.img.width / t.img.height < 1.8;
      const phone = this.w < 640;
      const bw = tw * (phone ? 0.9 : 0.82), bh = th * (square ? (phone ? 0.88 : 0.84) : (phone ? 0.7 : 0.58));
      const k = Math.min(bw / t.img.width, bh / t.img.height);
      const iw = t.img.width * k, ih = t.img.height * k;
      ctx.drawImage(t.img, p.x - iw / 2, p.y - ih / 2, iw, ih);
    }
    ctx.globalAlpha = 1;
  }

  private hubR(): number {
    return Math.min(56, this.w * 0.05);
  }

  private tileBase(): number {
    return Math.min(138, Math.max(56, this.w * (this.w < 640 ? 0.2 : 0.09)));
  }

  private round(x: number, y: number, w: number, h: number, r: number): void {
    const { ctx } = this;
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
}
