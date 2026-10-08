import { ShieldCheck, Tag, Users, Sparkles } from 'lucide-react';

const reasons = [
  {
    icon: Tag,
    title: 'Upfront pricing',
    desc: 'You get the full price before we lift a tool. No hourly clock running, no surprise line items.',
  },
  {
    icon: Users,
    title: 'Real humans',
    desc: 'A licensed plumber answers the phone. Not a dispatcher, not a bot, not a queue.',
  },
  {
    icon: ShieldCheck,
    title: 'Guaranteed work',
    desc: '12-month guarantee on every repair and install. If it fails, we come back free.',
  },
  {
    icon: Sparkles,
    title: 'Clean job sites',
    desc: 'Shoe covers, drop cloths, and we tidy up before we leave. Your home stays your home.',
  },
];

export function WhyUs() {
  return (
    <section className="bg-cream-100 py-20 lg:py-28">
      <div className="mx-auto max-w-8xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <span className="text-sm font-semibold uppercase tracking-wider text-coral-500">
              Why Flow State Plumbing
            </span>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink-900 sm:text-5xl text-balance">
              The boring stuff done right.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-500">
              We do punctual, honest, tidy plumbing.
            </p>

            <div className="mt-8 overflow-hidden rounded-4xl border border-ink-900/10">
              <img
                src="https://images.pexels.com/photos/8486928/pexels-photo-8486928.jpeg?auto=compress&cs=tinysrgb&w=700&h=600&fit=crop"
                alt="Plumber holding a wrench, ready for work"
                className="h-64 w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 [&_svg]:text-white">
              {reasons.map((r) => (
                <div
                  key={r.title}
                  className="flex flex-col gap-4 rounded-4xl border border-ink-900/10 bg-cream-50 p-8"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-ink-900 text-electric-500">
                    <r.icon className="h-6 w-6" strokeWidth={2} />
                  </div>
                  <h3 className="font-display text-xl font-bold text-ink-900">
                    {r.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-500">{r.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
