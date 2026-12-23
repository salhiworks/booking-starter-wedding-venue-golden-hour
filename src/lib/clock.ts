import { formatClockTime } from '@profitstudio/booking-engine';

export const SITE_LOCALE = 'en-US';

/** "18:40" → { time: "6:40", half: "PM" } in the business's own way of writing the time. */
export function clockParts(time: string, locale: string): { time: string; half: string } {
  const text = formatClockTime(time, locale);
  const m = /^([\d:.]+)\s*(.*)$/.exec(text);
  return m ? { time: m[1], half: m[2] } : { time: text, half: '' };
}
