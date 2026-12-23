import { useMemo, useRef } from 'react';
import type { CSSProperties, PointerEvent, ReactNode } from 'react';
import { END, START } from '../lib/day';
import { clock, elevation } from '../lib/sun';
import { clockParts } from '../lib/clock';

interface DialProps {
  minute: number;
  onMove: (minute: number) => void;
  date: string;
  timezone: string;
  locale: string;
  sunset: number;
  /** Which day this is, in the owner's words. */
  label: string;
  /** What a screen reader hears for the chosen hour. */
  spoken: string;
  /** Nobody has moved it yet: the sun says what to do. */
  fresh: boolean;
  /** The flag above the sun: the hour, its line and the Book button. */
  children: ReactNode;
}

const STEP = 5;
const SPAN = END - START;

/**
 * The hour dial. The curve is the sun's real height over the orchard on that day; the straight line is the horizon,
 * so the disc sets where the sun sets. It is a real range input (arrow keys: five minutes, Page Up and Down: an hour)
 * with the whole band taking the pointer: press anywhere on it, or take the sun and slide. Up and down still scrolls.
 */
export function Dial({ minute, onMove, date, timezone, locale, sunset, label, spoken, fresh, children }: DialProps) {
  const track = useRef<HTMLDivElement>(null); // the hours themselves: noon at its left edge, the last hour at its right
  const range = useRef<HTMLInputElement>(null);

  const sky = useMemo(() => {
    const points: [number, number][] = [];
    for (let t = START; t <= END; t += 10) points.push([t - START, elevation(date, t, timezone)]);
    const top = Math.max(...points.map((p) => p[1]));
    const bottom = Math.min(...points.map((p) => p[1]));
    const y = (degrees: number) => ((top - degrees) / (top - bottom)) * 100;
    return { y, horizon: y(-0.8), path: `M${points.map(([x, e]) => `${x} ${y(e).toFixed(2)}`).join('L')}` };
  }, [date, timezone]);

  const hours = Array.from({ length: SPAN / 60 + 1 }, (_, i) => clockParts(clock(START + i * 60), locale).time.replace(/[:.]00$/, ''));
  const part = (minute - START) / SPAN;

  const take = (e: PointerEvent<HTMLDivElement>) => {
    const box = track.current?.getBoundingClientRect();
    if (!box) return;
    const at = Math.min(1, Math.max(0, (e.clientX - box.left) / box.width));
    onMove(START + Math.round((at * SPAN) / STEP) * STEP);
  };

  return (
    <div className="dial" style={{ '--part': part, '--height': sky.y(elevation(date, minute, timezone)) / 100, '--horizon': sky.horizon / 100, '--down': (sunset - START) / SPAN } as CSSProperties}>
      <div className="dial__inner">
        <div className="flag">{children}</div>
        <div
          className="dial__track"
          onPointerDown={(e) => {
            if (e.button !== 0) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            range.current?.focus({ preventScroll: true });
            take(e);
          }}
          onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && take(e)}
        >
          <div className="dial__sky" ref={track} aria-hidden="true">
            <svg viewBox={`0 0 ${SPAN} 100`} preserveAspectRatio="none" focusable="false">
              <path className="dial__path" d={sky.path} />
              <path className="dial__horizon" d={`M0 ${sky.horizon}H${SPAN}`} />
            </svg>
            <span className={`dial__down${minute > sunset - 12 ? ' is-past' : ''}`}>sunset {clockParts(clock(sunset), locale).time}</span>
            <span className="dial__needle" />
            <span className={`dial__sun${minute > sunset ? ' is-down' : ''}`} />
          </div>
          <ol className="dial__hours" role="list" aria-hidden="true">
            {hours.map((h, i) => (
              <li key={h} style={{ '--i': i / (hours.length - 1) } as CSSProperties}>
                {h}
              </li>
            ))}
          </ol>
          <input
            ref={range}
            className="dial__range"
            type="range"
            min={START}
            max={END}
            step={STEP}
            value={minute}
            aria-label={`Hour of the day. ${label}`}
            aria-valuetext={spoken}
            onChange={(e) => onMove(Number(e.target.value))}
            onKeyDown={(e) => {
              const jump = e.key === 'PageUp' ? 60 : e.key === 'PageDown' ? -60 : 0;
              if (!jump) return;
              e.preventDefault();
              onMove(Math.min(END, Math.max(START, minute + jump)));
            }}
          />
        </div>
        <p className={`dial__label${minute < START + 170 ? ' is-under' : ''}`}>
          {label}. <span className={fresh ? '' : 'is-done'}>Slide the sun.</span>
        </p>
      </div>
    </div>
  );
}
