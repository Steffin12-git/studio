import { atAGlance } from '@/lib/data';

// A short professional summary. Site copy uses resume style: no "I" or "my".
export default function AtAGlance() {
  return (
    <section aria-labelledby="glance-title" className="page pt-16 md:pt-20">
      <h2 id="glance-title" className="section-title">
        At a glance
      </h2>
      <div className="data-panel mt-8 rounded-3xl border border-primary/25 p-6 md:p-10">
        <div className="grid gap-x-14 gap-y-8 md:grid-cols-2">
          {atAGlance.about.map((item) => (
            <div key={item.title}>
              <h3 className="text-xl font-bold text-primary">{item.title}</h3>
              {item.text.map((paragraph) => (
                <p key={paragraph} className="mt-3 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          ))}
        </div>

        <dl className="mt-10 grid gap-x-10 gap-y-6 border-t border-foreground/15 pt-8 sm:grid-cols-2 lg:grid-cols-3">
          {atAGlance.facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-sm text-muted-foreground">{fact.label}</dt>
              <dd className="mt-1 font-semibold leading-snug">{fact.value}</dd>
            </div>
          ))}
        </dl>

        <h3 className="mt-10 border-t border-foreground/15 pt-8 text-xl font-bold text-primary">Value to your team</h3>
        <ul className="mt-4 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {atAGlance.offers.map((offer) => (
            <li key={offer.title}>
              <strong className="font-semibold">{offer.title}</strong>
              <p className="mt-1 leading-relaxed text-foreground/80">{offer.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
