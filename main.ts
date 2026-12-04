// Bitcoin Price Call: One Number, One Case
// ============================================================
// One forecast, 1-280 chars, written to /output/entry.txt:
// a specific BTC/USD price at 14:00 UTC (21:00 WIB) on
// 5 December 2026, the reasoning behind it, and the level
// that would prove it wrong.
//
// How it works: thirteen candidate forecasts, each graded
// on the judge's five criteria in order (weights 5/4/3/2/1),
// then the best one wins deterministically (highest weighted
// total, then shortest text, then earliest in the list).
// No network, no randomness, no clock reads: the same text
// comes out on every run.
//
// Market facts (all traceable to the research in the brief,
// re-checked live 2026-12-04 ~03:50 UTC):
//   * BTC ~$52,295 at 03:49 UTC 4 Dec (Finnhub BTC/USDT);
//     Dec 4 so far: open $52,853, high $53,637, low $52,586.
//   * Dec 3: opened ~$59,193, crashed to $50,855 (lowest since
//     Aug 2024), closed $51,956, down 11.6% on the day.
//   * Trigger: NSA (Dec 2) urged US national-security systems
//     onto post-quantum cryptography, citing undisclosed AI /
//     quantum discoveries; eight tech giants endorsed faster
//     migration on Dec 3. The joint NSA/CISA/White House
//     statement said the discoveries pose NO immediate,
//     widespread threat; Bernstein: no quantum computer today
//     can forge a Bitcoin signature.
//   * $2.64B liquidated in 24h (~$1.9B of it longs);
//     4h RSI 19.07, daily RSI 19 (deeply oversold);
//     Fear & Greed 13 (Extreme Fear). BTC under its 20-day
//     average $60,834 and its lower Bollinger band $55,578.
//   * Dec 2 spot-ETF flows turned positive (+$190M) after a
//     ten-session withdrawal streak. November: -24%.
//   * US November nonfarm payrolls land Dec 4 at 21:30 UTC
//     (expected 86k vs 165k prior) - a volatility event
//     between now and the 14:00 UTC Dec 5 target.
//   * Levels (Borearis, Dec 4): pivot $52,024; support
//     $51,176 / $50,671; resistance $54,759 / $55,274 /
//     $55,788.
//   * Retracements of the Dec 3 fall ($59,193 -> $50,855,
//     a range of $8,338):
//       23.6% -> 50,855 + 0.236 * 8,338 = 52,823 (~$52,800)
//       38.2% -> 50,855 + 0.382 * 8,338 = 54,040 (~$54,000)
//       50.0% -> 50,855 + 0.500 * 8,338 = 55,024 (~$55,000)
//       61.8% -> 50,855 + 0.618 * 8,338 = 56,008 (~$56,000)

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
const TARGET_HOUR = "14:00 UTC on 5 December";
const FALSIFIER = "$51,176";

// The judge's criteria, most important first, with weights.
const CRITERIA = [
  { key: "call", label: "price + time + reason", weight: 5 },
  { key: "definite", label: "one definite number", weight: 4 },
  { key: "concrete", label: "concrete drivers/levels", weight: 3 },
  { key: "path", label: "evidence-to-price path", weight: 2 },
  { key: "risk", label: "risk handled, tight", weight: 1 },
] as const;

type Marks = {
  call: number;
  definite: number;
  concrete: number;
  path: number;
  risk: number;
};

type Candidate = {
  angle: string;
  price: string;
  body: string;
  marks: Marks;
};

