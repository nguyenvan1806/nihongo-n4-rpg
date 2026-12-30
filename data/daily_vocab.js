import { DAILY_VOCAB_DAYS_PART1 } from './daily_vocab_part1.js';
import { DAILY_VOCAB_DAYS_PART2 } from './daily_vocab_part2.js';

export const DAILY_VOCAB_DAYS = [
  ...DAILY_VOCAB_DAYS_PART1,
  ...DAILY_VOCAB_DAYS_PART2
];

export const ALL_DAILY_WORDS = DAILY_VOCAB_DAYS.flatMap((d) => d.words);
