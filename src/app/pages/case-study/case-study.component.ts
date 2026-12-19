import { Component, Injector, afterNextRender, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { ProjectCardsComponent } from '../../shared/project-cards/project-cards.component';
import { SentenceCasePipe } from './sentence-case.pipe';
import { aiLabel, findCase } from '../../data/case-studies';
import { CaseFact, CaseImage, CaseQuote, CaseStudy } from '../../data/models';

@Component({
  selector: 'app-case-study',
  standalone: true,
  imports: [ProjectCardsComponent, SentenceCasePipe],
  templateUrl: './case-study.component.html',
  styleUrl: './case-study.component.css'
})
export class CaseStudyComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private title = inject(Title);
  private meta = inject(Meta);
  private injector = inject(Injector);

  readonly study = signal<CaseStudy | undefined>(undefined);
  readonly aiLabel = aiLabel;

  constructor() {
    this.route.paramMap.pipe(takeUntilDestroyed()).subscribe((params) => {
      const found = findCase(params.get('slug') ?? '');
      if (!found) {
        this.router.navigate(['/our-work'], { replaceUrl: true });
        return;
      }
      this.study.set(found);
      // After the render, so the router's own route title does not overwrite it.
      afterNextRender(() => this.applySeo(found), { injector: this.injector });
    });
  }

  /** The hero keeps the short facts; the team is named in "What we built". */
  /** "90%" → 0.9, for the bar drawn under a percentage result; anything else draws no bar. */
  percent(value: string): number | null {
    const m = /^(\d+(?:\.\d+)?)%$/.exec(value.trim());
    return m ? Math.min(1, parseFloat(m[1]) / 100) : null;
  }

  heroFacts(c: CaseStudy): CaseFact[] {
    return c.facts.filter((f) => f.label !== 'Team');
  }

  paragraphs(body: string): string[] {
    return body.split('\n\n');
  }

  /** The last quote leads, beside the numbers, before any picture. */
  leadQuote(c: CaseStudy): CaseQuote | undefined {
    return c.quotes[c.quotes.length - 1];
  }

  /** Every other quote keeps its place near the end. */
  otherQuotes(c: CaseStudy): CaseQuote[] {
    return c.quotes.slice(0, -1);
  }

  isPortrait(img: CaseImage): boolean {
    return (img.height ?? 0) > (img.width ?? 0);
  }

  private applySeo(c: CaseStudy): void {
    this.title.setTitle(c.seoTitle);
    this.meta.updateTag({ name: 'description', content: c.seoDescription });
    this.meta.updateTag({ property: 'og:title', content: c.seoTitle });
    this.meta.updateTag({ property: 'og:description', content: c.seoDescription });
  }
}
