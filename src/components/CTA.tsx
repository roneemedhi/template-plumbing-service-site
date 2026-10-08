import { FormEvent, useState } from 'react';
import { ArrowRight, Check, CheckCircle2 } from 'lucide-react';

const services = [
  'Leaking or burst pipe',
  'Drain cleaning',
  'Water heater',
  'Bathroom or kitchen plumbing',
  'Fixture installation',
  'Something else',
];

const today = new Date().toISOString().split('T')[0];

const features = [
  'Free quote before any work starts',
  'Same-day appointments most days',
  'Real plumber answers the phone',
  '12-month workmanship guarantee',
];

export function CTA() {
  const [submitted, setSubmitted] = useState(false);
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="book" className="py-20 lg:py-28">
      <div className="mx-auto max-w-8xl px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-4xl bg-electric-500 px-6 py-10 sm:px-10 lg:px-14 lg:py-14">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />

          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
            <div className="lg:pt-8">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-electric-100">
                Request a visit
              </p>
              <h2 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl text-balance">
                Got a drip? Let&apos;s fix it today.
              </h2>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-electric-50">
                Tell us what&apos;s going on and we&apos;ll get back to you with the next available appointment.
              </p>
              <ul className="mt-8 flex flex-col gap-4">
                {features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-white">
                    <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-white/20">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    <span className="text-base font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-cream-50 p-6 shadow-[0_24px_60px_-28px_rgba(22,22,22,0.5)] sm:p-8">
              {submitted ? (
                <div className="flex min-h-[430px] flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-mint-100 text-mint-700">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-6 font-display text-3xl font-bold text-ink-900">Request received.</h3>
                  <p className="mt-3 max-w-sm leading-relaxed text-ink-500">
                    Thanks for reaching out. A member of our team will contact you soon to confirm your visit.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-8 inline-flex items-center gap-2 rounded-full border border-ink-900/15 px-6 py-3 text-sm font-semibold text-ink-900 transition-colors hover:border-ink-900 hover:bg-ink-900 hover:text-cream-50"
                  >
                    Send another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-ink-900">Book a service</h3>
                    <p className="mt-1 text-sm text-ink-500">We&apos;ll confirm the details by phone.</p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block text-sm font-semibold text-ink-900">
                      Your name
                      <input name="name" required minLength={2} maxLength={120} className="mt-2 w-full rounded-xl border border-ink-900/15 bg-white px-4 py-3 font-normal outline-none transition-colors placeholder:text-ink-400 focus:border-electric-500" placeholder="Jane Smith" />
                    </label>
                    <label className="block text-sm font-semibold text-ink-900">
                      Phone number
                      <input name="phone" required minLength={7} maxLength={30} type="tel" className="mt-2 w-full rounded-xl border border-ink-900/15 bg-white px-4 py-3 font-normal outline-none transition-colors placeholder:text-ink-400 focus:border-electric-500" placeholder="(555) 123-4567" />
                    </label>
                  </div>

                  <label className="block text-sm font-semibold text-ink-900">
                    Email address
                    <input name="email" required maxLength={254} type="email" className="mt-2 w-full rounded-xl border border-ink-900/15 bg-white px-4 py-3 font-normal outline-none transition-colors placeholder:text-ink-400 focus:border-electric-500" placeholder="jane@example.com" />
                  </label>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block text-sm font-semibold text-ink-900">
                      What do you need?
                      <select name="service" required className="mt-2 w-full rounded-xl border border-ink-900/15 bg-white px-4 py-3 font-normal text-ink-900 outline-none transition-colors focus:border-electric-500">
                        <option value="">Choose a service</option>
                        {services.map((service) => <option key={service}>{service}</option>)}
                      </select>
                    </label>
                    <label className="block text-sm font-semibold text-ink-900">
                      Preferred date
                      <input name="preferred_date" required min={today} type="date" className="mt-2 w-full rounded-xl border border-ink-900/15 bg-white px-4 py-3 font-normal text-ink-900 outline-none transition-colors focus:border-electric-500" />
                    </label>
                  </div>

                  <label className="block text-sm font-semibold text-ink-900">
                    A few details <span className="font-normal text-ink-400">(optional)</span>
                    <textarea name="message" maxLength={2000} rows={3} className="mt-2 w-full resize-none rounded-xl border border-ink-900/15 bg-white px-4 py-3 font-normal outline-none transition-colors placeholder:text-ink-400 focus:border-electric-500" placeholder="Tell us what&apos;s happening..." />
                  </label>

                  <button type="submit" className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink-900 px-7 py-3.5 text-base font-semibold text-cream-50 transition-colors hover:bg-electric-500">
                    Request an appointment
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
