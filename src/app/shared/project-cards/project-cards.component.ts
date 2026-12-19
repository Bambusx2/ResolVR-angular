import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TypeCoverComponent } from './type-cover.component';
import { CASE_STUDIES, aiLabel } from '../../data/case-studies';
import { CaseStudy } from '../../data/models';
import { SentenceCasePipe } from '../../pages/case-study/sentence-case.pipe';

/** "More work": the three cases that follow the current one, so every case gets linked. */
@Component({
  selector: 'app-project-cards',
  templateUrl: './project-cards.component.html',
  styleUrls: ['./project-cards.component.css'],
  standalone: true,
  imports: [RouterLink, SentenceCasePipe, TypeCoverComponent]
})
export class ProjectCardsComponent {
  /** Slug of the case being shown, left out of the list. */
  @Input() currentProjectRoute = '';

  readonly aiLabel = aiLabel;

  get projects(): CaseStudy[] {
    const at = CASE_STUDIES.findIndex((c) => c.slug === this.currentProjectRoute);
    const rest = at < 0
      ? CASE_STUDIES
      : [...CASE_STUDIES.slice(at + 1), ...CASE_STUDIES.slice(0, at)];
    return rest.slice(0, 3);
  }
}
