import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';
import { seatsOf } from '../lib/seats';
import { Seats } from './Seats';

/** One part of the place: its photograph, its name, how many chairs it takes. Three of them, three layouts (site.css). */
export function Place({ values, part, hour, id }: { values: SiteValues; part: 'orchard' | 'longroom' | 'barn'; hour: string; id?: string }) {
  const photo = values[`${part}.photo`];
  const most = Math.max(seatsOf(values['orchard.seats']), seatsOf(values['longroom.seats']), seatsOf(values['barn.seats']), 1);
  return (
    <section id={id ?? part} className={`place place--${part}`} data-hour={hour} aria-labelledby={`${part}-title`}>
      {photo && <Photo className="place__photo" image={photo} sizes={part === 'longroom' ? '(min-width: 60rem) 64vw, 100vw' : 'max(100vw, 150vh)'} />}
      <div className="place__words">
        <h2 id={`${part}-title`} className="place__title">
          <Emphasis text={values[`${part}.title`]} />
        </h2>
        <p className="place__text">{values[`${part}.text`]}</p>
        <Seats count={values[`${part}.seats`]} most={most} />
      </div>
    </section>
  );
}
