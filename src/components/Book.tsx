import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookingReady, lastStep } from '../lib/booking';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { BookingFallback } from './booking/BookingFallback';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

interface BookProps {
  values: SiteValues;
  business: Resource<Business>;
  services: Resource<Service[]>;
  onRetry: () => void;
  onBook: StartBooking;
}

/** #book: the last invitation, after dinner. While online booking is off, every Book link lands here and <BookingFallback> says how to book instead. */
export function Book({ values, business, services, onRetry, onBook }: BookProps) {
  const ready = bookingReady(business, services);
  const last = business.status === 'ready' ? lastStep(business.data.policies.autoConfirm) : null;
  return (
    <section id="book" className="book" data-hour="night" aria-labelledby="book-title">
      {values['book.photo'] && <Photo className="book__photo" image={values['book.photo']} sizes="max(100vw, 150vh)" />}
      <div className="book__words">
        <h2 id="book-title">
          <Emphasis text={values['book.title']} />
        </h2>
        {ready ? (
          <>
            {values['book.intro'] && <p className="book__intro">{values['book.intro']}</p>}
            <a className="btn" href="#book" onClick={bookLink(onBook)}>
              {values['hero.cta']}
            </a>
            {last && <p className="book__last">{last.text}</p>}
          </>
        ) : (
          <BookingFallback business={business} services={services} onRetry={onRetry} />
        )}
      </div>
    </section>
  );
}
