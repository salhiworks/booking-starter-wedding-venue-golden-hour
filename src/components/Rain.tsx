import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

export function Rain({ values }: { values: SiteValues }) {
  return (
    <section id="rain" className="rain" data-hour="rain" aria-labelledby="rain-title">
      {values['rain.photo'] && <Photo className="rain__photo" image={values['rain.photo']} sizes="max(100vw, 150vh)" />}
      <div className="rain__words">
        <h2 id="rain-title">
          <Emphasis text={values['rain.title']} />
        </h2>
        <p>{values['rain.text']}</p>
      </div>
    </section>
  );
}
