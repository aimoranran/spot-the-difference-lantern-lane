/**
 * Lantern Lane — Spot the Difference
 *
 * Entry point / typed game configuration.
 * The playable build is the self-contained `game/index.html`
 * (no dependencies, works offline). This module mirrors the
 * level + difference configuration in TypeScript so the game
 * data can be imported, tested, or ported without scraping HTML.
 */

export interface Difference {
  /** Stable id used by the scene painter. */
  id: string;
  /** Centre of the changed detail, in 800×600 scene coordinates. */
  x: number;
  y: number;
  /** Tap radius in scene units (scaled per level). */
  r: number;
  /** Human-readable description shown when found / hinted. */
  label: string;
}

export interface Level {
  name: string;
  /** Seconds on the clock. */
  time: number;
  /** Multiplier on tap radius — smaller is harder. */
  radiusScale: number;
  /** Exactly seven difference ids. */
  diffs: string[];
  sign: string;
  signAlt: string;
}

export const SCENE_WIDTH = 800;
export const SCENE_HEIGHT = 600;
export const DIFFS_PER_LEVEL = 7;
export const WRONG_TAP_PENALTY_SECONDS = 3;
export const HINTS_PER_LEVEL = 3;
export const HINT_COST = 50;
export const BASE_POINTS = 100;
export const COMBO_STEP_POINTS = 25;
export const TIME_BONUS_PER_SECOND = 5;

export const DIFFERENCES: Record<string, Difference> = {
  moon:     { id: "moon",     x: 688, y: 82,  r: 52, label: "the moon changed shape" },
  star:     { id: "star",     x: 120, y: 70,  r: 40, label: "a star went missing" },
  lantern:  { id: "lantern",  x: 400, y: 118, r: 44, label: "the middle lantern changed colour" },
  bulb:     { id: "bulb",     x: 196, y: 150, r: 38, label: "a string-light bulb went out" },
  flag:     { id: "flag",     x: 150, y: 176, r: 42, label: "the rooftop flag changed" },
  clock:    { id: "clock",    x: 632, y: 252, r: 46, label: "the clock tells a different time" },
  sign:     { id: "sign",     x: 400, y: 300, r: 58, label: "the shop sign changed" },
  window:   { id: "window",   x: 238, y: 330, r: 46, label: "a window light switched" },
  awning:   { id: "awning",   x: 400, y: 382, r: 60, label: "the awning stripes changed" },
  wreath:   { id: "wreath",   x: 556, y: 408, r: 46, label: "the door wreath vanished" },
  bird:     { id: "bird",     x: 96,  y: 262, r: 42, label: "the bird flew away" },
  smoke:    { id: "smoke",    x: 668, y: 190, r: 44, label: "the chimney smoke stopped" },
  balloon:  { id: "balloon",  x: 716, y: 330, r: 44, label: "a balloon popped" },
  cat:      { id: "cat",      x: 292, y: 512, r: 52, label: "the cat's tail moved" },
  basket:   { id: "basket",   x: 512, y: 486, r: 48, label: "the bicycle basket lost its flowers" },
  pot:      { id: "pot",      x: 128, y: 520, r: 46, label: "the flower pot changed" },
  apples:   { id: "apples",   x: 648, y: 516, r: 50, label: "the crate of apples changed" },
  puddle:   { id: "puddle",   x: 420, y: 552, r: 56, label: "the puddle shrank" },
  plant:    { id: "plant",    x: 742, y: 500, r: 46, label: "the tall plant lost a leaf" },
  banner:   { id: "banner",   x: 400, y: 206, r: 56, label: "the banner stripe changed" },
  umbrella: { id: "umbrella", x: 84,  y: 430, r: 48, label: "the umbrella changed colour" },
};

export const LEVELS: Level[] = [
  {
    name: "Night Market",
    time: 100,
    radiusScale: 1.0,
    diffs: ["moon", "lantern", "sign", "cat", "window", "balloon", "puddle"],
    sign: "NOODLE BAR",
    signAlt: "TEA HOUSE",
  },
  {
    name: "Sunrise Harbor",
    time: 90,
    radiusScale: 0.92,
    diffs: ["star", "clock", "awning", "bird", "basket", "apples", "flag"],
    sign: "FISH MARKET",
    signAlt: "BOAT RENTAL",
  },
  {
    name: "Rainy Garden",
    time: 80,
    radiusScale: 0.85,
    diffs: ["bulb", "wreath", "smoke", "pot", "plant", "banner", "umbrella"],
    sign: "GARDEN CAFÉ",
    signAlt: "FLOWER SHOP",
  },
];

/** Nearest unfound difference within tap radius, or null for a miss. */
export function pickDifference(
  level: Level,
  found: ReadonlySet<string>,
  x: number,
  y: number,
): Difference | null {
  let best: Difference | null = null;
  let bestDist = Infinity;
  for (const id of level.diffs) {
    if (found.has(id)) continue;
    const d = DIFFERENCES[id];
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist < d.r * level.radiusScale && dist < bestDist) {
      best = d;
      bestDist = dist;
    }
  }
  return best;
}

/** Points for a find at the given combo multiplier (×1, ×2, …). */
export function pointsForFind(combo: number): number {
  return BASE_POINTS + (combo - 1) * COMBO_STEP_POINTS;
}

/** Validate the shipped configuration (used by tests / CI). */
export function validateConfig(): string[] {
  const problems: string[] = [];
  for (const level of LEVELS) {
    if (level.diffs.length !== DIFFS_PER_LEVEL)
      problems.push(`${level.name}: expected ${DIFFS_PER_LEVEL} diffs`);
    for (const id of level.diffs) {
      const d = DIFFERENCES[id];
      if (!d) problems.push(`${level.name}: unknown diff "${id}"`);
      else if (d.x < 0 || d.x > SCENE_WIDTH || d.y < 0 || d.y > SCENE_HEIGHT)
        problems.push(`${level.name}: diff "${id}" outside scene`);
    }
  }
  return problems;
}

export default { LEVELS, DIFFERENCES, pickDifference, pointsForFind, validateConfig };
