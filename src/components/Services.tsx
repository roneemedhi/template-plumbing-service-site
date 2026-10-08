import { Wrench, Droplets, Flame, ShowerHead, Snowflake, Settings } from 'lucide-react';

const services = [
  {
    icon: Droplets,
    title: 'Leak detection & repair',
    desc: 'Find it, fix it, clean up. No wall demolition without your say-so.',
    accent: 'electric',
  },
  {
    icon: Flame,
    title: 'Water heaters',
    desc: 'Tankless, conventional, hybrid. We install, service, and replace.',
    accent: 'coral',
  },
  {
    icon: ShowerHead,
    title: 'Bathroom & kitchen',
    desc: 'Faucets, sinks, toilets, showers. Full fixture installs and upgrades.',
    accent: 'mint',
  },
  {
    icon: Snowflake,
    title: 'Emergency calls',
    desc: 'Burst pipe at 2am? We pick up. Real plumber, not a call center.',
    accent: 'electric',
  },
  {
    icon: Wrench,
    title: 'Repiping',
    desc: 'Old galvanized lines? We modernize whole homes in a day or two.',
    accent: 'coral',
  },
  {
    icon: Settings,
    title: 'Maintenance plans',
    desc: 'Annual checkups that catch problems before they become disasters.',
    accent: 'mint',
  },
];

const accentMap: Record<string, { bg: string; text: string }> = {
  electric: { bg: 'bg-electric-50', text: 'text-electric-500' },
  coral: { bg: 'bg-coral-100', text: 'text-coral-500' },
  mint: { bg: 'bg-mint-100', text: 'text-mint-500' },
};

export function Services() {
  return (
    <section id="services" className="py-20 lg:py-28">
      <div className="mx-auto max-w-8xl px-6 lg:px-10">
        <div className="mb-14 max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-wider text-electric-500">
            What we do
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink-900 sm:text-5xl text-balance">
            Everything water touches. We handle it.
          </h2>
          <p className="mt-4 text-lg text-ink-500">
            From a dripping tap to a full home repipe. One team, one phone call,
            one clean job site.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-4xl border border-ink-900/10 bg-ink-900/10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const a = accentMap[s.accent];
            return (
              <div
                key={s.title}
                className="group flex flex-col gap-4 bg-cream-50 p-8 transition-colors hover:bg-cream-100"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${a.bg} ${a.text}`}
                >
                  <s.icon className="h-6 w-6" strokeWidth={2} />
                </div>
                <h3 className="font-display text-xl font-bold text-ink-900">
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-500">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
