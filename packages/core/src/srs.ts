export type ReviewGrade = 0|1|2|3|4|5;
export interface Card { id: string; ef: number; interval: number; dueAt: number; }
export function review(card: Card, grade: ReviewGrade, now = Date.now()): Card {
  let { ef, interval } = card;
  if (grade >= 3) {
    if (interval === 0) interval = 1;
    else if (interval === 1) interval = 6;
    else interval = Math.round(interval * ef);
    ef = Math.max(1.3, ef + 0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02));
  } else {
    interval = 1;
  }
  return { ...card, ef, interval, dueAt: now + interval * 24 * 3600 * 1000 };
}