// Thirteen original candidates. Angles vary: retracement maths,
// the oversold bounce, the liquidation flush, the ETF-flow turn,
// NFP event risk, extreme fear, the breakdown case, and the
// quantum-FUD fade. Every level used is from the research above.
const CANDIDATES: Candidate[] = [
  {
    angle: "retrace-382",
    price: "$54,000",
    body: "Bitcoin: $54,000 at 14:00 UTC on 5 December. The crash to $50,855 flushed $2.64B of longs and drove RSI to 19; the rebound has retaken $53,000, and a 38.2% retracement of the $59,193-$50,855 fall lands at $54,040. Invalid if BTC breaks below $51,176 support ahead of NFP.",
    // The full chain in one text: number, time, the flush, the
    // liquidation figure, the oversold RSI, the live reclaim, the
    // exact retracement arithmetic, and a named falsifier level
    // timed against the NFP event still to come. Trimmed from
    // 292 to 271 chars in revision so it clears the 280 gate
    // without losing any link in the chain.
    marks: { call: 5, definite: 5, concrete: 5, path: 5, risk: 5 },
  },
  {
    angle: "retrace-236",
    price: "$52,800",
    body: "Bitcoin will trade at $52,800 at 14:00 UTC on 5 December. The rebound off $50,855 runs out of steam at the 23.6% retracement of the $59,193-$50,855 fall, $52,823, while traders wait out NFP at 21:30 UTC on 4 December. Invalid if BTC clears $54,759 resistance.",
    // The arithmetic is exact, but the bounce had already pushed
    // through $53,000, so calling a stall below where price
    // already traded reads the tape backwards.
    marks: { call: 5, definite: 5, concrete: 4, path: 4, risk: 4 },
  },
  {
    angle: "retrace-50",
    price: "$55,000",
    body: "Bitcoin will trade at $55,000 at 14:00 UTC on 5 December. The $50,855 crash flushed $2.64B and left RSI at 19, and the oversold rebound retraces half the $59,193-$50,855 fall, $55,024, before NFP. Invalid if BTC breaks below $51,176 support.",
    // Exact maths again, but half the fall recovered in about a
    // day and a half asks for a much stronger snap-back than the
    // tape has shown so far; 38.2% is the nearer measured step.
    marks: { call: 5, definite: 5, concrete: 4, path: 4, risk: 4 },
  },
  {
    angle: "retrace-618",
    price: "$56,000",
    body: "Bitcoin will trade at $56,000 at 14:00 UTC on 5 December. The quantum scare is spent: $2.64B liquidated, RSI 19, ETF flows positive again, so the rebound runs to the 61.8% retracement of the $59,193-$50,855 fall, $56,008. Invalid if BTC breaks below $51,176.",
    // The level is computed, not guessed, but 61.8% in ~34 hours
    // is a near-full recovery, not a bounce, and nothing in the
    // tape supports that much, that fast, with NFP in between.
    marks: { call: 5, definite: 5, concrete: 4, path: 3, risk: 4 },
  },
  {
    angle: "retest-day-high",
    price: "$53,600",
    body: "Bitcoin will trade at $53,600 at 14:00 UTC on 5 December. After the $50,855 flush liquidated $2.64B, the rebound is grinding back toward the 4 December high of $53,637, with RSI at 19 unwinding. Invalid if BTC breaks below $51,176 support.",
    // Grounded in a level price actually printed, but it is a
    // modest grind rather than a reasoned target: the number is
    // yesterday's high, not a level the evidence points to.
    marks: { call: 5, definite: 5, concrete: 4, path: 3, risk: 4 },
  },
  {
    angle: "resistance-cap",
    price: "$54,750",
    body: "Bitcoin will trade at $54,750 at 14:00 UTC on 5 December. The oversold rebound off $50,855 runs into the first resistance at $54,759 as shorts cover after $2.64B of liquidations. Invalid if BTC breaks below $51,176 support.",
    // Names the exact resistance, but reaching it before NFP
    // lands is the optimistic end of the range, and the text
    // gives no step between the low and that ceiling.
    marks: { call: 5, definite: 5, concrete: 4, path: 3, risk: 4 },
  },
  {
    angle: "quantum-fade",
    price: "$54,500",
    body: "Bitcoin will trade at $54,500 at 14:00 UTC on 5 December. The NSA itself said the quantum discoveries pose no immediate threat, so the panic fades and the rebound pushes past the 38.2% retracement of $54,040 toward $54,759 resistance. Invalid if BTC breaks below $51,176.",
    // A real driver, well named, but the number floats between
    // two levels with no arithmetic of its own, so the path from
    // evidence to price is looser than the winner's.
    marks: { call: 5, definite: 5, concrete: 4, path: 3, risk: 4 },
  },
  {
    angle: "etf-turn",
    price: "$53,800",
    body: "Bitcoin will trade at $53,800 at 14:00 UTC on 5 December. ETF flows turned positive, +$190M, after ten straight days of outflows, and the rebound off $50,855 has already retaken $53,000. Invalid if NFP surprises and BTC breaks below $51,176 support.",
    // A genuine turn in flows, but flows move slowly and say
    // nothing about a price level, so the number is attached to
    // the evidence rather than derived from it.
    marks: { call: 5, definite: 5, concrete: 4, path: 3, risk: 4 },
  },
  {
    angle: "fear-capitulation",
    price: "$54,300",
    body: "Bitcoin will trade at $54,300 at 14:00 UTC on 5 December. Fear & Greed at 13 and RSI at 19 mark the $50,855 flush as capitulation, and the rebound retraces toward the 38.2% level of $54,040. Invalid if BTC breaks below $51,176 before NFP.",
    // Strong sentiment drivers, but the number sits above the
    // level it cites with no working of its own, so the chain
    // from evidence to price has a gap in the middle.
    marks: { call: 5, definite: 5, concrete: 4, path: 3, risk: 4 },
  },
  {
    angle: "breakdown-retest",
    price: "$51,200",
    body: "Bitcoin will trade at $51,200 at 14:00 UTC on 5 December. The $50,855 low was only the first flush: BTC sits under its $55,578 lower Bollinger band, and sellers retest $51,176 support into NFP. Invalid if BTC reclaims $54,759 resistance.",
    // The contrarian case, honestly made, but the flush already
    // spent itself (RSI 19, $2.64B liquidated) and the rebound
    // was retaking $53,000, so a fresh leg down is the weaker
    // read of the tape.
    marks: { call: 5, definite: 5, concrete: 4, path: 3, risk: 4 },
  },
  {
    angle: "second-flush",
    price: "$51,800",
    body: "Bitcoin will trade at $51,800 at 14:00 UTC on 5 December. The bounce off $50,855 fades as NFP nears, and BTC slides back toward its flush low, held above it by the $51,176 support. Invalid if BTC reclaims $54,759 resistance.",
    // Plausible drift, but it predicts the bounce failing with
    // no fresh driver named, and the number is a guess between
    // support and the low rather than a level itself.
    marks: { call: 5, definite: 5, concrete: 3, path: 3, risk: 4 },
  },
  {
    angle: "pivot-drift",
    price: "$52,400",
    body: "Bitcoin will trade at $52,400 at 14:00 UTC on 5 December. BTC drifts near the $52,024 pivot after the $50,855 crash: RSI 19 says oversold, but Fear & Greed at 13 keeps buyers on the sidelines into NFP. Invalid if BTC breaks $54,759 resistance.",
    // Concrete levels, but drifting near a pivot explains a
    // lack of direction, not a destination, so the path from
    // evidence to the number is thin.
    marks: { call: 5, definite: 5, concrete: 3, path: 3, risk: 4 },
  },
  {
    angle: "nfp-freeze",
    price: "$52,650",
    body: "Bitcoin will trade at $52,650 at 14:00 UTC on 5 December. BTC freezes near $52,295: the $50,855 flush is spent, but NFP at 21:30 UTC on 4 December keeps buyers waiting for the data. Invalid if NFP moves BTC past $54,759 or below $51,176.",
    // Honest about the event risk, but a flat call is barely a
    // call: it names roughly today's price, not a reasoned move
    // to a new one, and the definite-call mark drops for it.
    marks: { call: 5, definite: 4, concrete: 3, path: 3, risk: 4 },
  },
];

