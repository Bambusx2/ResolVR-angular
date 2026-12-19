import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TypeCoverComponent } from '../../shared/project-cards/type-cover.component';
import { CASE_STUDIES, aiLabel } from '../../data/case-studies';
import { CaseStudy } from '../../data/models';
import { SentenceCasePipe } from '../case-study/sentence-case.pipe';

type Filter = 'all' | 'product' | 'team' | 'ai';

@Component({
  selector: 'app-our-work',
  templateUrl: './our-work.component.html',
  styleUrls: ['./our-work.component.css'],
  standalone: true,
  imports: [RouterLink, SentenceCasePipe, TypeCoverComponent]
})
export class OurWorkComponent {
  readonly filters: { id: Filter; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'product', label: 'Product builds' },
    { id: 'team', label: 'Team augmentation' },
    { id: 'ai', label: 'AI & automation' }
  ];

  readonly filter = signal<Filter>('all');
  readonly aiLabel = aiLabel;
  readonly total = CASE_STUDIES.length;

  readonly cases = computed<CaseStudy[]>(() => {
    const f = this.filter();
    return CASE_STUDIES.filter((c) =>
      f === 'all' ? true : f === 'ai' ? c.ai : c.kind === f
    );
  });

  /**
   * How many of the three columns the first case takes, so every row fills:
   * 2 when the count allows it (the next case sits beside it at equal height),
   * else full width, else one column like the rest.
   */
  readonly leadSpan = computed<1 | 2 | 3>(() => {
    const n = this.cases().length;
    for (const span of [2, 3, 1] as const) {
      if ((n - 1 + span) % 3 === 0) return span;
    }
    return 1;
  });
}
