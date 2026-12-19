import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Testimonial {
  logo: string;
  company: string;
  text: string;
  name: string;
  position: string;
  /** The mark is white, so it sits on a navy tile. */
  darkTile?: boolean;
}

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './testimonials.component.html',
  styleUrls: ['./testimonials.component.css']
})
export class TestimonialsComponent {

  testimonials: Testimonial[] = [
    {
      logo: 'assets/logos/kontron.webp',
      company: 'Kontron',
      text: 'ResolVR has expertly integrated with our team to develop key modules for our dealer management system.',
      name: 'Slobodan Jovanovski',
      position: 'CEO'
    },
    {
      logo: 'assets/testimonials-logos/spar-testimonial-logo.webp',
      company: 'SPAR ICS',
      text: 'ResolVR isn’t just about getting things done—they bring strategic insight and a deep understanding of the bigger picture.',
      name: 'Gerwin Abbingh',
      position: 'Head of Development'
    },
    {
      logo: 'assets/logos/ugd.webp',
      company: 'University of Goce Delchev',
      darkTile: true,
      text: 'ResolVR is a trusted resource. Their quality, responsiveness, and communication are unparalleled.',
      name: 'Tena Sijakova Ivanova',
      position: 'Head of Department of Petrology and Mineralogy'
    },
    {
      logo: 'assets/logos/hotel_park1.webp',
      company: 'Hotel Park',
      text: 'ResolVR impressed us with their excellent execution, adaptability, and seamless integration into our processes.',
      name: 'Angel Bogdov',
      position: 'Founder and CEO'
    },
    {
      logo: 'assets/logos/gichevTrejd.webp',
      company: 'Gichev Trejd',
      text: 'ResolVR’s strategic insights and innovative solutions have driven transformative growth for our organization.',
      name: 'Viktor Gichev',
      position: 'Founder and CEO'
    },
    {
      logo: 'assets/logos/enbravia.webp',
      company: 'Enbravia',
      text: 'ResolVR’s integration of cutting-edge solutions has revolutionized our business processes, driving efficiency and innovation.',
      name: 'Alex Spasov',
      position: 'Founder and CEO'
    }
  ];

}
