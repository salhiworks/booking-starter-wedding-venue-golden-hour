/**
 * Where the orchard is, and the day the first screen shows. The site works out the sun from these
 * (src/lib/sun.ts): every sunset on the page is calculated, never typed. Change them for another place.
 */
export const PLACE = {
  latitude: 41.93,
  longitude: -73.91,
  /** The day on the first screen's dial, "MM-DD". Its words are in site.ts ("hero.day"). */
  day: '09-12',
  /** The months the table of sunsets lists (site.ts holds one line about each: "year.m5" …). */
  season: [5, 6, 7, 8, 9, 10],
} as const;
