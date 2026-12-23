/**
 * The first screen's day: which photograph shows at which minute. Four photographs from one spot lie on top of each
 * other; each fades in over the one before. The two evening changes follow the real sunset, so the lamps come on
 * when they would.
 */
export const START = 12 * 60;
export const END = 23 * 60;
export const FIRST = 18 * 60 + 40;

export type Light = 'noon' | 'golden' | 'dusk' | 'night';

const ramp = (t: number, a: number, b: number) => {
  const x = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return Math.round(x * x * (3 - 2 * x) * 1000) / 1000;
};

/** How much of each later photograph shows at that minute. */
export const mix = (t: number, sunset: number) => ({
  golden: ramp(t, 15 * 60, sunset - 65),
  dusk: ramp(t, sunset - 8, sunset + 24),
  night: ramp(t, sunset + 40, sunset + 105),
});

/** The colour the words and the band take: one of four, never in between, so it always reads. */
export function lightAt(t: number, sunset: number): Light {
  if (t < sunset - 125) return 'noon';
  if (t < sunset + 7) return 'golden';
  return t < sunset + 75 ? 'dusk' : 'night';
}
