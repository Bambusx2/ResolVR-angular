import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-smart-iot-solutions',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './smart-iot-solutions.component.html',
  styleUrl: './smart-iot-solutions.component.css'
})
export class SmartIotSolutionsComponent implements OnInit {
  private meta = inject(Meta);
  private title = inject(Title);

  readonly features = [
    { title: 'Device integration', description: 'Your sensors, meters and controllers connected into one system you can watch and control.' },
    { title: 'Forecasting and automation', description: 'Forecasts and automation rules built on the readings your devices send.' },
    { title: 'Cloud and edge processing', description: 'Data handled on site where a fast response matters, and in the cloud for storage and reports.' },
    { title: 'Security', description: 'Device access and data traffic secured as part of the design, not added afterwards.' },
    { title: 'Remote monitoring and control', description: 'Check and control connected devices from a phone or browser, as Hotel Park does for its rooms.' },
    { title: 'Connectivity', description: 'Devices linked over the network that suits the site, including 5G where low latency matters.' },
  ];

  ngOnInit(): void {
    const title = 'Smart IoT Solutions: Devices, Edge & Predictive Analytics | ResolVR';
    const description = 'ResolVR connects devices, optimizes workflows and adds AI automation and predictive analytics to IoT systems for cities, industry, healthcare and retail.';
    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:url', content: 'https://resolvr.dev/services/smart-iot-solutions' });
  }
}
