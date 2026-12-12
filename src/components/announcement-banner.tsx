'use client';

import { cva, type VariantProps } from 'class-variance-authority';
import { Sparkles } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

const bannerVariants = cva(
  'relative w-full flex items-center justify-center px-4 md:px-6 py-3 text-sm md:text-base font-medium',
  {
    variants: {
      variant: {
        gradient: 'bg-gradient-to-r from-[#1E3A6D] via-[#2B5496] to-[#0369A1] text-white',
        subtle: 'bg-[hsl(var(--background))] border-b border-border/60 text-foreground/90',
        accent: 'bg-[hsl(var(--primary)/0.14)] text-foreground',
      },
      size: {
        sm: 'py-2 text-xs md:text-sm',
        md: 'py-3',
        lg: 'py-4 md:text-lg',
      },
    },
    defaultVariants: { variant: 'gradient', size: 'md' },
  },
);

export interface AnnouncementBannerProps extends VariantProps<typeof bannerVariants> {
  icon?: ReactNode;
  label?: string;
  message: ReactNode;
  ctaHref?: string;
  ctaLabel?: string;
  ctaExternal?: boolean;
  className?: string;
  dismissible?: boolean;
}

export function AnnouncementBanner({
  icon = <Sparkles className="h-4 w-4 shrink-0 text-amber-300" />,
  label = 'NEW',
  message,
  ctaHref,
  ctaLabel = 'Learn more',
  ctaExternal = false,
  className,
  variant = 'gradient',
  size,
}: AnnouncementBannerProps) {
  const isLightSurface = variant === 'subtle' || variant === 'accent';
  const ctaClassName = cn(
    'inline-flex shrink-0 items-center gap-1 underline underline-offset-4 transition-colors group font-semibold',
    isLightSurface
      ? 'decoration-primary/50 hover:decoration-primary text-primary'
      : 'decoration-sky-200/70 hover:decoration-white text-white',
  );
  const ctaArrow = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 group-hover:translate-x-1 transition-transform"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );

  return (
    <div className={cn(bannerVariants({ variant, size }), className)}>
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden>
        {variant === 'gradient' && (
          <div className="absolute inset-0 bg-grid-white opacity-30 [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
        )}
      </div>
      <div className="relative z-10 flex max-w-6xl flex-wrap items-center justify-center gap-x-2.5 gap-y-2 text-center sm:text-left">
        {icon}
        {label && (
          <span
            className={cn(
              'shrink-0 rounded-full px-2 py-0.5 text-xs font-bold tracking-wide',
              isLightSurface
                ? 'bg-primary/15 text-primary'
                : 'bg-amber-400/20 text-amber-200 border border-amber-300/30',
            )}
          >
            {label}
          </span>
        )}
        <span className="min-w-0 text-balance">{message}</span>
        {ctaHref &&
          (ctaExternal ? (
            <a href={ctaHref} target="_blank" rel="noreferrer" className={ctaClassName}>
              {ctaLabel}
              {ctaArrow}
            </a>
          ) : (
            <Link href={ctaHref} className={ctaClassName}>
              {ctaLabel}
              {ctaArrow}
            </Link>
          ))}
      </div>
    </div>
  );
}
