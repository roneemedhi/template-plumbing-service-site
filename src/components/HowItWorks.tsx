import { Phone, Calendar, Wrench, CheckCircle2 } from 'lucide-react';

const steps = [
  {
    icon: Phone,
    title: 'Call or book online',
    desc: "Tell us what's wrong. We give you a clear window.",
  },
  {
    icon: Calendar,
    title: 'Pick a time slot',
    desc: 'Morning, afternoon, or emergency. You choose. We show up in that window.',
  },
  {
    icon: Wrench,
    title: 'We fix it properly',
    desc: 'Upfront price before we start. No work begins until you say go.',
  },
  {
    icon: CheckCircle2,
    title: 'We clean up and guarantee',
    desc: 'Job site left spotless. 12-month guarantee on everything we touch.',
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="bg-cream-100 py-20 lg:py-28">
      <div className="mx-auto max-w-8xl px-6 lg:px-10">
        <div className="mb-14 max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-wider text-coral-500">
            How it works
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink-900 sm:text-5xl text-balance">
            Four steps. No runaround.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 [&_svg]:text-white">
          {steps.map((step, i) => (
            <div
              key={step.title}
              className="relative flex flex-col gap-4 rounded-4xl border border-ink-900/10 bg-cream-50 p-8"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-ink-900 text-electric-500">
                  <step.icon className="h-6 w-6" strokeWidth={2} />
                </div>
                <span className="font-display text-5xl font-bold text-ink-900/10">
                  0{i + 1}
                </span>
              </div>
              <h3 className="font-display text-lg font-bold text-ink-900">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-ink-500">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
