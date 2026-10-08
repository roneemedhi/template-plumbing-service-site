import { MapPin, Mail, Clock, Phone } from 'lucide-react';

const points = [
  { icon: MapPin, label: 'Service area', value: 'Metro & surrounding 40 miles' },
  { icon: Clock, label: 'Hours', value: 'Mon-Sat 7am to 7pm, emergencies 24/7' },
  { icon: Phone, label: 'Phone', value: '(800) 555-1234' },
  { icon: Mail, label: 'Email', value: 'hello@flowstateplumbing.co' },
];

export function About() {
  return (
    <section id="about" className="bg-ink-900 py-20 text-cream-50 lg:py-28">
      <div className="mx-auto max-w-8xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <span className="text-sm font-semibold uppercase tracking-wider text-electric-400">
              About us
            </span>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-cream-50 sm:text-5xl text-balance">
              We started Flow State Plumbing because plumbing deserved better.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-cream-300">
              Fifteen years ago our founder was a journeyman tired of no-shows,
              surprise invoices, and techs who treated your home like a job site.
              So he built the company he wanted to hire.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-cream-300">
              Today we're a team of 22 licensed plumbers who show up on time, quote
              before we start, and clean up like it's our own house. Because it
              basically is.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full border border-cream-300/20 px-4 py-2 text-sm text-cream-200">
                Lic. #PL-48291
              </span>
              <span className="rounded-full border border-cream-300/20 px-4 py-2 text-sm text-cream-200">
                Fully insured
              </span>
              <span className="rounded-full border border-cream-300/20 px-4 py-2 text-sm text-cream-200">
                Background-checked techs
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="h-full grid grid-cols-1 gap-px overflow-hidden rounded-4xl border border-cream-300/15 bg-cream-300/10 sm:grid-cols-2">
              {points.map((p) => (
                <div
                  key={p.label}
                  className="flex flex-col gap-3 bg-ink-900 p-8"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-electric-500/15 text-electric-400">
                    <p.icon className="h-5 w-5" strokeWidth={2} />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-cream-300/60">
                    {p.label}
                  </p>
                  <p className="font-display text-lg font-semibold text-cream-50">
                    {p.value}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
