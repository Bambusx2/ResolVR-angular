import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { TestimonialsComponent } from '../../shared/testimonials/testimonials/testimonials.component';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { CASE_STUDIES } from '../../data/case-studies';
import { CAPABILITIES } from '../../data/ai-capabilities';
import { CaseStudy } from '../../data/models';
import { LogoNetworkComponent, NetworkLogo } from '../../shared/logo-network/logo-network.component';
import { SentenceCasePipe } from '../case-study/sentence-case.pipe';
import { EngagementPathComponent } from './engagement-path.component';

interface Result {
  value: string;
  label: string;
  client: string;
  slug: string;
  /** Bar width, from the percentage itself. */
}

interface TechStack {
  title: string;
  iconPath: string;
}

interface Partner {
  name: string;
  logo: string;
  alt: string;
  website?: string;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  standalone: true,
  imports: [TestimonialsComponent, CommonModule, RouterModule, LogoNetworkComponent, SentenceCasePipe, EngagementPathComponent]
})
export class HomeComponent implements OnInit {

  /** Owner's figures, as stated on the old home page. */
  stats = [
    { value: '10+', label: 'Years of experience, every engineer' },
    { value: '50+', label: 'Successful projects' },
    { value: '20+', label: 'Global clients' }
  ];

  /** Results quoted from the case studies themselves. */
  results: Result[] = [];


  capabilities = CAPABILITIES.slice(0, 4);
  aiCase = CASE_STUDIES.find((c) => c.slug === 'gichev-trejd');

  services = [
    { title: 'Team augmentation', line: 'Senior engineers in your stand-ups within days, working your hours.', route: '/services/team-augmentation' },
    { title: 'Product development', line: 'From MVP to a full system for your operations, like Gichev Trejd’s warehouse system.', route: '/services/product-development' },
    { title: 'AI solutions', line: 'Forecasting, analytics and automation inside the software you already run.', route: '/services/ai-solutions' },
    { title: 'Product improvement', line: 'Faster, clearer, safer software you already have, starting with an audit.', route: '/services/product-improvement' },
    { title: 'Smart IoT solutions', line: 'Connected devices and the dashboards that run them, like Hotel Park’s rooms.', route: '/services/smart-iot-solutions' }
  ];

  /** The offer in three facts, under the hero. */
  promises = [
    { value: '10+ years', label: 'Of experience behind every project we lead.' },
    { value: 'Your hours', label: 'We overlap with your working day, and pick up urgent issues any time.' },
    { value: 'Started in days', label: 'From the first call to engineers in your stand-ups.' },
    { value: 'No lock-in', label: 'Grow or shrink the team as the project changes. NDA before the first detailed call.' }
  ];

  steps = [
    { title: 'Define your needs', line: 'We agree the scope, the skills and how success is measured.' },
    { title: 'Match the team', line: 'Pre-vetted engineers matched to your stack, working your hours in any time zone.' },
    { title: 'Onboard in days', line: 'The team works inside your tools and rituals from week one.' },
    { title: 'Scale as you go', line: 'Grow or shrink the team as the project changes, without long-term lock-in.' }
  ];

