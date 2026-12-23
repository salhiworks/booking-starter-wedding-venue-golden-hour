import { todayInTimeZone } from '@profitstudio/booking-engine';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import { clockParts } from '../lib/clock';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, groups, priceLabel, splitDescription } from '../lib/services';
import { clock, sunset } from '../lib/sun';
import { Emphasis } from './Emphasis';
import { Notice } from './Notice';
import { Photo } from './Photo';

interface ServicesProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onRetry: () => void;
  onBook: StartBooking;
}

/** The tours, exactly as the engine lists them, beside the picture of one. A tour with "golden" in its name also gets today's real sunset. */
export function Services({ values, services, business, onRetry, onBook }: ServicesProps) {
  const locale = business?.locale ?? 'en-US';
  const low = business ? clockParts(clock(sunset(todayInTimeZone(business.timezone), business.timezone)), locale) : null;
  return (
    <section id="services" className="tours" data-hour="noon" aria-labelledby="services-title">
      {values['services.photo'] && <Photo className="tours__photo" image={values['services.photo']} sizes="(min-width: 60rem) 56vw, 100vw" />}
      <h2 id="services-title" className="tours__title">
        <Emphasis text={values['services.title']} />
      </h2>
      <div className="tours__body">
        {values['services.intro'] && <p className="tours__intro">{values['services.intro']}</p>}
        {services.status === 'loading' && <span className="skeleton skeleton--block" />}
        {services.status === 'error' && services.error.code !== 'NOT_CONFIGURED' && (
          <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
            <p>We couldn't load the tours just now.</p>
          </Notice>
        )}
        {services.status === 'ready' &&
          groups(services.data).map((g) => (
            <div className="tours__group" key={g.id}>
              {g.label && <h3 className="tours__when">{g.label}</h3>}
              <ul role="list">
                {g.services.map((s) => {
                  const { lead, goodFor } = splitDescription(s.description);
                  return (
                    <li className={`tour${/golden/i.test(s.name) ? ' tour--gold' : ''}`} key={s.id}>
                      <a className="tour__name" href="#book" onClick={bookLink(onBook, s.id)}>
                        <span className="sr-only">Book </span>
                        {s.name}
                      </a>
                      <p className="tour__meta">
                        <span aria-hidden="true">{durationLabel(s.durationMinutes)}</span>
                        <span className="sr-only">{durationSpoken(s.durationMinutes)}</span>
                        <span className="tour__price">{priceLabel(s, locale)}</span>
                      </p>
                      <p className="tour__text">
                        {lead}
                        {goodFor && <em> For {goodFor.charAt(0).toLowerCase() + goodFor.slice(1).replace(/\.$/, '')}.</em>}
                        {/golden/i.test(s.name) && low && (
                          <strong>
                            {' '}
                            Today the sun sets here at {low.time} {low.half}.
                          </strong>
                        )}
                      </p>
                      <a className="tour__book" href="#book" onClick={bookLink(onBook, s.id)} aria-hidden="true" tabIndex={-1}>
                        Book
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
      </div>
    </section>
  );
}
