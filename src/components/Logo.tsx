import { Droplet } from 'lucide-react';

export function Logo({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className="flex h-9 w-9 items-center justify-center text-electric-500">
        <Droplet className="h-5 w-5 fill-electric-500" strokeWidth={0} />
      </div>
      <span className="font-display text-xl font-bold tracking-tight text-ink-900">
        Flow State Plumbing<span className="text-electric-500">.</span>
      </span>
    </div>
  );
}
