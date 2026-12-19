import { Component, HostListener, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router, NavigationEnd, NavigationStart, ActivatedRoute } from '@angular/router';
import { Meta } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from "./core/header/header.component";
import { FooterComponent } from "./core/footer/footer.component";
import { PerformanceService } from './core/services/performance.service';
import { FxService } from './core/services/fx.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, FooterComponent, HeaderComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'resolvr';
  isScrolled = false;
  /** The home hero draws its own field; every other page gets one behind its banner. */
  isHome = true;

  constructor(
    private router: Router, 
    private performanceService: PerformanceService,
    private fx: FxService,
    private route: ActivatedRoute,
    private meta: Meta,
    @Inject(DOCUMENT) private doc: Document,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    // The router restores scroll position and follows #fragments (app.config.ts).
    // Phones can keep a fling going, or restore the old offset themselves, after the router scrolls up.
    // A link or menu tap always lands on the top of the new page; back and forward keep their place.
    let trigger = 'imperative';
    if (isPlatformBrowser(this.platformId) && 'scrollRestoration' in history) history.scrollRestoration = 'manual';
    this.router.events.subscribe(e => {
      if (e instanceof NavigationStart) trigger = e.navigationTrigger ?? 'imperative';
      if (e instanceof NavigationEnd && trigger !== 'popstate' && !e.urlAfterRedirects.includes('#') && isPlatformBrowser(this.platformId)) {
        const top = () => window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
        top();
        requestAnimationFrame(() => { top(); setTimeout(top, 60); });
      }
      if (e instanceof NavigationEnd) {
        const path = e.urlAfterRedirects.split(/[?#]/)[0];
        this.isHome = path === '/' || path === '/home';
        this.applyPageMeta(this.isHome ? '/' : path);
      }
    });
  }

  /** Every page gets its own canonical URL; pages without their own meta code take the description from their route. */
  private applyPageMeta(path: string): void {
    const url = 'https://resolvr.dev' + path;
    let link = this.doc.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.doc.createElement('link');
      link.rel = 'canonical';
      this.doc.head.appendChild(link);
    }
    link.href = url;
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'twitter:url', content: url });

    let r = this.route;
    while (r.firstChild) r = r.firstChild;
    const description = r.snapshot.data['description'] as string | undefined;
    if (description) {
      // the route title is applied by the router just before this runs
      queueMicrotask(() => {
        const title = this.doc.title;
        this.meta.updateTag({ name: 'description', content: description });
        this.meta.updateTag({ property: 'og:description', content: description });
        this.meta.updateTag({ property: 'twitter:description', content: description });
        this.meta.updateTag({ property: 'og:title', content: title });
        this.meta.updateTag({ property: 'twitter:title', content: title });
      });
    }
  }

  ngOnInit(): void {
    // Apply performance optimizations
    if (isPlatformBrowser(this.platformId)) {
      this.performanceService.applyGlobalPerformanceOptimizations();
      this.fx.start();
      
      // Add intersection observer for lazy loading elements
      this.setupIntersectionObserver();
    }
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    if (isPlatformBrowser(this.platformId)) {
      this.isScrolled = window.scrollY > 300;
    }
  }

  scrollToTop() {
    if (isPlatformBrowser(this.platformId)) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
      document.getElementById('main')?.focus({ preventScroll: true });
    }
  }
  
  /**
   * Set up Intersection Observer to lazy load components as they become visible
   */
  private setupIntersectionObserver(): void {
    const options = {
      root: null, // use viewport
      rootMargin: '200px', // trigger 200px before element enters viewport
      threshold: 0.01 // trigger when 1% of the element is visible
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const lazyElement = entry.target as HTMLElement;
          
          // Load any lazy-loaded images
          if (lazyElement.dataset['lazySrc']) {
            const img = lazyElement as HTMLImageElement;
            
            // Set loading status for screen readers
            if (!img.hasAttribute('aria-busy')) {
              img.setAttribute('aria-busy', 'true');
            }
            
            // Create a temporary image to preload
            const tempImage = new Image();
            tempImage.onload = () => {
              // Only update the src once the image is loaded
              img.src = tempImage.src;
              
              // Update accessibility attributes
              img.setAttribute('aria-busy', 'false');
              
              // If the image doesn't have an alt attribute, use the filename as fallback
              if (!img.alt) {
                const filename = img.src.split('/').pop()?.split('.')[0] || '';
                img.alt = filename.replace(/-/g, ' ');
              }
              
              // Remove the background color once loaded
              img.style.backgroundColor = '';
              
              // Ensure proper aspect ratio
              img.style.height = 'auto';
              
              // Add fade in effect with a slight delay to ensure smooth transition
              
              // Handle any dataset attributes needed for accessibility
              if (img.dataset['lazyAlt']) {
                img.alt = img.dataset['lazyAlt'];
                delete img.dataset['lazyAlt'];
              }
              
              // Clean up dataset
              delete img.dataset['lazySrc'];
            };
            
            // Handle errors
            tempImage.onerror = () => {
              img.setAttribute('aria-busy', 'false');
              
              // Provide a fallback or error state
              if (img.dataset['lazyFallback']) {
                img.src = img.dataset['lazyFallback'];
              }
              
              // Add error class for styling
              img.classList.add('lazy-load-error');
              
              // Clean up dataset
              delete img.dataset['lazySrc'];
            };
            
            // Start loading the image
            tempImage.src = img.dataset['lazySrc'] || '';
          }
          
          // Remove from observation once loading is triggered
          observer.unobserve(lazyElement);
        }
      });
    }, options);
    
    // Observe all elements with data-lazy-src attribute
    document.querySelectorAll('[data-lazy-src]').forEach(el => {
      // Don't force dimensions - let images maintain their natural aspect ratio
      if (el instanceof HTMLImageElement) {
        // Only add a subtle loading indicator
        el.style.backgroundColor = 'var(--color-paper-2)';
        
        // Set width and height styles explicitly to auto to preserve aspect ratio
        el.style.width = '100%';
        el.style.height = 'auto';
      }
      
      observer.observe(el);
    });
  }
}
