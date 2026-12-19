import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface CareerPosition {
  title: string;
  description: string;
  requirements: string[];
}

@Component({
  selector: 'app-careers',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './careers.component.html',
  styleUrl: './careers.component.css'
})
export class CareersComponent {
  /** Every engineer at ResolVR has 10+ years of experience, so every role is senior. Skills are the ones each role always listed. */
  careers: CareerPosition[] = [
    {
      title: 'Senior frontend developer',
      description: 'Build and maintain the interfaces of client products in Angular and React.',
      requirements: [
        'Angular and React in production',
        'HTML, CSS and JavaScript',
        'Responsive layouts'
      ]
    },
    {
      title: 'Senior backend developer',
      description: 'Design and build the APIs and server-side logic behind client products, in Java and Spring Boot.',
      requirements: [
        'Java and Spring Boot',
        'REST APIs and databases'
      ]
    },
    {
      title: 'Senior project manager',
      description: 'Lead client projects from scope to delivery, and keep them on schedule.',
      requirements: [
        'Leading teams and communicating clearly',
        'Agile delivery',
        'Several projects at once'
      ]
    },
    {
      title: 'Senior QA engineer',
      description: 'Own testing on client projects, manual and automated, inside an Agile team.',
      requirements: [
        'Manual and automated testing',
        'QA tools and processes'
      ]
    },
    {
      title: 'Senior UI/UX designer',
      description: 'Design the products we build, from wireframes to working prototypes.',
      requirements: [
        'Figma, Sketch or Adobe XD',
        'User-centred design',
        'Wireframing and prototyping'
      ]
    },
    {
      title: 'Senior DevOps engineer',
      description: 'Build and run the CI/CD pipelines and infrastructure client systems ship on.',
      requirements: [
        'Docker and Kubernetes',
        'AWS, Azure or GCP'
      ]
    },
    {
      title: 'Senior WordPress developer',
      description: 'Build and maintain fast WordPress sites, with custom themes and plugins in PHP.',
      requirements: [
        'WordPress theme and plugin development',
        'PHP, HTML, CSS and JavaScript',
        'SEO best practices'
      ]
    }
  ];

  readonly email = 'contact@resolvr.dev';

  /** mailto link for an application, optionally naming the role in the subject */
  applyHref(role?: string): string {
    const subject = role ? 'Application: ' + role : 'Application';
    return 'mailto:' + this.email + '?subject=' + encodeURIComponent(subject);
  }
}
