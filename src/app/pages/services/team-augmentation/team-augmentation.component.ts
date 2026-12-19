import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TenureBarsComponent } from './tenure-bars.component';
import { Meta, Title } from '@angular/platform-browser';

interface ExpertiseGroup {
  title: string;
  specialties: string[];
}

@Component({
  selector: 'app-team-augmentation',
  standalone: true,
  imports: [RouterLink, TenureBarsComponent],
  templateUrl: './team-augmentation.component.html',
  styleUrls: ['./team-augmentation.component.css']
})
export class TeamAugmentationComponent implements OnInit {
  private meta = inject(Meta);
  private title = inject(Title);

  readonly expertise: ExpertiseGroup[] = [
    { title: 'Backend engineering', specialties: ['Java', 'Spring Boot', 'PHP', 'Node.js', 'REST APIs', 'GraphQL'] },
    { title: 'Frontend development', specialties: ['Angular', 'React', 'JavaScript', 'TypeScript', 'HTML/CSS', 'responsive design'] },
    { title: 'DevOps and infrastructure', specialties: ['Docker', 'CI/CD pipelines', 'Linux administration', 'Nginx/Apache', 'Kubernetes'] },
    { title: 'Quality assurance', specialties: ['Manual testing', 'automated testing', 'performance testing', 'test planning'] },
    { title: 'CMS and e-commerce', specialties: ['WordPress', 'WooCommerce', 'custom WordPress themes and plugins'] },
    { title: 'Mobile development', specialties: ['React Native', 'progressive web apps (PWA)', 'hybrid applications'] },
    { title: 'Enterprise solutions', specialties: ['Microsoft Dynamics', 'ERP integration', 'business process automation', 'custom solutions'] }
  ];

  ngOnInit(): void {
    const title = 'Team augmentation: senior engineers inside your team | ResolVR';
    const description = 'Senior engineers, each with 10+ years of experience, working inside your team within days and on your hours. Grow or shrink the team as the project changes.';
    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ name: 'keywords', content: 'team augmentation, staff augmentation, senior developers, hire developers, dedicated developers, IT staffing, remote developers' });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:url', content: 'https://resolvr.dev/services/team-augmentation' });
  }
}
