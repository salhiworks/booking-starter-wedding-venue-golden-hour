import { useEffect, useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import type { Business } from '@profitstudio/booking-engine';
import type { SiteImage } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { PLACE } from '../content/place';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import { FIRST, lightAt, mix } from '../lib/day';
import { headlineFit } from '../lib/headline';
import { clock, minutesOf, sunset } from '../lib/sun';
import { clockParts, SITE_LOCALE } from '../lib/clock';
import { SITE } from '../site.config';
import { Dial } from './Dial';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

interface HeroProps {
  values: SiteValues;
  business: Business | null;
  onBook: StartBooking;
}

const TALL = '(max-aspect-ratio: 1/1)';
const VIEW_DATE = `${new Date().getFullYear()}-${PLACE.day}`;

/**
 * The first screen: one view, four times of day, and the hour dial that moves between them. The headline stands in
 * the sky between two copies of the photographs: the upper copy is cut out along the trees and the barn roof
 * (public/photos/front-*), so leaves pass in front of the letters. Which photograph shows when: src/lib/day.ts.
 */
export function Hero({ values, business, onBook }: HeroProps) {
  const timezone = business?.timezone ?? SITE.timezone;
  const locale = business?.locale ?? SITE_LOCALE;
  const [minute, setMinute] = useState(FIRST);
  const [touched, setTouched] = useState(false);
  const rest = useAfterLoad();
  const down = useMemo(() => sunset(VIEW_DATE, timezone), [timezone]);
  const light = lightAt(minute, down);

  // The header and the page's top take the same light.
  useEffect(() => {
    document.documentElement.dataset.light = light;
  }, [light]);

  const move = (next: number) => {
    setMinute(next);
    setTouched(true);
  };

  const moments = values['hero.hours'].map((h) => ({ at: minutesOf(h.time), text: h.text })).filter((h) => !Number.isNaN(h.at)).sort((a, b) => a.at - b.at);
  const line = moments.filter((h) => h.at <= minute).at(-1)?.text ?? '';
  const now = clockParts(clock(minute), locale);
  const shown = mix(minute, down);

  const views = [
    { id: 'golden', image: values['hero.golden'], small: '/photos/golden-tall-840.webp', always: true },
    { id: 'noon', image: values['hero.noon'], small: '/photos/noon-tall-840.webp' },
    { id: 'dusk', image: values['hero.dusk'], small: '/photos/dusk-tall-840.webp' },
    { id: 'night', image: values['hero.night'], small: '/photos/night-tall-840.webp' },
  ].filter((v): v is typeof v & { image: SiteImage } => Boolean(v.image) && (v.always || rest));
  // Only the hour on show is described to a screen reader. Golden hour lies underneath, so it stands in for a missing one.
  const on = views.some((v) => v.id === light) ? light : 'golden';
  // The cut-out belongs to the starter's own view; with the owner's photographs the headline simply stands on the sky.
  const cut = values['hero.golden']?.src.startsWith('/photos/') ?? false;

  return (
    <section
      id="top"
      data-hour="top"
      className={`hero${cut ? ' hero--cut' : ''}`}
      aria-labelledby="hero-title"
      style={{ '--o-golden': shown.golden, '--o-dusk': shown.dusk, '--o-night': shown.night } as CSSProperties}
    >
      <div className="view">
        <div className="view__layer">
          {views.map((v) => (
            <div key={v.id} className={`view__photo view__photo--${v.id}`} aria-hidden={v.id !== on}>
              <Photo image={v.image} sizes="100vw" priority={v.always} small={{ key: v.small, media: TALL, sizes: '100vw' }} />
            </div>
          ))}
        </div>
        <h1 id="hero-title" className="hero__title" style={{ '--fit': headlineFit(values['hero.title']) } as CSSProperties}>
          <Emphasis text={values['hero.title']} />
        </h1>
        {cut && (
          <div className="view__layer view__layer--front" aria-hidden="true">
            {views.map((v) => (
              <div key={v.id} className={`view__photo view__photo--${v.id}`} aria-hidden="true">
                <Photo image={{ ...v.image, alt: '' }} sizes="100vw" priority={v.always} small={{ key: v.small, media: TALL, sizes: '100vw' }} />
              </div>
            ))}
          </div>
        )}
      </div>

      <Dial
        minute={minute}
        onMove={move}
        date={VIEW_DATE}
        timezone={timezone}
        locale={locale}
        sunset={down}
        label={values['hero.day']}
        spoken={`${now.time} ${now.half}. ${line}`}
        fresh={!touched}
      >
        <p className="flag__time" aria-live="off">
          {now.time}
          {now.half && <small> {now.half}</small>}
        </p>
        <p className="flag__line">{line}</p>
        <a className="btn" href="#book" onClick={bookLink(onBook, null, touched ? `The hour we care about most: around ${now.time} ${now.half}`.trim() + '.' : undefined)}>
          {values['hero.cta']}
        </a>
      </Dial>
    </section>
  );
}

/** The other three times of day wait until the page has loaded: the first screen needs only one. */
function useAfterLoad(): boolean {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let timer = 0;
    const go = () => {
      timer = window.setTimeout(() => setReady(true), 250);
    };
    if (document.readyState === 'complete') go();
    else window.addEventListener('load', go, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('load', go);
    };
  }, []);
  return ready;
}
