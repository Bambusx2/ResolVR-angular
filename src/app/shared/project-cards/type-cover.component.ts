import { Component, Input } from '@angular/core';
import { tenure } from '../../data/case-studies';
import { CaseStudy } from '../../data/models';

/**
 * A typographic cover for cases without a real screen (team augmentation):
 * the client's logo in white, the tenure large in purple, one quiet line.
 */
@Component({
  selector: 'app-type-cover',
  standalone: true,
  template: `
    <img class="tc__logo" src="{{ study.logo }}" [alt]="decorative ? '' : study.client + ' logo'"
         [attr.width]="study.logoWidth" [attr.height]="study.logoHeight" loading="lazy" decoding="async">
    <p class="tc__figure">{{ tenure(study) }}</p>
    @if (study.coverLine) { <p class="tc__line">{{ study.coverLine }}</p> }
  `,
  styles: [`
    :host {
      container-type: inline-size;
      display: grid; grid-template-rows: auto 1fr auto; align-items: end; gap: var(--space-sm);
      width: 100%; height: 100%; min-height: 0;
    }
    .tc__logo {
      align-self: start; width: auto; height: clamp(32px, 14cqi, 64px); max-width: 60%;
      object-fit: contain; object-position: left center; filter: brightness(0) invert(1);
    }
    .tc__figure {
      font: 700 clamp(2.5rem, 20cqi, 8rem)/0.95 var(--font-display); letter-spacing: var(--tracking-display);
      font-variant-numeric: tabular-nums; color: var(--color-purple);
    }
    .tc__line { font-size: var(--text-sm); color: var(--color-muted); }
  `]
})
export class TypeCoverComponent {
  @Input({ required: true }) study!: CaseStudy;
  /** True where the client's name is already written beside the cover. */
  @Input() decorative = false;

  readonly tenure = tenure;
}
