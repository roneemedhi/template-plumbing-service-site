import { Droplet, Instagram, Facebook, Youtube } from 'lucide-react';
import { Logo } from './Logo';

const footerLinks = {
  Contact: ['(800) 555-1234', 'hello@flowstateplumbing.co', 'Mon-Sat 7am-7pm'],
};

export function Footer() {
  return (
    <footer className="border-t border-ink-900/10 bg-cream-100">
      <div className="mx-auto max-w-8xl px-6 py-16 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-500">
              Modern plumbing for homes that deserve better. Honest work, fair
              prices, zero drama.
            </p>
            <div className="mt-6 flex gap-3">
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-ink-900/10 bg-cream-50 text-ink-600 transition-colors hover:bg-ink-900 hover:text-electric-500"
                  aria-label="Social link"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            {Object.entries(footerLinks).map(([heading, items]) => (
              <div key={heading}>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-400">
                  {heading}
                </h4>
                <ul className="mt-4 flex flex-col gap-3">
                  {items.map((item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="text-sm text-ink-600 transition-colors hover:text-electric-500"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-ink-900/10 pt-8 sm:flex-row">
          <p className="text-xs text-ink-400">
            © {new Date().getFullYear()} Flow State Plumbing. Lic. #PL-48291. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-xs text-ink-400">
            <Droplet className="h-3.5 w-3.5 fill-electric-500 text-electric-500" strokeWidth={0} />
            Made with clean pipes and clean code.
          </div>
        </div>
      </div>
    </footer>
  );
}