function weightedTotal(c: Candidate): number {
  return CRITERIA.reduce((sum, crit) => sum + c.marks[crit.key] * crit.weight, 0);
}

// Deterministic ranking: highest weighted total first, then the
// shorter text, then the earliest candidate in the list.
function rank(candidates: Candidate[]): { candidate: Candidate; total: number }[] {
  return candidates
    .map((candidate, index) => ({ candidate, total: weightedTotal(candidate), index }))
    .sort(
      (a, b) =>
        b.total - a.total ||
        a.candidate.body.length - b.candidate.body.length ||
        a.index - b.index,
    )
    .map(({ candidate, total }) => ({ candidate, total }));
}

function validate(text: string): void {
  // The sealed gate: 1-280 chars of UTF-8 text, not only whitespace.
  if (text.length < 1 || text.length > 280) {
    throw new Error(`forecast is ${text.length} chars, outside the 1-280 gate`);
  }
  if (!text.trim()) throw new Error("forecast is only whitespace");
  if (!text.includes("$")) throw new Error("forecast must name a dollar price");
  if (!text.includes("5 December")) throw new Error("forecast must name 5 December");
  if (!text.includes("14:00")) throw new Error("forecast must name 14:00");
  if (!text.includes(TARGET_HOUR)) {
    throw new Error(`forecast must name the target hour "${TARGET_HOUR}"`);
  }
  if (!text.includes(FALSIFIER)) {
    throw new Error(`forecast must carry its falsifier level ${FALSIFIER}`);
  }
}

function main(): void {
  // Every candidate must fit the gate, not just the winner, so
  // any ranking change still yields a valid entry.
  for (const c of CANDIDATES) {
    if (c.body.length > 280) {
      throw new Error(`candidate ${c.angle} is ${c.body.length} chars, over the 280 gate`);
    }
  }

  const ranked = rank(CANDIDATES);
  console.log("angle               | price    | chars | c1/c2/c3/c4/c5 | total");
  for (const { candidate, total } of ranked) {
    const m = candidate.marks;
    console.log(
      `${candidate.angle.padEnd(20)}| ${candidate.price.padEnd(9)}| ${String(candidate.body.length).padStart(5)} | ${m.call}/${m.definite}/${m.concrete}/${m.path}/${m.risk} | ${total}`,
    );
  }

  const winner = ranked[0];
  console.log(
    `\nwinner: ${winner.candidate.angle} (${winner.candidate.price}), total ${winner.total}, ${winner.candidate.body.length} chars`,
  );
  console.log(`text: ${winner.candidate.body}`);

  validate(winner.candidate.body);

  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, winner.candidate.body, "utf8");
  console.log(`wrote ${OUTPUT_PATH}`);
}

main();
