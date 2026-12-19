import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';

interface Step { title: string; description: string; }
/** A phase: one plain line, and the original steps kept as a quiet list so no step is lost. */
interface Phase { title: string; line: string; steps: string[]; }

@Component({
  selector: 'app-product-development',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './product-development.component.html',
  styleUrls: ['./product-development.component.css']
})
export class ProductDevelopmentComponent implements OnInit {
  private meta = inject(Meta);
  private title = inject(Title);

  readonly benefits: Step[] = [
    { title: 'Full-stack development', description: 'Frontend, backend and cloud, built by one team.' },
    { title: 'MVP first, when it helps', description: 'A working prototype to test the idea before the full build.' },
    { title: 'Decisions from your data', description: 'Analytics and AI insights where they pay off.' },
    { title: 'Monitoring and support after launch', description: 'We watch performance and system health, and fix what comes up.' },
  ];

  // All eleven original steps, in their original order, grouped into four phases.
  readonly phases: Phase[] = [
    {
      title: 'Plan',
      line: 'We study the market and agree the architecture before any code.',
      steps: ['Market analysis', 'technical planning'],
    },
    {
      title: 'Validate',
      line: 'Prototypes, design and an MVP, tested with real users.',
      steps: ['Prototypes and user feedback', 'UI and UX design', 'MVP development'],
    },
    {
      title: 'Build and launch',
      line: 'The full system, tested and released in careful stages.',
      steps: ['Live monitoring and insights', 'full-scale development', 'careful, staged deployment', 'quality assurance'],
    },
    {
      title: 'Support and grow',
      line: 'Fixes after launch, and more capacity as your business grows.',
      steps: ['Post-launch support', 'growth and scaling'],
    },
  ];

  ngOnInit(): void {
    const title = 'Product Development: From MVP to Full-Scale Product | ResolVR';
    const description = 'ResolVR builds software from MVP to full-scale product, with AI added where it pays off, and supports it after launch.';
    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ name: 'keywords', content: 'software development, cloud-native, AI integration, MVP development, product development' });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:url', content: 'https://resolvr.dev/services/product-development' });
  }
}
