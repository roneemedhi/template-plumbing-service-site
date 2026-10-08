const images = [
  {
    src: 'https://images.pexels.com/photos/10099095/pexels-photo-10099095.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop',
    alt: 'Contemporary bathroom sink with sleek faucet',
    label: 'Fixture install',
    tag: 'Bathroom',
  },
  {
    src: 'https://images.pexels.com/photos/7166645/pexels-photo-7166645.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
    alt: 'Contemporary kitchen with sleek cabinets',
    label: 'Kitchen repipe',
    tag: 'Kitchen',
  },
  {
    src: 'https://images.pexels.com/photos/6419128/pexels-photo-6419128.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
    alt: 'Plumber installing steel pipes',
    label: 'Pipe replacement',
    tag: 'Repiping',
  },
  {
    src: 'https://images.pexels.com/photos/15062117/pexels-photo-15062117.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
    alt: 'Double sink vanity with black faucets',
    label: 'Vanity upgrade',
    tag: 'Bathroom',
  },
  {
    src: 'https://images.pexels.com/photos/27354192/pexels-photo-27354192.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
    alt: 'Worker welding steel pipes',
    label: 'Hot water line install',
    tag: 'Water heater',
  },
  {
    src: 'https://images.pexels.com/photos/3761559/pexels-photo-3761559.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop',
    alt: 'Chrome faucet on white sink',
    label: 'Faucet replacement',
    tag: 'Kitchen',
  },
];

export function Gallery() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-8xl px-6 lg:px-10">
        <div className="mb-14 flex flex-col items-start justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-wider text-electric-500">
              Recent work
            </span>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink-900 sm:text-5xl text-balance">
              A look at the job site.
            </h2>
          </div>
          <p className="w-3/5 text-sm text-ink-500">
            Real jobs, real homes. No staged shots. We document everything so you
            know what you're getting.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 [&>div]:border-0 lg:[&>div:nth-child(3)]:col-start-3 lg:[&>div:nth-child(3)]:row-start-1 lg:[&>div:nth-child(3)]:row-span-2 lg:[&>div:nth-child(3)>img]:h-full lg:[&>div:nth-child(3)>img]:min-h-[400px] lg:[&>div:nth-child(4)]:col-start-4 lg:[&>div:nth-child(4)]:row-start-1 lg:[&>div:nth-child(5)]:col-start-2 lg:[&>div:nth-child(5)]:row-start-2 lg:[&>div:nth-child(6)]:col-start-4 lg:[&>div:nth-child(6)]:row-start-2 lg:[&>div:nth-child(6)]:row-span-1 lg:[&>div:nth-child(6)>img]:!h-56 lg:[&>div:nth-child(6)>img]:!min-h-0">
          {images.map((img, i) => (
            <div
              key={i}
              className={`group relative overflow-hidden rounded-3xl border border-ink-900/10 bg-ink-900 ${
                i === 0 ? 'row-span-2' : ''
              } ${i === 5 ? 'row-span-2' : ''}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                  i === 0 || i === 5 ? 'h-full min-h-[400px]' : 'h-48 lg:h-56'
                }`}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/70 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 p-5">
                <span className="inline-block rounded-full bg-electric-500 px-3 py-1 text-xs font-semibold text-white">
                  {img.tag}
                </span>
                <p className="mt-2 font-display text-base font-semibold text-cream-50">
                  {img.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
