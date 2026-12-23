import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

/** What the place gives and what the couple brings, sat down on the two sides of one table. Five places a side. */
export function Table({ values }: { values: SiteValues }) {
  return (
    <section id="table" className="table" data-hour="linen" aria-labelledby="table-title">
      <h2 id="table-title" className="table__title">
        <Emphasis text={values['table.title']} />
      </h2>
      {values['table.photo'] && <Photo className="table__photo" image={values['table.photo']} sizes="(min-width: 60rem) 36vw, 50vw" />}
      <div className="table__side table__side--here">
        <h3>{values['table.here']}</h3>
        <ul role="list">
          {values['table.hereItems'].map((item, i) => (
            <li key={i}>{item.text}</li>
          ))}
        </ul>
      </div>
      <div className="table__side table__side--bring">
        <h3>{values['table.bring']}</h3>
        <ul role="list">
          {values['table.bringItems'].map((item, i) => (
            <li key={i}>{item.text}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
