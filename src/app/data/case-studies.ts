// The case studies, migrated word for word from the old per-project pages.
// Order: the strongest proof leads. Slugs equal the live URLs under /our-work.
import { CaseStudy } from './models';

const MOCKUP_NOTE = 'Screens are representative; client systems are under NDA.';

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'gichev-trejd',
    client: 'Gichev Trejd',
    title: 'Warehouse Management System',
    summary: "A custom warehouse system with AI analytics for a wholesale distributor in Skopje.",
    industry: 'Wholesale & Distribution',
    kind: 'product',
    ai: true,
    aiHighlights: [
      'AI-powered analytics',
      'AI-powered insights and predictive analytics for optimal inventory management',
      'Intelligent automation of routine tasks and inventory optimization',
      'Automated stock management with predictive analytics',
      'The implementation of AI-powered analytics and automation has significantly improved our operational efficiency.'
    ],
    logo: 'assets/logos/gichevTrejd.webp',
    logoWidth: 450,
    logoHeight: 449,
    cover: 'assets/projects/gichev-trejd/app/overview.webp',
    coverAlt: 'Gichev Trejd warehouse system, the dashboard overview (mockup)',
    cardTitle: 'Warehouse Management',
    mockupNote: MOCKUP_NOTE,
    facts: [
      { label: 'Industry', value: 'Wholesale & Distribution' },
      { label: 'Solution', value: 'Warehouse Management System' },
      { label: 'Project duration', value: '8 months' },
      { label: 'Location', value: 'Skopje, Macedonia' },
      { label: 'Team', value: 'Lead Developer, UI/UX Designer, Backend Developer, DevOps Engineer' }
    ],
    sections: [
      { title: 'What they had', body: "Inventory was tracked by hand. That meant stockouts, slow order fulfillment and no live view of the warehouse." },
      { title: 'What we built', body: "A custom warehouse system: live stock tracking with automated alerts, automated order processing, and AI-powered predictive analytics for stock levels, connected to their existing systems and third-party services, with role-based access and a mobile view. A lead developer, a UI/UX designer, a backend developer and a DevOps engineer built it in 8 months." },
      { title: 'What changed', body: "Stockouts fell 90% and orders are processed 60% faster. The warehouse runs 40% more efficiently, at 45% lower cost." }
    ],
    metrics: [
      { value: '40%', label: 'Efficiency Increase' },
      { value: '90%', label: 'Reduced Stockouts' },
      { value: '60%', label: 'Faster Processing' },
      { value: '45%', label: 'Cost Reduction' }
    ],
    features: [],
    gallery: [
      { src: 'assets/projects/gichev-trejd/hero/hero.webp', alt: 'Gichev Trejd warehouse system overview (mockup)', width: 1518, height: 927 }
    ],
    screensTitle: 'System overview',
    images: [
      { src: 'assets/projects/gichev-trejd/app/overview.webp', alt: 'Gichev Trejd dashboard overview with inventory tracking and analytics (mockup)', caption: 'Intuitive dashboard', description: 'Real-time inventory tracking and analytics dashboard', width: 1440, height: 901 },
      { src: 'assets/projects/gichev-trejd/app/inventory.webp', alt: 'Gichev Trejd inventory management screen (mockup)', caption: 'Smart inventory control', description: 'Automated stock management with predictive analytics', width: 1440, height: 901 },
      { src: 'assets/projects/gichev-trejd/app/order.webp', alt: 'Gichev Trejd order processing screen (mockup)', caption: 'Streamlined orders', description: 'Efficient order processing and tracking system', width: 1440, height: 900 }
    ],
    quotesTitle: 'What our clients say',
    quotes: [
      {
        text: 'The development team delivered an exceptional warehouse management system that transformed our operations. Their understanding of our needs and ability to implement complex logistics workflows exceeded our expectations.',
        name: 'Viktor Gichev',
        role: 'CEO at Gichev Trejd'
      },
      {
        text: 'The system has revolutionized our inventory management. The implementation of AI-powered analytics and automation has significantly improved our operational efficiency.',
        name: 'Aco Gichev',
        role: 'CTO at Gichev Trejd'
      }
    ],
    seoTitle: 'Gichev Trejd: warehouse system with AI analytics | ResolVR',
    seoDescription: 'A custom warehouse management system for Gichev Trejd with AI-powered analytics, real-time inventory tracking and automated order processing: 90% fewer stockouts, 60% faster processing.'
  },
  {
    slug: 'rimaterm',
    client: 'Rima-Term',
    title: 'Warehouse Management System',
    summary: "Warehouse and production management for Rima-Term, a producer of sunflower oil, seeds and agricultural products since 1995.",
    industry: 'Food Production',
    kind: 'product',
    ai: true,
    aiHighlights: [
      'Smart inventory tracking for finished products with automated stock level alerts',
      'Detailed analytics covering sales, inventory, and production metrics'
    ],
    logo: 'assets/logos/rimaTerm.webp',
    logoWidth: 1200,
    logoHeight: 1200,
    cover: 'assets/projects/rima-term/hero/rima-hero.webp',
    coverAlt: 'Rima-Term warehouse management system overview',
    cardTitle: 'Rima-Term control system',
    cardClient: 'Rima-Term',
    facts: [
      { label: 'Industry', value: 'Food Production' },
      { label: 'Solution', value: 'Warehouse Management System' },
      { label: 'Project duration', value: '1.5+ years' },
      { label: 'Headquarters', value: 'Skopje, Macedonia' },
      { label: 'Team', value: 'Solution Architect, Frontend Developer, Backend Developer, QA Engineer, Project Manager, UX Designer' }
    ],
    sections: [
      { title: 'What they had', body: "A food producer since 1995 with a wide product range across several warehouses, and no single system to keep stock exact from raw material to finished goods." },
      { title: 'What we built', body: "One system from purchase to dispatch: raw-material buying (sunflower seeds, rice and other agricultural products), multi-warehouse stock with locations, batches and low-stock alerts, production scheduling with quality checkpoints, a partner portal where suppliers and distributors track orders live, and sales, stock and production reports. A solution architect, frontend and backend developers, a QA engineer, a UX designer and a project manager, over 1.5+ years starting in 2022." },
      { title: 'What changed', body: "Errors dropped 85% and processing is 50% faster. Efficiency is up 35% and costs are down 40%." }
    ],
    metrics: [
      { value: '35%', label: 'Efficiency Increase' },
      { value: '85%', label: 'Reduced Errors' },
      { value: '50%', label: 'Faster Processing' },
      { value: '40%', label: 'Cost Reduction' }
    ],
    features: [],
    gallery: [
      { src: 'assets/projects/rima-term/hero/rima-hero.webp', alt: 'Rima-Term warehouse management system overview', width: 1525, height: 929 }
    ],
    images: [],
    quotesTitle: 'What our clients say',
    quotes: [
      {
        text: 'The warehouse management system has transformed our operations completely. The efficiency gains and accuracy improvements have been remarkable across our entire production chain.',
        name: 'Stefan Jovanov',
        role: 'Operations Manager at Rima-Term'
      }
    ],
    seoTitle: 'Rima-Term: warehouse management system | ResolVR',
    seoDescription: 'Discover how we helped Rima-Term achieve 35% efficiency increase with our custom Warehouse Management System. Warehouse and production management for a food producer.'
  },
  {
    slug: 'hotel-park',
    client: 'Hotel Park',
    title: 'Smart Hotel Management',
    summary: "A smart hotel system for Hotel Park: IoT room control, energy management and live monitoring from a mobile app.",
    industry: 'Hospitality',
    kind: 'product',
    ai: true,
    aiHighlights: [
      'automated room control, energy optimization, and real-time monitoring of hotel operations',
      'Advanced energy optimization features for cost reduction.',
      'The automation and energy management features have significantly improved our operations.'
    ],
    logo: 'assets/logos/hotel_park1.webp',
    logoWidth: 800,
    logoHeight: 450,
    cover: 'assets/projects/hotel-park/app/overview.webp',
    coverAlt: 'Hotel Park app, the system overview screen',
    cardTitle: 'Smart Hotel',
    facts: [
      { label: 'Industry', value: 'Hospitality' },
      { label: 'Solution', value: 'Smart Hotel Management System' },
      { label: 'Project duration', value: '1+ year' },
      { label: 'Location', value: 'Skopje, Macedonia' },
      { label: 'Team', value: 'Solution Architect, Frontend Developer, Backend Developer, IoT Specialist, Project Manager' }
    ],
    sections: [
      { title: 'What they had', body: "The hotel needed one system for room automation, energy use and guest services, with each room's IoT devices working together." },
      { title: 'What we built', body: "A mobile app and backend that control each room's devices, including climate, optimize energy use, and show live status and reports for the whole hotel, with role-based access and a backend ready for more properties. A solution architect, frontend and backend developers, an IoT specialist and a project manager, over 1+ year." },
      { title: 'What changed', body: "10+ rooms are connected and energy use is down 30%. The system runs 24/7." }
    ],
    metrics: [
      { value: '10+', label: 'Connected Rooms' },
      { value: '30%', label: 'Energy Savings' },
      { value: '24/7', label: 'System Uptime' }
    ],
    features: [],
    gallery: [
      { src: 'assets/projects/hotel-park/hero/image1.webp', alt: 'Hotel Park app, the Start Tracking screen', width: 1290, height: 2796 },
      { src: 'assets/projects/hotel-park/hero/image2.webp', alt: 'Hotel Park app, the Live Smartly screen', width: 1290, height: 2796 },
      { src: 'assets/projects/hotel-park/hero/image3.webp', alt: 'Hotel Park app, the Control Center screen', width: 1290, height: 2796 },
      { src: 'assets/projects/hotel-park/hero/image4.webp', alt: 'Hotel Park app, the Cut Expenses screen', width: 1290, height: 2796 },
      { src: 'assets/projects/hotel-park/hero/image5.webp', alt: 'Hotel Park app, the room Control screen', width: 1290, height: 2796 }
    ],
    screensTitle: 'Platform overview',
    images: [
      { src: 'assets/projects/hotel-park/app/control-center.webp', alt: 'Hotel Park control center interface', caption: 'Smart control center', description: 'Centralized management of all hotel systems and devices', width: 375, height: 735 },
      { src: 'assets/projects/hotel-park/app/ac-control.webp', alt: 'Hotel Park climate control screen', caption: 'Climate management', description: 'Advanced climate control and energy optimization features', width: 375, height: 667 },
      { src: 'assets/projects/hotel-park/app/overview.webp', alt: 'Hotel Park system overview screen', caption: 'System overview', description: 'Complete overview of hotel operations and status', width: 375, height: 819 }
    ],
    quotesTitle: "Client's perspective",
    quotes: [
      {
        text: 'The collaboration with the team was fantastic. They understood our needs and built a system that exceeded our expectations. The automation and energy management features have significantly improved our operations.',
        name: 'Angel Bogdov',
        role: 'Chief Executive Officer'
      }
    ],
    seoTitle: 'Hotel Park: smart rooms and energy savings | ResolVR',
    seoDescription: 'A smart hotel management system for Hotel Park: IoT room control, energy optimization and real-time monitoring, with 30% energy savings across 10+ connected rooms.'
  },
  {
    slug: 'ugd-mineral',
    client: 'University of Goce Delchev',
    heroName: 'UGD Mineral',
    title: 'Mineral Exploration Platform',
    summary: "A mineral research platform for the University of Goce Delchev in Štip.",
    industry: 'Research & Education',
    kind: 'product',
    ai: true,
    aiHighlights: [
      'Data Scientist',
      "Automated reporting system designed for UGD's research documentation requirements."
    ],
    logo: 'assets/logos/ugd.webp',
    logoWidth: 340,
    logoHeight: 80,
    cover: 'assets/projects/ugd-mineral/app/overview.webp',
    coverAlt: 'UGD mineral research dashboard (mockup)',
    cardTitle: 'Mineral Explorer',
    mockupNote: MOCKUP_NOTE,
    facts: [
      { label: 'Industry', value: 'Research & Education' },
      { label: 'Solution', value: 'Mineral Research Platform' },
      { label: 'Project duration', value: '6+ months' },
      { label: 'Location', value: 'Štip, Macedonia' },
      { label: 'Team', value: 'Solution Architect, Frontend Developer, Backend Developer, Data Scientist, Project Manager, UX/UI Designer, DevOps Engineer, Quality Assurance Engineer' }
    ],
    sections: [
      { title: 'What they had', body: "The university's mineral researchers needed one system for sample data, research findings and analysis tools." },
      { title: 'What we built', body: "A research platform with a sample database, tools to analyze and compare mineral properties, data visualization, automated research reports, and collaboration for research groups and faculty. A solution architect, frontend and backend developers, a data scientist, a UX/UI designer, a DevOps engineer, a QA engineer and a project manager, over 6+ months." },
      { title: 'What changed', body: "500+ research samples and 50+ published papers, on a platform available 24/7." }
    ],
    metrics: [
      { value: '500+', label: 'Research Samples' },
      { value: '50+', label: 'Published Papers' },
      { value: '24/7', label: 'Platform Availability' }
    ],
    features: [],
    gallery: [
      { src: 'assets/projects/ugd-mineral/hero/ugd-hero.webp', alt: 'UGD MineralExplorer platform overview (mockup)', width: 1643, height: 1098 }
    ],
    screensTitle: 'Platform overview',
    images: [
      { src: 'assets/projects/ugd-mineral/app/overview.webp', alt: 'UGD mineral analysis dashboard (mockup)', caption: 'Research dashboard', description: 'Custom-built mineral analysis dashboard for UGD research requirements.', width: 1440, height: 901 },
      { src: 'assets/projects/ugd-mineral/app/operations.webp', alt: 'UGD sample management screen (mockup)', caption: 'Sample management', description: "Comprehensive system for managing UGD's mineral samples and research data.", width: 1440, height: 901 },
      { src: 'assets/projects/ugd-mineral/app/comparison.webp', alt: 'UGD mineral data comparison screen (mockup)', caption: 'Analysis tools', description: "Specialized tools for comparing and analyzing mineral properties in UGD's research.", width: 1440, height: 900 }
    ],
    quotesTitle: 'Client testimonial',
    quotes: [
      {
        text: 'The mineral exploration platform developed by the team has significantly enhanced our research capabilities. Their expertise in handling complex geological data and creating intuitive visualization tools has made our work much more efficient.',
        name: 'Prof. Dr. Tena Sijakova Ivanova',
        role: 'Head of Mineralogy at UGD'
      }
    ],
    seoTitle: 'University of Goce Delchev: mineral research platform | ResolVR',
    seoDescription: 'A mineral research platform for the University of Goce Delchev in Štip: sample management, analysis and visualization tools, and automated research reporting.'
  },
  {
    slug: 'piano-school',
    client: 'BIG Piano School',
    heroName: 'MusicSheetKids',
    title: 'Piano Learning App',
    summary: "MusicSheetKids, a piano learning app for Professor Gorgieva's BIG Piano School.",
    industry: 'Music Education',
    kind: 'product',
    ai: false,
    logo: 'assets/logos/pianoSchool.webp',
    logoWidth: 1200,
    logoHeight: 1200,
    cover: 'assets/projects/piano-school/app/overview.webp',
    coverAlt: 'MusicSheetKids piano learning app overview (mockup)',
    cardTitle: 'MusicSheetKids',
    mockupNote: MOCKUP_NOTE,
    facts: [
      { label: 'Industry', value: 'Music Education' },
      { label: 'Solution', value: 'Piano Learning Platform' },
      { label: 'Project duration', value: '6 months' },
      { label: 'Location', value: 'Skopje, Macedonia' },
      { label: 'Team', value: 'Lead Developer, UI/UX Designer, Backend Developer, QA Engineer' }
    ],
    sections: [
      { title: 'What they had', body: "Professor Gorgieva wanted sheet music, student progress and lessons in one place, digital but keeping her personal way of teaching." },
      { title: 'What we built', body: "MusicSheetKids: her interactive lessons and curriculum, sheet music to play along with, progress tracking, and a direct chat with the professor for feedback, available anytime. A lead developer, a UI/UX designer, a backend developer and a QA engineer built it in 6 months." },
      { title: 'What changed', body: "30+ students taught and 500+ lessons given, on a curriculum built from her 10+ years of teaching." }
    ],
    metrics: [
      { value: '30+', label: 'Students Taught' },
      { value: '500+', label: 'Piano Lessons Given' },
      { value: '10+', label: 'Years Experience' }
    ],
    features: [],
    gallery: [
      { src: 'assets/projects/piano-school/hero/hero1.webp', alt: 'MusicSheetKids app, the Welcome to MusicSheetKids screen (mockup)', width: 2048, height: 2732 },
      { src: 'assets/projects/piano-school/hero/hero2.webp', alt: 'MusicSheetKids app, the Explore piano sheets screen (mockup)', width: 2048, height: 2732 },
      { src: 'assets/projects/piano-school/hero/hero3.webp', alt: 'MusicSheetKids app, the Piano Collection screen (mockup)', width: 2048, height: 2732 },
      { src: 'assets/projects/piano-school/hero/hero4.webp', alt: 'MusicSheetKids app, the Learning Page (mockup)', width: 2048, height: 2732 },
      { src: 'assets/projects/piano-school/hero/hero5.webp', alt: 'MusicSheetKids app, the Support Chat screen (mockup)', width: 2048, height: 2732 }
    ],
    screensTitle: 'Platform overview',
    images: [
      { src: 'assets/projects/piano-school/app/learn.webp', alt: 'MusicSheetKids interactive learning interface (mockup)', caption: 'Smart learning platform', description: "Professor Gorgieva's interactive piano lessons with real-time guidance", width: 768, height: 1024 },
      { src: 'assets/projects/piano-school/app/listen.webp', alt: 'MusicSheetKids sheet music player (mockup)', caption: 'Practice & learn', description: "Follow along with Professor Gorgieva's curated compositions and instructions", width: 768, height: 1080 },
      { src: 'assets/projects/piano-school/app/chat.webp', alt: 'MusicSheetKids chat with the professor (mockup)', caption: 'Direct communication', description: 'Instant connection with Professor Gorgieva for personalized feedback and support', width: 768, height: 1024 }
    ],
    quotesTitle: "Professor's perspective",
    quotes: [
      {
        text: 'Working with the team was a fantastic experience. They perfectly captured our vision for music education and created an intuitive platform that both teachers and students love using. The sheet music management features are exactly what we needed.',
        name: 'Professor Bisera Ivanova Gorgieva',
        role: 'CEO of BIG Piano School'
      }
    ],
    seoTitle: 'BIG Piano School: case study | ResolVR',
    seoDescription: 'MusicSheetKids, a piano learning platform for BIG Piano School: interactive lessons, sheet music and direct communication with Professor Gorgieva.'
  },
  {
    slug: 'city-gym',
    client: 'CityGym',
    title: 'Fitness tracking app',
    summary: "A workout tracking and community app for CityGym members in Australia.",
    industry: 'Fitness & Wellness',
    kind: 'product',
    ai: false,
    logo: 'assets/logos/cityGym.webp',
    logoWidth: 1200,
    logoHeight: 1200,
    cover: 'assets/projects/city-gym/app/activity-leaderboard.webp',
    coverAlt: 'CityGym app, the member profile, statistics and leaderboard screen (mockup)',
    cardTitle: 'CityGym',
    cardClient: 'CityGym',
    mockupNote: MOCKUP_NOTE,
    facts: [
      { label: 'Industry', value: 'Fitness & Wellness' },
      { label: 'Solution', value: 'Mobile Fitness App' },
      { label: 'Project duration', value: '5 months' },
      { label: 'Location', value: 'Australia' },
      { label: 'Team', value: 'Lead Developer, UI/UX Designer, Mobile Developer, QA Specialist' }
    ],
    sections: [
      { title: 'What they had', body: "CityGym's workout programs were not digital, and the gym wanted a stronger community among members of every fitness level." },
      { title: 'What we built', body: "A member app built around their own programs: workout tracking, saved favorites, goal setting, leaderboards, progress charts and social sharing. A lead developer, a UI/UX designer, a mobile developer and a QA specialist built it in 5 months." },
      { title: 'What changed', body: "1000+ active members and 50+ custom programs, in an app available 24/7." }
    ],
    metrics: [
      { value: '1000+', label: 'Active Members' },
      { value: '50+', label: 'Custom Programs' },
      { value: '24/7', label: 'App Availability' }
    ],
    features: [],
    // hero1 and hero2 are ad splash art (stock model, "Crush your goals"), left out: DESIGN.md bans stock imagery.
    gallery: [
      { src: 'assets/projects/city-gym/hero/hero3.webp', alt: 'CityGym app, the discover screen with popular and quick workouts (mockup)', width: 1290, height: 2796 },
      { src: 'assets/projects/city-gym/hero/hero4.webp', alt: 'CityGym app, member statistics and the leaderboard (mockup)', width: 1290, height: 2796 },
      { src: 'assets/projects/city-gym/hero/hero5.webp', alt: 'CityGym app, saved favorite workouts (mockup)', width: 1290, height: 2796 }
    ],
    screensTitle: 'Application overview',
    images: [
      { src: 'assets/projects/city-gym/app/activity-leaderboard.webp', alt: 'CityGym activity leaderboard screen (mockup)', caption: 'Member leaderboard', description: 'Engaging competition system for CityGym members', width: 768, height: 1513 },
      { src: 'assets/projects/city-gym/app/ongoing-workout.webp', alt: 'CityGym ongoing workout screen (mockup)', caption: 'Workout tracking', description: 'Custom-built tracking for CityGym workouts', width: 768, height: 1024 },
      { src: 'assets/projects/city-gym/app/goal.webp', alt: 'CityGym goal setting screen (mockup)', caption: 'Goal setting', description: 'Personalized goal tracking for members', width: 768, height: 1024 }
    ],
    quotesTitle: "Client's feedback",
    quotes: [
      {
        text: 'Working with the development team was an outstanding experience. They understood our vision perfectly and delivered a solution that exceeded our expectations. The app has significantly improved how our members track their fitness journey and engage with our gym.',
        name: 'Bill Moore',
        role: 'CityGym Owner'
      }
    ],
    seoTitle: 'CityGym: member workout and community app | ResolVR',
    seoDescription: 'A custom fitness tracking app for CityGym: workout tracking, goal setting, leaderboards and community features for 1000+ active members.'
  },
  {
    slug: 'tote',
    client: 'Tote',
    heroName: 'toteiv.art',
    title: 'Artist Portfolio Website',
    summary: "toteiv.art, the portfolio of contemporary painter Tote: his acrylic works in English and Macedonian, designed, built and maintained by ResolVR.",
    industry: 'Art',
    kind: 'product',
    ai: false,
    logo: 'assets/logos/tote.webp',
    logoWidth: 974,
    logoHeight: 418,
    cover: 'assets/projects/tote/works.webp',
    coverAlt: 'The Works page of toteiv.art, a grid of framed acrylic paintings',
    cardTitle: 'toteiv.art',
    facts: [
      { label: 'Industry', value: 'Art' },
      { label: 'Solution', value: 'Portfolio website' },
      { label: 'What we do', value: 'Design, build and ongoing maintenance' },
      { label: 'Languages', value: 'English and Macedonian' }
    ],
    sections: [
      { title: 'What they had', body: "A painter with a growing body of acrylic work, exploring nature, emotion and the human experience, and no place to show all of it." },
      { title: 'What we built', body: "toteiv.art: a quiet gallery where the paintings lead. Every work with its title, year and medium and a full-size view, an about page for the artist, and the whole site in English and Macedonian." },
      { title: 'Where it stands', body: "Live at toteiv.art. We keep maintaining it, and add new paintings as they are finished." }
    ],
    metrics: [],
    features: [],
    stack: ['Angular', 'TypeScript'],
    images: [
      { src: 'assets/projects/tote/works.webp', alt: 'The Works page of toteiv.art, a grid of framed acrylic paintings', caption: 'The works', description: 'Every painting with its title, year and medium', width: 1280, height: 960 }
    ],
    screensTitle: 'The site',
    storyLead: 'With Tote',
    quotes: [],
    seoTitle: 'Tote: an artist portfolio website | ResolVR',
    seoDescription: 'toteiv.art, the portfolio of contemporary painter Tote: acrylic works in English and Macedonian, designed, built and maintained by ResolVR.'
  },
  {
    slug: 'iskratel',
    client: 'Iskratel',
    title: 'Team Augmentation & Development',
    summary: "5+ years with Iskratel, since before ResolVR was founded: from its telecom teams to leading IoT, smart city and smart energy projects.",
    industry: 'Telecom & IoT',
    kind: 'team',
    ai: false,
    logo: 'assets/logos/iskratel.webp',
    logoWidth: 718,
    logoHeight: 348,
    cover: 'assets/projects/iskratel/iskratel-team.webp',
    coverKind: 'type',
    coverLine: 'Team augmentation, telecom and IoT',
    coverAlt: '',
    cardTitle: 'Team augmentation',
    facts: [
      { label: 'Industry', value: 'Telecom, IoT, Smart City & Energy' },
      { label: 'Solution', value: 'Team Augmentation' },
      { label: 'Partnership duration', value: '5+ years' },
      { label: 'Group', value: 'Part of Kontron since its acquisition' },
      { label: 'Location', value: 'Remote & On-site' },
      { label: 'Team', value: 'Project Manager, Senior Developers, QA Engineers, DevOps Specialists, UI/UX Designers' }
    ],
    sections: [
      { title: 'What they had', body: "Iskratel, a global provider of broadband, telecommunications and networking infrastructure, needed dedicated engineers working inside its own teams." },
      { title: 'What we built', body: "Dedicated teams (a project manager, senior developers, QA engineers, DevOps specialists and UI/UX designers), remote and on-site with Iskratel's product owners, sized to each project. It started in telecom, and grew into leading projects across IoT, smart cities, smart homes and buildings, transportation, forecasting, energy and smart grids, in Java, Spring Boot, microservices and the cloud, with testing and 24/7 support." },
      { title: 'What changed', body: "It started with our founders as freelance consultants and carried on when ResolVR was founded in 2023: 5+ years, 50+ team members and 24/7 support coverage. Iskratel is now part of Kontron, and the work continues there." }
    ],
    metrics: [
      { value: '50+', label: 'Team Members' },
      { value: '5+', label: 'Years Partnership' },
      { value: '24/7', label: 'Support Coverage' }
    ],
    features: [],
    stack: ['Java', 'Spring Boot', 'Microservices architecture', 'Cloud solutions'],
    images: [],
    storyLead: 'With Iskratel',
    quotesTitle: 'Client testimonial',
    quotes: [
      {
        text: 'The team has consistently delivered high-quality results and demonstrated exceptional technical expertise. Their commitment to excellence and ability to integrate seamlessly with our internal teams has made them an invaluable partner.',
        name: 'Darko Vidinikj',
        role: 'Product Owner at Iskratel'
      }
    ],
    seoTitle: 'Iskratel: from telecom to IoT, smart city and energy projects | ResolVR',
    seoDescription: 'A 5+ year team augmentation partnership with Iskratel, begun before ResolVR as freelance consulting: dedicated ResolVR engineers working in Java, Spring Boot, microservices and cloud, from telecom to IoT, smart city, transportation and smart grid projects.'
  },
  {
    slug: 'kontron',
    client: 'Kontron',
    title: 'Team Augmentation & Development',
    summary: "Dedicated ResolVR engineers leading IoT, smart city, smart building and energy projects for Kontron, ongoing for 3+ years.",
    industry: 'IoT & Embedded Computing',
    kind: 'team',
    ai: false,
    logo: 'assets/logos/kontron.webp',
    logoWidth: 663,
    logoHeight: 124,
    cover: 'assets/projects/kontron/kontron-team.webp',
    coverKind: 'type',
    coverLine: 'Team augmentation, IoT and embedded computing',
    coverAlt: '',
    cardTitle: 'Team augmentation',
    facts: [
      { label: 'Industry', value: 'IoT & Embedded Computing' },
      { label: 'Solution', value: 'Team Augmentation' },
      { label: 'Partnership duration', value: '3+ years (Ongoing)' },
      { label: 'Location', value: 'Remote & On-site' },
      { label: 'Team', value: 'Frontend Developer, Backend Developer, DevOps Engineer, UI/UX Designer, Project Manager, QA Engineer' }
    ],
    sections: [
      { title: 'What they had', body: "Kontron, the IoT and embedded computing group that acquired Iskratel, needed software engineers to work with its hardware and IoT teams on telecom and IoT systems." },
      { title: 'What we built', body: "Dedicated teams (frontend and backend developers, DevOps, UI/UX, QA and a project manager), remote and on-site with Kontron's product owners, leading projects for IoT, smart cities, smart buildings, transportation, forecasting, energy and smart grids: Angular frontends, Java/Spring Boot microservice backends, cloud integration and backend optimization. We also help with mentoring, Scrum and CI/CD." },
      { title: 'What changed', body: "Ongoing for 3+ years, with 20+ engineers involved and 25+ projects completed." }
    ],
    metrics: [
      { value: '3+', label: 'Years of Partnership' },
      { value: '20+', label: 'Engineers Involved' },
      { value: '25+', label: 'Projects Completed' }
    ],
    features: [],
    stack: ['Angular', 'Java', 'Spring Boot', 'Microservices architecture', 'Cloud solutions', 'Scrum', 'CI/CD'],
    images: [],
    storyLead: 'With Kontron',
    quotesTitle: 'Client testimonial',
    quotes: [
      {
        text: 'ResolVR has proven to be an invaluable partner in our digital transformation journey. Their technical expertise and commitment to excellence have significantly contributed to our success.',
        name: 'Slobodan Jovanovski',
        role: 'CEO at Kontron'
      }
    ],
    seoTitle: 'Kontron: team augmentation for IoT and embedded | ResolVR',
    seoDescription: 'An ongoing team augmentation partnership with Kontron: ResolVR engineers on Angular frontends, Java/Spring Boot backends, Scrum and CI/CD for IoT and embedded computing.'
  },
  {
    slug: 'crealogix',
    client: 'Crealogix',
    title: 'Team Augmentation',
    summary: "Through a partner, a ResolVR engineer leads development inside Crealogix's digital banking team, across backend, frontend and DevOps. Ongoing for 1.5 years.",
    industry: 'Banking & Fintech',
    kind: 'team',
    ai: false,
    logo: 'assets/logos/crealogix.svg',
    logoWidth: 1024,
    logoHeight: 267,
    cover: 'assets/logos/crealogix.svg',
    coverKind: 'type',
    coverLine: 'Team augmentation, digital banking',
    coverAlt: '',
    cardTitle: 'Team augmentation',
    facts: [
      { label: 'Industry', value: 'Banking & Fintech' },
      { label: 'Solution', value: 'Team Augmentation' },
      { label: 'Partnership duration', value: '1.5 years (Ongoing)' },
      { label: 'Role', value: 'Lead developer' }
    ],
    sections: [
      { title: 'Who they are', body: "Crealogix is a Swiss software company that builds digital banking software for banks and financial institutions." },
      { title: 'What we do', body: "A ResolVR engineer leads development inside Crealogix's own team, across backend, frontend and DevOps: new features, security fixes, releases and deployments, and knowledge sessions for the team." },
      { title: 'Where it stands', body: "Ongoing for 1.5 years, through a partner company." }
    ],
    metrics: [],
    features: [],
    stack: ['Java', 'Spring Boot', 'Spring Security', 'React', 'TypeScript', 'Docker', 'Kubernetes'],
    images: [],
    storyLead: 'With Crealogix',
    quotes: [],
    seoTitle: 'Crealogix: team augmentation for digital banking | ResolVR',
    seoDescription: "Team augmentation for Crealogix, the Swiss digital banking software company: a ResolVR engineer leading development inside their team for 1.5 years, through a partner."
  },
  {
    slug: 'spar-ics',
    client: 'SPAR ICS',
    title: 'Team Augmentation',
    summary: "Two years inside SPAR ICS's development team, through a partner, on retail systems for SPAR stores.",
    industry: 'Retail',
    kind: 'team',
    ai: false,
    logo: 'assets/logos/spar.webp',
    logoWidth: 1271,
    logoHeight: 196,
    cover: 'assets/logos/spar.webp',
    coverKind: 'type',
    coverLine: 'Team augmentation, retail systems',
    coverAlt: '',
    cardTitle: 'Team augmentation',
    facts: [
      { label: 'Industry', value: 'Retail' },
      { label: 'Solution', value: 'Team Augmentation' },
      { label: 'Partnership duration', value: '2 years' }
    ],
    sections: [
      { title: 'Who they are', body: "SPAR ICS builds the IT behind SPAR's stores." },
      { title: 'What we did', body: "ResolVR engineers worked inside SPAR ICS's development team: APIs, business logic, data layers and tests, and internal tools, which we also designed." },
      { title: 'Where it stands', body: "Two years with SPAR ICS's team, through a partner company." }
    ],
    metrics: [],
    features: [],
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker', 'Azure'],
    images: [],
    storyLead: 'With SPAR ICS',
    quotesTitle: 'Client testimonial',
    quotes: [
      {
        text: 'ResolVR isn’t just about getting things done—they bring strategic insight and a deep understanding of the bigger picture.',
        name: 'Gerwin Abbingh',
        role: 'Head of Development at SPAR ICS'
      }
    ],
    seoTitle: 'SPAR ICS: team augmentation for retail systems | ResolVR',
    seoDescription: "Two years of team augmentation for SPAR ICS, through a partner: ResolVR engineers inside their development team on retail systems for SPAR stores."
  },
  {
    slug: 'porsche-informatik',
    client: 'Porsche Informatik',
    title: 'Team Augmentation',
    summary: "Our newest team augmentation engagement, started in 2026 through a partner: ResolVR engineering inside Porsche Informatik, the IT company of Porsche Holding Salzburg.",
    industry: 'Automotive Retail IT',
    kind: 'team',
    ai: false,
    logo: 'assets/logos/porsche-informatik.svg',
    logoWidth: 130,
    logoHeight: 38,
    cover: 'assets/logos/porsche-informatik.svg',
    coverKind: 'type',
    coverLine: 'Team augmentation, automotive retail IT',
    coverAlt: '',
    cardTitle: 'Team augmentation',
    facts: [
      { label: 'Industry', value: 'Automotive Retail IT' },
      { label: 'Solution', value: 'Team Augmentation' },
      { label: 'Partnership duration', value: 'Since 2026' }
    ],
    sections: [
      { title: 'Who they are', body: "Porsche Informatik, based in Salzburg, is the IT company of Porsche Holding. It builds the software that digitalises automotive retail." },
      { title: 'What we do', body: "Through a partner company, ResolVR engineering works inside Porsche Informatik's own team as team augmentation." },
      { title: 'Where it stands', body: "The engagement started in 2026. We will add what changed once there is something to measure." }
    ],
    metrics: [],
    features: [],
    images: [],
    storyLead: 'With Porsche Informatik',
    quotes: [],
    seoTitle: 'Porsche Informatik: team augmentation for automotive retail IT | ResolVR',
    seoDescription: "Team augmentation for Porsche Informatik, the IT company of Porsche Holding Salzburg: ResolVR engineering inside their team since 2026, through a partner."
  }
];

/** The partnership length a team case states in its facts, e.g. '5+ years' (a trailing note like '(Ongoing)' left off). */
export function tenure(c: CaseStudy): string {
  const f = c.facts.find((x) => x.label === 'Partnership duration');
  return f ? f.value.replace(/\s*\(.*\)\s*$/, '') : '';
}

export function findCase(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}

/** The tag a case earns: "AI" only when its own text says AI, otherwise "Automation". */
export function aiLabel(c: CaseStudy): string | null {
  if (!c.ai) return null;
  return (c.aiHighlights ?? []).some((h) => /\bAI\b/.test(h)) ? 'AI' : 'Automation';
}
