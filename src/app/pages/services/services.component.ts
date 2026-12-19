import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css'],
  standalone: true,
  imports: [RouterLink],
})
export class ServicesComponent implements OnInit {
  private meta = inject(Meta);
  private title = inject(Title);

  /** Each service with one measured figure from a real case (src/app/data/case-studies.ts). */
  readonly services = [
    { title: 'Product development', route: '/services/product-development',
      line: 'From MVP to a full system for your operations, like Rima-Term’s warehouse and production system.',
      tags: 'MVP development, full-stack development, cloud integration.',
      proof: { value: '85%', label: 'Reduced errors', client: 'Rima-Term', slug: 'rimaterm' } },
    { title: 'AI solutions', route: '/services/ai-solutions',
      line: 'Forecasting, analytics and automation inside software you already run.',
      tags: 'Predictive analytics, AI automation, AI insights.',
      proof: { value: '90%', label: 'Reduced stockouts', client: 'Gichev Trejd', slug: 'gichev-trejd' } },
    { title: 'Team augmentation', route: '/services/team-augmentation',
      line: 'Senior engineers in your stand-ups within days, working your hours.',
      tags: 'Senior developers, QA and DevOps engineers inside your team.',
      proof: { value: '3+', label: 'Years with Kontron', client: 'Kontron', slug: 'kontron' } },
    { title: 'Product improvement', route: '/services/product-improvement',
      line: 'Faster, clearer, safer software you already have, starting with an audit.',
      tags: 'Performance optimisation, feature enhancements, UX and UI improvements.',
      proof: { value: '30%', label: 'Energy savings', client: 'Hotel Park', slug: 'hotel-park' } },
    { title: 'Smart IoT solutions', route: '/services/smart-iot-solutions',
      line: 'Connected devices and the dashboards that run them, like Hotel Park’s rooms.',
      tags: 'Smart devices, AI and automation, IoT analytics.',
      proof: { value: '10+', label: 'Connected rooms', client: 'Hotel Park', slug: 'hotel-park' } },
  ];

  ngOnInit(): void {
    const title = 'Software Development Services: MVPs, Senior Teams, IoT & AI | ResolVR';
    const description = "Product development from MVP to full product, senior team augmentation, product improvement, smart IoT and AI solutions, each shown with a client's result.";
    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:url', content: 'https://resolvr.dev/services' });
  }
}
