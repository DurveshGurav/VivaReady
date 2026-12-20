/**
 * VivaReady spaced-repetition engine (SM-2 style, pure functions, no DOM).
 * Ratings: 1 = Blank/Wrong, 2 = Shaky, 3 = Solid, 4 = Exam-Ready.
 */
export const DAY_MS = 86400000;

export function newCard(now = Date.now()) {
  return { easeFactor: 2.5, intervalDays: 0, repetitions: 0, lastReviewed: null, nextReviewDate: now, mastery: 0, lapses: 0 };
}

/** Schedule a card after a 1-4 rating. Returns a NEW card object. */
export function schedule(card, rating, now = Date.now()) {
  const c = { ...newCard(now), ...(card || {}) };
  const r = Math.min(4, Math.max(1, Math.round(rating) || 1));
  c.lastReviewed = now;
  if (r === 1) {
    // Reset: same-session queue (due immediately), ease drops.
    c.repetitions = 0; c.intervalDays = 0; c.lapses += 1;
    c.easeFactor = Math.max(1.3, c.easeFactor - 0.2);
    c.nextReviewDate = now; c.mastery = 0.1;
  } else if (r === 2) {
    c.repetitions = Math.max(0, c.repetitions); c.intervalDays = 1;
    c.easeFactor = Math.max(1.3, c.easeFactor - 0.15);
    c.nextReviewDate = now + DAY_MS; c.mastery = 0.4;
  } else if (r === 3) {
    c.repetitions += 1;
    c.intervalDays = c.repetitions === 1 ? 1 : c.repetitions === 2 ? 6 : Math.round((c.intervalDays || 6) * c.easeFactor);
    c.nextReviewDate = now + c.intervalDays * DAY_MS; c.mastery = 0.75;
  } else {
    c.repetitions += 1;
    c.easeFactor = Math.min(2.8, c.easeFactor + 0.1);
    const base = c.repetitions === 1 ? 3 : c.repetitions === 2 ? 10 : Math.round((c.intervalDays || 10) * c.easeFactor * 1.3);
    c.intervalDays = base;
    c.nextReviewDate = now + base * DAY_MS; c.mastery = 1;
  }
  return c;
}

export function isDue(card, now = Date.now()) {
  return !card || !card.nextReviewDate || card.nextReviewDate <= now;
}

/** Recency-decayed mastery 0..1 for a card. */
export function decayedMastery(card, now = Date.now()) {
  if (!card || !card.lastReviewed) return 0;
  const days = Math.max(0, (now - card.lastReviewed) / DAY_MS);
  const halfLife = Math.max(2, (card.intervalDays || 1) * 2);
  return (card.mastery || 0) * Math.pow(0.5, days / halfLife);
}

/**
 * Readiness % over questions: [{id, topic, weight}].
 * Unseen questions count as 0. Weighted by exam weight (default 1).
 */
export function readiness(questions, cards, now = Date.now()) {
  let num = 0, den = 0; const perTopic = {};
  for (const q of questions) {
    const w = q.weight || 1, m = decayedMastery(cards[q.id], now);
    num += m * w; den += w;
    perTopic[q.topic] = perTopic[q.topic] || { num: 0, den: 0 };
    perTopic[q.topic].num += m * w; perTopic[q.topic].den += w;
  }
  const topics = {};
  for (const [t, v] of Object.entries(perTopic)) topics[t] = v.den ? Math.round((v.num / v.den) * 100) : 0;
  return { overall: den ? Math.round((num / den) * 100) : 0, topics };
}

/** Top-N highest-risk: lowest mastery x highest weight, due first. */
export function highestRisk(questions, cards, n = 3, now = Date.now()) {
  return [...questions]
    .map((q) => ({ ...q, risk: (1 - decayedMastery(cards[q.id], now)) * (q.weight || 1) * (isDue(cards[q.id], now) ? 1.5 : 1) }))
    .sort((a, b) => b.risk - a.risk).slice(0, n);
}

export function dueCount(questions, cards, now = Date.now()) {
  return questions.filter((q) => cards[q.id] && isDue(cards[q.id], now)).length;
}

/** Stable question ID from concept + question text (djb2 hash). */
export function questionId(language, concept, question) {
  const s = `${language}|${concept}|${question}`; let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return 'q_' + h.toString(36);
}
