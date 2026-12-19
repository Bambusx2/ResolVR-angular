import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { CAPABILITIES } from '../../../data/ai-capabilities';

@Component({
  selector: 'app-ai-solutions',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './ai-solutions.component.html',
  styleUrl: './ai-solutions.component.css'
})
export class AiSolutionsComponent implements OnInit {
  private meta = inject(Meta);
  private title = inject(Title);

  readonly capabilities = CAPABILITIES;

  ngOnInit(): void {
    const title = 'AI Solutions: Predictive Maintenance, Analytics & Automation | ResolVR';
    const description = 'ResolVR builds AI into real products: predictive maintenance, IoT forecasting, workflow automation, predictive analytics, AI insights and automated monitoring.';
    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:url', content: 'https://resolvr.dev/services/ai-solutions' });
  }
}
