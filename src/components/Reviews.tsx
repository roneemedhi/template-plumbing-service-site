import { Quote, Star } from 'lucide-react';

const reviews = [
  {
    name: 'Sarah M.',
    area: 'Riverside',
    text: 'Booked online at 9pm, plumber arrived at 8am. Fixed a leaking shower without destroying my tile. Left the bathroom cleaner than he found it.',
    rating: 5,
  },
  {
    name: 'James K.',
    area: 'Hillcrest',
    text: 'I called three places before Flow State Plumbing. They were the only ones who picked up on the first ring and gave me an actual price on the phone.',
    rating: 5,
  },
  {
    name: 'Priya & Dev',
    area: 'Old Town',
    text: 'Full kitchen repipe in a day. They covered my floors, labeled every valve, and explained what they were doing at every step. Genuinely lovely people.',
    rating: 5,
  },
  {
    name: 'Marcus T.',
    area: 'Eastside',
    text: 'Water heater died on a Sunday. They had a new one installed by Monday afternoon. The price they quoted on the phone was the price I paid.',
    rating: 5,
  },
  {
    name: 'Elena R.',
    area: 'Brookfield',
    text: 'I expected a upsell. Got honest advice instead. They told me my old toilet just needed a flapper, not a replacement. That earned a customer for life.',
    rating: 5,
  },
  {
    name: 'Tom & Linda',
    area: 'Fairview',
    text: "Best plumbing experience we've had in 20 years of homeownership. The tech was on time, wore shoe covers, and showed me photos of the problem under the sink.",
    rating: 5,
  },
];

export function Reviews() {
  return (
    <section id="reviews" className="py-20 lg:py-28">
      <div className="mx-auto max-w-8xl px-6 lg:px-10">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-wider text-mint-500">
              Reviews
            </span>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink-900 sm:text-5xl text-balance">
              People talk. We listen.
            </h2>
          </div>
          <div className="flex items-center gap-3 px-5 py-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-coral-500 text-coral-500" />
              ))}
            </div>
            <span className="font-display text-2xl font-bold text-ink-900">4.9</span>
            <span className="text-sm text-ink-500">from 1,247 reviews</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <div
              key={r.name}
              className="flex flex-col gap-5 rounded-4xl border border-ink-900/10 bg-cream-50 p-8"
            >
              <Quote className="h-8 w-8 text-electric-500" fill="currentColor" strokeWidth={0} />
              <p className="flex-1 text-sm leading-relaxed text-ink-700">
                "{r.text}"
              </p>
              <div className="flex items-center justify-between border-t border-ink-900/10 pt-5">
                <div>
                  <p className="font-display text-sm font-bold text-ink-900">{r.name}</p>
                  <p className="text-xs text-ink-400">{r.area}</p>
                </div>
                <div className="flex">
                  {[...Array(r.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-coral-500 text-coral-500" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
