import { PLACE } from '../content/place';

/** The sun over the orchard, from the general solar position equations (NOAA). Good to about a minute or two. */
const RAD = Math.PI / 180;
const DAY = 86_400_000;

/** Minutes the time zone is ahead of UTC at noon on that day. */
function offsetMinutes(date: string, timezone: string): number {
  const at = new Date(`${date}T12:00:00Z`);
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', { timeZone: timezone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' })
      .formatToParts(at)
      .map((x) => [x.type, Number(x.value)]),
  );
  return Math.round((Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - at.getTime()) / 60_000);
}

function terms(date: string, minutes: number) {
  const at = new Date(`${date}T00:00:00Z`);
  const day = (at.getTime() - Date.UTC(at.getUTCFullYear(), 0, 1)) / DAY;
  const g = ((2 * Math.PI) / 365) * (day + (minutes / 60 - 12) / 24);
  return {
    equation: 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g)),
    declination:
      0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g),
  };
}

/** How high the sun stands, in degrees above the horizon, at a local time in minutes after midnight. */
export function elevation(date: string, minutes: number, timezone: string): number {
  const { equation, declination } = terms(date, minutes);
  const hour = ((minutes + equation + 4 * PLACE.longitude - offsetMinutes(date, timezone)) / 4 - 180) * RAD;
  const lat = PLACE.latitude * RAD;
  return Math.asin(Math.sin(lat) * Math.sin(declination) + Math.cos(lat) * Math.cos(declination) * Math.cos(hour)) / RAD;
}

/** The local time of sunset on a day, in minutes after midnight. */
export function sunset(date: string, timezone: string): number {
  const { equation, declination } = terms(date, 18 * 60);
  const lat = PLACE.latitude * RAD;
  const half = Math.acos((Math.cos(90.833 * RAD) - Math.sin(lat) * Math.sin(declination)) / (Math.cos(lat) * Math.cos(declination))) / RAD;
  return Math.round(720 + 4 * (half - PLACE.longitude) - equation + offsetMinutes(date, timezone));
}

/** 1120 → "18:40", the form formatClockTime() reads. */
export const clock = (minutes: number) => `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;

/** "16:30" → 990; NaN when it isn't a time. */
export function minutesOf(time: string): number {
  const m = /^\s*(\d{1,2})[:.](\d{2})\s*$/.exec(time);
  return m ? Number(m[1]) * 60 + Number(m[2]) : NaN;
}
