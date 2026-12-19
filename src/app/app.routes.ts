import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { 
    path: 'home', 
    loadComponent: () => import('./pages/home/home.component').then(c => c.HomeComponent),
    data: { preload: true }
  },
  { 
    path: 'about', 
    loadComponent: () => import('./pages/about/about.component').then(c => c.AboutComponent),
    title: 'About ResolVR | Started by two engineers, now a senior team',
    data: { preload: true, description: 'ResolVR was founded in 2023. A remote-first team of senior engineers, every one with 10+ years of experience, working your hours.' }
  },
  { 
    path: 'services', 
    loadComponent: () => import('./pages/services/services.component').then(c => c.ServicesComponent),
    data: { preload: true }
  },
  { 
    path: 'services/product-development', 
    loadComponent: () => import('./pages/services/product-development/product-development.component').then(c => c.ProductDevelopmentComponent)
  },
  { 
    path: 'services/team-augmentation', 
    loadComponent: () => import('./pages/services/team-augmentation/team-augmentation.component').then(c => c.TeamAugmentationComponent)
  },
  { 
    path: 'services/product-improvement', 
    loadComponent: () => import('./pages/services/product-improvement/product-improvement.component').then(c => c.ProductImprovementComponent)
  },
  { 
    path: 'services/smart-iot-solutions', 
    loadComponent: () => import('./pages/services/smart-iot-solutions/smart-iot-solutions.component').then(c => c.SmartIotSolutionsComponent)
  },
  {
    path: 'services/ai-solutions',
    loadComponent: () => import('./pages/services/ai-solutions/ai-solutions.component').then(c => c.AiSolutionsComponent)
  },
  { 
    path: 'careers', 
    loadComponent: () => import('./pages/careers/careers.component').then(c => c.CareersComponent),
    title: 'Careers at ResolVR | Senior, remote-first roles',
    data: { description: "Senior, remote-first engineering roles at ResolVR. Work directly with clients' product teams, on products you stay with for years." }
  },
  { 
    path: 'contact-us', 
    loadComponent: () => import('./pages/contact-us/contact-us.component').then(c => c.ContactUsComponent),
    title: 'Contact ResolVR | Start a project',
    data: { description: 'Tell us what you are building. We reply from contact@resolvr.dev and sign an NDA before the first detailed call.' }
  },
  { 
    path: 'our-work', 
    loadComponent: () => import('./pages/our-work/our-work.component').then(c => c.OurWorkComponent),
    title: 'Our work | ResolVR case studies',
    data: { description: 'Case studies with Kontron, Iskratel, Gichev Trejd, Rima-Term, Hotel Park and more: what they had, what we built and what changed.' }
  },
  {
    path: 'our-work/:slug',
    loadComponent: () => import('./pages/case-study/case-study.component').then(c => c.CaseStudyComponent)
  },
  {
    path: 'privacy-policy',
    loadComponent: () => import('./pages/privacy/privacy.component').then(c => c.PrivacyComponent),
    title: 'Privacy policy | ResolVR',
    data: { description: 'How ResolVR collects, uses and protects personal data.' }
  },
  { path: '**', redirectTo: '/home' }
];
