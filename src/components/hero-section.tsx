import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface HeroSectionProps {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  sideVisual?: ReactNode;
  className?: string;
  containerClassName?: string;
  glow?: boolean;
  subtle?: boolean;
}

export function HeroSection({
  eyebrow,
  title,
  description,
  actions,
  sideVisual,
  className,
  containerClassName,
  glow = true,
  subtle = false,
}: HeroSectionProps) {
  return (
    <section
      className={cn(
        'relative overflow-hidden w-full py-14 md:py-24 lg:py-32',
        subtle
          ? 'bg-gradient-to-b from-background to-background/85'
          : 'bg-gradient-to-b from-background via-background/80 to-background/40',
        className,
      )}
    >
      <div className="absolute inset-0 -z-10 opacity-80">
        {!subtle && <div className="radial-layer pointer-events-none select-none w-full h-full" />}
      </div>
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid-white bg-[size:32px_32px] [mask-image:radial-gradient(white,transparent_75%)]" />
      </div>
      {glow && (
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-25 dark:opacity-35">
          <div className="absolute -top-36 left-1/3 h-96 w-96 rounded-full bg-[hsl(var(--primary)/0.35)] blur-[130px]" />
          <div className="absolute top-16 right-1/4 h-72 w-72 rounded-full bg-[hsl(var(--brand-teal)/0.28)] blur-[110px]" />
        </div>
      )}
      <div className={cn('container relative', containerClassName)}>
        <div className={cn('grid gap-10 items-center', sideVisual && 'md:grid-cols-2 md:gap-14')}>
          <div className="space-y-6 max-w-xl">
            <div className="space-y-4">
              {eyebrow}
              <h1 className="text-balance font-bold tracking-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.1] text-gradient-primary animate-gradient-text">
                {title}
              </h1>
              {description && (
                <p className="text-muted-foreground text-balance text-base sm:text-lg md:text-xl leading-relaxed fade-in-up-delay-1">
                  {description}
                </p>
              )}
            </div>
            {actions && <div className="flex flex-col sm:flex-row gap-3 fade-in-up-delay-2">{actions}</div>}
          </div>
          {sideVisual && (
            <div className="relative flex items-center justify-center fade-in-up-delay-3 min-h-[260px] md:min-h-[320px]">
              {sideVisual}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
