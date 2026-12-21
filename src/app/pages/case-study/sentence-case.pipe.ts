import { Pipe, PipeTransform } from '@angular/core';
import { CASE_STUDIES } from '../../data/case-studies';

/** Names that keep their capitals: every client, plus the places and people the cases mention. */
const PROPER = [
  ...CASE_STUDIES.map((c) => c.client),
  ...CASE_STUDIES.map((c) => c.heroName ?? ''),
  'ResolVR', 'Professor Gorgieva', 'Gorgieva', 'Skopje', 'Macedonian', 'Macedonia', 'English', 'Štip', 'Australia',
  'Angular', 'Java', 'Spring Boot'
].filter(Boolean).sort((a, b) => b.length - a.length);

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const RESTORE = PROPER.map((p) => [new RegExp('(?<![\\p{L}])' + escape(p) + '(?![\\p{L}])', 'giu'), p] as const);

/**
 * Sentence case for Title Case strings in the case data, wording unchanged:
 * "Powerful Features" -> "Powerful features". Acronyms and words with inner
 * capitals (AI, UI/UX, IoT, DevOps, CityGym) and proper names stay as written.
 */
export function sentenceCase(input: string | null | undefined): string {
  if (!input) return '';
  let first = true;
  const out = input.replace(/[\p{L}][\p{L}\p{M}'’-]*/gu, (word) => {
    const isFirst = first;
    first = false;
    if (isFirst) return word;
    // keep acronyms and inner capitals
    if (/\p{Lu}/u.test(word.slice(1))) return word;
    return word.charAt(0).toLowerCase() + word.slice(1);
  });
  return RESTORE.reduce((s, [re, name]) => s.replace(re, name), out);
}

@Pipe({ name: 'sentence', standalone: true })
export class SentenceCasePipe implements PipeTransform {
  transform(value: string | null | undefined): string {
    return sentenceCase(value);
  }
}