  techStack: TechStack[] = [
    { title: 'Alpine.js', iconPath: 'assets/techonologies/alpinedotjs.svg' },
    { title: 'Angular', iconPath: 'assets/techonologies/angular.svg' },
    { title: 'Apache', iconPath: 'assets/techonologies/apache.svg' },
    { title: 'Apache Cassandra', iconPath: 'assets/techonologies/apachecassandra.svg' },
    { title: 'Apache JMeter', iconPath: 'assets/techonologies/apachejmeter.svg' },
    { title: 'Apache Kafka', iconPath: 'assets/techonologies/apachekafka.svg' },
    { title: 'Canva', iconPath: 'assets/techonologies/canva.svg' },
    { title: 'CSS', iconPath: 'assets/techonologies/css.svg' },
    { title: 'Docker', iconPath: 'assets/techonologies/docker.svg' },
    { title: 'Figma', iconPath: 'assets/techonologies/figma.svg' },
    { title: 'Git', iconPath: 'assets/techonologies/git.svg' },
    { title: 'Grafana', iconPath: 'assets/techonologies/grafana.svg' },
    { title: 'GraphQL', iconPath: 'assets/techonologies/graphql.svg' },
    { title: 'HTML5', iconPath: 'assets/techonologies/html5.svg' },
    { title: 'JavaScript', iconPath: 'assets/techonologies/javascript.svg' },
    { title: 'Jenkins', iconPath: 'assets/techonologies/jenkins.svg' },
    { title: 'Jira', iconPath: 'assets/techonologies/jira.svg' },
    { title: 'Kibana', iconPath: 'assets/techonologies/kibana.svg' },
    { title: 'Kubernetes', iconPath: 'assets/techonologies/kubernetes.svg' },
    { title: 'MariaDB', iconPath: 'assets/techonologies/mariadb.svg' },
    { title: 'MongoDB', iconPath: 'assets/techonologies/mongodb.svg' },
    { title: 'MySQL', iconPath: 'assets/techonologies/mysql.svg' },
    { title: 'Netlify', iconPath: 'assets/techonologies/netlify.svg' },
    { title: 'Java', iconPath: 'assets/techonologies/openjdk.svg' },
    { title: 'PostgreSQL', iconPath: 'assets/techonologies/postgresql.svg' },
    { title: 'Prometheus', iconPath: 'assets/techonologies/prometheus.svg' },
    { title: 'RabbitMQ', iconPath: 'assets/techonologies/rabbitmq.svg' },
    { title: 'React', iconPath: 'assets/techonologies/react.svg' },
    { title: 'Redis', iconPath: 'assets/techonologies/redis.svg' },
    { title: 'Sketch', iconPath: 'assets/techonologies/sketch.svg' },
    { title: 'Spring Boot', iconPath: 'assets/techonologies/springboot.svg' },
    { title: 'TypeScript', iconPath: 'assets/techonologies/typescript.svg' },
    { title: 'WordPress', iconPath: 'assets/techonologies/wordpress.svg' },
  ];

  /** The tools a buyer judges seniority by; design and markup basics (Canva, CSS, HTML5) stay off the band. */
  serious: TechStack[] = [];

  /** Client marks for the hero network, inked white. City Gym sits on a solid navy square and the piano school on a dark badge; both have that background removed first. */
  get networkLogos(): NetworkLogo[] {
    const knock: Record<string, NetworkLogo['knockout']> = { 'City Gym': 'corner', 'BIG Piano School': 'dark', 'Gichev Trejd': 'light', 'Enbravia': 'light', 'Tote': 'light' };
    return this.partners.map(p => ({ src: p.logo, name: p.name, knockout: knock[p.name] }));
  }
  get clientNames(): string { return this.partners.map(p => p.name).join(', '); }

  partners: Partner[] = [
    {
      name: 'Iskratel',
      logo: 'assets/logos/iskratel.webp',
      alt: 'Iskratel - A Leading European ICT Provider',
      website: 'https://www.iskratel.com'
    },
    {
      name: 'Kontron',
      logo: 'assets/logos/kontron.webp',
      alt: 'Kontron - Global Leader in IoT/Embedded Computing Technology',
      website: 'https://www.kontron.com'
    },
    {
      name: 'Porsche Informatik',
      logo: 'assets/logos/porsche-informatik.svg',
      alt: 'Porsche Informatik - IT for Porsche Holding',
      website: 'https://www.porscheinformatik.com'
    },
    {
      name: 'Crealogix',
      logo: 'assets/logos/crealogix.svg',
      alt: 'Crealogix - Digital Banking Software',
      website: 'https://www.crealogix.com'
    },
    {
      name: 'Gazprom',
      logo: 'assets/logos/gazprom.webp',
      alt: 'Gazprom - Global Energy Company',
      website: 'https://www.gazprom.com'
    },
    {
      name: 'Gichev Trejd',
      logo: 'assets/logos/gichevTrejd.webp',
      alt: 'Gichev Trejd - Wholesale and Distribution'
    },
    {
      name: 'Tote',
      logo: 'assets/logos/tote.webp',
      alt: 'Tote - Contemporary Artist',
      website: 'https://www.toteiv.art'
    },
    {
      name: 'Enbravia',
      logo: 'assets/logos/enbravia.webp',
      alt: 'Enbravia'
    },
    {
      name: 'Hotel Park',
      logo: 'assets/logos/hotel_park1.webp',
      alt: 'Hotel Park - Luxury Accommodation',
      website: 'https://www.hotelpark.mk'
    },
    {
      name: 'Rimac',
      logo: 'assets/logos/rimac.svg',
      alt: 'Rimac - Electric Hypercar Manufacturer',
      website: 'https://www.rimac-automobili.com'
    },
    {
      name: 'SPAR ICS',
      logo: 'assets/logos/spar.webp',
      alt: 'SPAR ICS - Retail Technology Solutions',
      website: 'https://www.spar-ics.com'
    },
    {
      name: 'Meyer & Meyer',
      logo: 'assets/logos/mm.svg',
      alt: 'Meyer & Meyer - Fashion Logistics',
      website: 'https://www.meyer-meyer.com'
    },
    {
      name: 'University of Goce Delchev',
      logo: 'assets/logos/ugd.webp',
      alt: 'University of Goce Delchev - Higher Education',
      website: 'https://www.ugd.edu.mk'
    },
    {
      name: 'Elektro Ljubljana',
      logo: 'assets/logos/elj.svg',
      alt: 'Elektro Ljubljana - Energy Distribution',
      website: 'https://www.elektro-ljubljana.si'
    },
    {
      name: 'Makpetrol',
      logo: 'assets/logos/makpetrol3.webp',
      alt: 'Makpetrol - Energy Company',
      website: 'https://www.makpetrol.com.mk'
    },
    {
      name: 'UNICEF',
      logo: 'assets/logos/unicef.webp',
      alt: 'UNICEF - United Nations Children\'s Fund',
      website: 'https://www.unicef.org'
    },
    {
      name: 'Rima-Term',
      logo: 'assets/logos/rimaTerm2.webp',
      alt: 'Rima-Term - Healthy food and Oil Industry',
      website: 'https://www.rimaterm.mk'
    },
    {
      name: 'BIG Piano School',
      logo: 'assets/logos/pianoSchoolNoBg.webp',
      alt: 'BIG Piano School - Music Education',
      website: 'https://www.bigpianoschool.com'
    },
    {
      name: 'City Gym',
      logo: 'assets/logos/cityGym.webp',
      alt: 'CityGym - Fitness Center',
      website: 'https://www.citygym.com'
    }
  ];

