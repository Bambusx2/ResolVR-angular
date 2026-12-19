import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { CAPABILITIES } from '../../../data/ai-capabilities';

@Component({
  selector: 'app-product-improvement',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './product-improvement.component.html',
  styleUrl: './product-improvement.component.css'
})
export class ProductImprovementComponent implements OnInit {
  private meta = inject(Meta);
  private title = inject(Title);

  readonly aiWork = CAPABILITIES.filter(c => c.service.route === '/services/product-improvement');

  ngOnInit(): void {
    const title = 'Product Improvement: UX, Performance & AI Automation | ResolVR';
    const description = 'ResolVR revamps UX, tunes performance and adds AI-powered automation, monitoring and predictive scaling to existing software.';
    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:url', content: 'https://resolvr.dev/services/product-improvement' });
  }
}
