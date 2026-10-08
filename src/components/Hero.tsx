import { ArrowRight, Star, ShieldCheck, Clock } from 'lucide-react';

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 lg:pt-36">
      <div className="mx-auto max-w-8xl px-6 lg:px-10">
        {/* Top eyebrow */}
        <div className="mb-8 flex flex-wrap items-center gap-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-ink-900/15 bg-cream-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-ink-700">
            <span className="h-2 w-2 rounded-full bg-mint-400" />
            Same-day appointments available
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-ink-900/15 bg-cream-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-ink-700">
            <Star className="h-3.5 w-3.5 fill-coral-500 text-coral-500" />
            4.9 from 1,200+ reviews
          </span>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Headline */}
          <div className="pb-12 lg:col-span-7">
            <h1 className="font-display text-5xl font-bold leading-[0.95] tracking-tight text-ink-900 sm:text-6xl lg:text-7xl xl:text-8xl text-balance">
              We keep things
              <br />
              <span className="text-electric-500">flowing.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-500">
              Modern plumbing for homes that deserve better.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#book"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-ink-900 px-7 py-3.5 text-base font-semibold text-cream-50 transition-colors hover:bg-electric-500"
              >
                Book a visit
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-ink-900/20 px-7 py-3.5 text-base font-semibold text-ink-900 transition-colors hover:border-ink-900 hover:bg-ink-900 hover:text-cream-50"
              >
                See our services
              </a>
            </div>

          </div>

          <div className="lg:col-span-5 lg:pt-2">
            <div className="overflow-hidden rounded-[2rem] bg-ink-100 shadow-[0_24px_70px_-30px_rgba(22,22,22,0.45)]">
              <img
                src="https://images.pexels.com/photos/39135421/pexels-photo-39135421.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="Modern minimalist bathroom sink with a sleek faucet"
                className="h-full min-h-[320px] w-full object-cover grayscale-[18%] transition-transform duration-700 hover:scale-[1.03] lg:min-h-[460px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
