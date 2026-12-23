import { useState } from 'react';
import type { CSSProperties } from 'react';
import type { Business } from '@profitstudio/booking-engine';
import { PLACE } from '../content/place';
import { clockParts, SITE_LOCALE } from '../lib/clock';
import type { SiteValues } from '../lib/content';
import { END, START } from '../lib/day';
import { clock, sunset } from '../lib/sun';
import { SITE } from '../site.config';
import { Emphasis } from './Emphasis';

const thisYear = () => new Date().getFullYear();

const part = (minute: number) => (minute - START) / (END - START);

/** The dial's evening, once for every month: day, the last hour of sun, night. All six edges are calculated. */
export function Year({ values, business }: { values: SiteValues; business: Business | null }) {
  const timezone = business?.timezone ?? SITE.timezone;
  const locale = business?.locale ?? SITE_LOCALE;
  const [year] = useState(thisYear);
  const name = new Intl.DateTimeFormat(locale, { month: 'long', timeZone: 'UTC' });
  const hours = Array.from({ length: 12 }, (_, i) => clockParts(clock(START + i * 60), locale).time.replace(/[:.]00$/, ''));
  return (
    <section id="light" className="year" data-hour="gold" aria-labelledby="year-title">
      <div className="year__head">
        <h2 id="year-title">
          <Emphasis text={values['year.title']} />
        </h2>
        <p>{values['year.text']}</p>
      </div>
      <ol className="year__hours" role="list" aria-hidden="true">
        {hours.map((h, i) => (
          <li key={h} style={{ '--at': i / 11 } as CSSProperties}>
            {h}
          </li>
        ))}
      </ol>
      <dl className="year__months">
        {PLACE.season.map((m) => {
          const down = sunset(`${year}-${String(m).padStart(2, '0')}-15`, timezone);
          const at = clockParts(clock(down), locale);
          return (
            <div className="month" key={m} style={{ '--from': part(down - 60), '--down': part(down) } as CSSProperties}>
              <dt>{name.format(Date.UTC(year, m - 1, 15))}</dt>
              <dd className="month__note">{values[`year.m${m}`]}</dd>
              <dd className="month__down">
                <span className="sr-only">Sunset at </span>
                {at.time}
                <span className="sr-only"> {at.half}</span>
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
