import type { CSSProperties } from 'react';
import { seatsOf } from '../lib/seats';

/** One table drawn to scale: a mark for every chair, half on each side. The same scale in all three places, so length is capacity. */
export function Seats({ count, most }: { count: string; most: number }) {
  const n = Math.min(400, seatsOf(count));
  if (!n) return null;
  return (
    <div className="seats" style={{ '--pairs': Math.ceil(n / 2), '--share': Math.min(1, n / most) } as CSSProperties}>
      <p className="seats__n">
        {n} <span>chairs</span>
      </p>
      <span className="seats__table" aria-hidden="true" />
    </div>
  );
}
