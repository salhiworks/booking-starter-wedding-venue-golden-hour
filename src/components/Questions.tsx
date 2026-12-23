import type { SiteValues } from '../lib/content';

/** The question every couple asks gets the size it has in their heads; the others follow. */
export function Questions({ values }: { values: SiteValues }) {
  const [first, ...others] = values['questions.items'];
  if (!first) return null;
  return (
    <section id="questions" className="asked" data-hour="dusk" aria-labelledby="asked-title">
      <h2 id="asked-title">{first.q}</h2>
      <p className="asked__first">{first.a}</p>
      <div className="asked__others">
        {others.map((item) => (
          <div key={item.q}>
            <h3>{item.q}</h3>
            <p>{item.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