  constructor(
    private seoService: SeoService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    this.serious = this.techStack.filter(t => !['Canva', 'CSS', 'HTML5'].includes(t.title));
    this.results = this.pickResults();

    this.seoService.updateMetaTags({
      title: 'ResolVR | Software built to last, by a team that stays',
      description: 'Senior engineers, each with 10+ years of experience, building custom software, AI solutions and dedicated teams for companies in Europe and the US.',
      image: 'https://resolvr.dev/assets/og-image.png'
    });

    // Add JSON-LD structured data for better rich snippets
    if (isPlatformBrowser(this.platformId)) {
      this.addStructuredData();
    }
  }

  /** One headline result from each of the three cases that measured one. */
  private pickResults(): Result[] {
    const picks: [string, RegExp][] = [
      ['gichev-trejd', /stockout/i],
      ['rimaterm', /error/i],
      ['hotel-park', /energy/i]
    ];
    return picks.flatMap(([slug, pattern]) => {
      const study = CASE_STUDIES.find((c) => c.slug === slug);
      const metric = study?.metrics.find((m) => pattern.test(m.label));
      return study && metric ? [{ value: metric.value, label: metric.label, client: study.client, slug }] : [];
    });
  }

  /**
   * Adds JSON-LD structured data to the document head, once
   */
  private addStructuredData() {
    if (document.getElementById('org-jsonld')) {
      return;
    }
    const script = document.createElement('script');
    script.id = 'org-jsonld';
    script.type = 'application/ld+json';
    
    // Structured data for organization
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      'name': 'ResolVR',
      'url': 'https://resolvr.dev',
      'logo': 'https://resolvr.dev/assets/resolvr-logo.webp',
      'description': 'Custom software, AI solutions and dedicated teams for companies in Europe and the US.',
      'email': 'contact@resolvr.dev',
      'address': {
        '@type': 'PostalAddress',
        'addressLocality': 'Stip',
        'addressRegion': 'North Macedonia'
      },
      'contactPoint': {
        '@type': 'ContactPoint',
        'telephone': '+389-77503457',
        'contactType': 'customer support',
        'email': 'contact@resolvr.dev'
      },
      'service': [
        {
          '@type': 'Service',
          'name': 'Product Development',
          'description': 'Custom software product development services.'
        },
        {
          '@type': 'Service',
          'name': 'Team Augmentation',
          'description': 'Flexible technical staffing solutions.'
        },
        {
          '@type': 'Service',
          'name': 'Smart IoT Solutions',
          'description': 'Internet of Things development and integration.'
        }
      ]
    };
    
    script.textContent = JSON.stringify(jsonLd);
    document.head.appendChild(script);
  }
}
