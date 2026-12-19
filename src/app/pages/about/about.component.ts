import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AboutTimelineComponent } from './about-timeline.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, AboutTimelineComponent],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  values = [
    { title: 'We work your hours', description: 'Europe, the US or Asia: we overlap with your working day, and pick up urgent issues any time.' },
    { title: 'Onboarding in days', description: 'Engineers start on your project in days, not weeks or months.' },
    { title: 'Senior only', description: 'Every engineer on the team has 10+ years of experience.' },
    { title: 'No lock-in', description: 'Grow or shrink the team as the project changes.' },
    { title: 'Security and compliance', description: 'NDA before the first detailed call; GDPR, with a data processing agreement on request.' }
  ];

  stats = [
    { value: '10+', label: 'Years of experience, every engineer' },
    { value: '50+', label: 'Successful projects' },
    { value: '20+', label: 'Global clients' },
    { value: '15+', label: 'Industries served' }
  ];
}
