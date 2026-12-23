/** The longest line when `words` are broken into `lines` lines as evenly as they go. */
function longest(words: string[], lines: number): number {
  if (lines === 1 || words.length === 1) return words.join(' ').length;
  return Math.min(...words.slice(1).map((_, i) => Math.max(words.slice(0, i + 1).join(' ').length, longest(words.slice(i + 1), lines - 1))));
}

const FULL = 13; // letters in a line at full size: "at every hour"
const THREE = 0.67; // the size at which three lines take the height of two

/**
 * How much smaller than full size the first screen's headline is set, so that it always ends above the hills:
 * two lines if they can stay large, otherwise three. The sky's own size is in site.css (.hero__title).
 */
export function headlineFit(text: string): number {
  const words = text.replace(/\*/g, '').trim().split(/\s+/);
  const two = Math.min(1, FULL / longest(words, 2));
  return two >= THREE ? two : Math.min(THREE, FULL / longest(words, 3));
}
