import { Capability } from './models';

// What ResolVR builds with AI. Every entry is derived only from what the service pages already say,
// with the source line noted. No client is named here except through a proof link to a real case.

const IOT = { label: 'Smart IoT solutions', route: '/services/smart-iot-solutions' };
const IMPROVE = { label: 'Product improvement', route: '/services/product-improvement' };
const DEVELOP = { label: 'Product development', route: '/services/product-development' };

export const CAPABILITIES: Capability[] = [
  {
    // smart-iot-solutions.component.html:57 "Enhance manufacturing with predictive maintenance, connected factories, and AI automation."
    slug: 'predictive-maintenance',
    title: 'Predictive maintenance for connected equipment',
    summary: 'Models that flag equipment likely to fail, using the data it already sends.',
    problem: 'Machines fail between scheduled checks, and the first sign is a stopped line.',
    build: [
      'Sensor data ingestion at the edge and in the cloud',
      'Failure-risk scoring for each connected machine',
      'Anomaly alerts to the maintenance team',
      'Remote monitoring and control of the devices',
    ],
    service: IOT,
  },
  {
    // smart-iot-solutions.component.html:22-23 "AI & Predictive Analytics: Utilize AI insights to enable smarter automation and forecasting."
    // and :27-28 "Cloud & Edge Computing ... for real-time, scalable IoT processing."
    slug: 'iot-telemetry',
    title: 'IoT telemetry analytics and forecasting',
    summary: 'Device readings turned into forecasts your systems can act on.',
    problem: 'Connected devices send constant readings that nobody has time to read.',
    build: [
      'Telemetry pipelines from devices to cloud and edge',
      'Forecasts of usage, load or energy demand',
      'Automation rules triggered by the forecast',
      'Live dashboards for device data',
    ],
    service: IOT,
    proof: { label: 'Hotel Park: IoT room automation and energy optimisation', route: '/our-work/hotel-park' },
  },
  {
    // product-improvement.component.html:15 "AI-powered automation to streamline workflows & processes"
    // product-improvement.component.html:31 "Leverage AI automation for efficiency, personalization, and intelligent decision-making."
    // team-augmentation.component.ts, Enterprise Solutions: "ERP Integration", "Business Process Automation"
    slug: 'workflow-automation',
    title: 'Workflow and business-process automation',
    summary: 'AI-powered automation for the repetitive steps inside your processes.',
    problem: 'Teams re-key the same data and approve the same routine steps every day.',
    build: [
      'A map of the current workflow and its manual steps',
      'Automated routing, validation and data entry',
      'Integration with your ERP and business systems',
      'Exceptions handed to a person for review',
    ],
    service: IMPROVE,
    proof: { label: 'Gichev Trejd: AI automation in a warehouse system', route: '/our-work/gichev-trejd' },
  },
  {
    // product-improvement.component.html:49 "Optimizing data pipelines, predictive analytics, and automated testing."
    slug: 'predictive-analytics',
    title: 'Predictive analytics and data pipelines',
    summary: 'Clean data pipelines, and models that forecast from them.',
    problem: 'Data sits in several systems, so every forecast is built by hand.',
    build: [
      'Pipelines that collect and clean records from each system',
      'Predictive models for demand, stock or load',
      'Automated tests on the data and the models',
      'Scheduled reports from the same pipeline',
    ],
    service: IMPROVE,
    proof: { label: 'UGD Mineral: data analysis and automated reporting', route: '/our-work/ugd-mineral' },
  },
  {
    // product-development.component.html:43-44 "Data-Driven Decision-Making: AI-powered insights and advanced analytics"
    slug: 'product-insights',
    title: 'Analytics dashboards and AI insights',
    summary: 'Dashboards that show how your product is used, with AI insights on what to change.',
    problem: 'Product decisions run on opinion because usage data is hard to read.',
    build: [
      'Tracking of user behaviour and system events',
      'Analytics dashboards for product and business teams',
      'AI-powered insights on usage trends',
      'Real-time tracking of the numbers that matter',
    ],
    service: DEVELOP,
    proof: { label: 'Gichev Trejd: AI-powered analytics dashboard', route: '/our-work/gichev-trejd' },
  },
  {
    // product-improvement.component.html:43 "automated analytics tools for live tracking, error detection, and performance insights"
    // product-improvement.component.html:54-55 "Predictive Scaling: AI-powered insights to ensure long-term adaptability"
    // product-development.component.html:50-51 "Real-time performance tracking and system health alerts"
    slug: 'monitoring-scaling',
    title: 'Automated monitoring and predictive scaling',
    summary: 'Monitoring that catches errors early and adds capacity before the load arrives.',
    problem: 'Problems surface through user complaints, and capacity is added after the slowdown.',
    build: [
      'Live tracking of performance and system health',
      'Automated error detection and alerts',
      'Usage forecasts that drive predictive scaling',
      'Post-launch support with real-time fixes',
    ],
    service: IMPROVE,
  },
];
