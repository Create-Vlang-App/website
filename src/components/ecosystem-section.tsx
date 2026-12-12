import { ArrowRight, ExternalLink } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface EcosystemEntry {
  name: string;
  slug: string;
  description: string;
  status: 'production' | 'beta' | 'planned';
  href: string;
  colors: {
    accent1: string;
    accent2: string;
    border: string;
    badgeClass: string;
  };
}

const ECOSYSTEM: EcosystemEntry[] = [
  {
    name: 'Create Vlang App',
    slug: 'create-vlang-app',
    description:
      'Composition-first scaffolding for V — Vulpi desktop apps, veb web servers, CLIs, libraries, and scientific starters.',
    status: 'production',
    href: 'https://create-awesome-vlang-app.vercel.app',
    colors: {
      accent1: '#3B6DB3',
      accent2: '#0EA5E9',
      border: 'rgba(59,109,179,0.28)',
      badgeClass: 'bg-sky-500/15 text-sky-800 dark:text-sky-200 border border-sky-500/25',
    },
  },
  {
    name: 'Create Python App',
    slug: 'create-python-app',
    description: 'Composition-first scaffolding for Python — FastAPI, Django, Celery, CLIs, and uv workspaces.',
    status: 'beta',
    href: 'https://create-awesome-python-app.vercel.app',
    colors: {
      accent1: '#2563EB',
      accent2: '#16A34A',
      border: 'rgba(37,99,235,0.28)',
      badgeClass: 'bg-blue-500/15 text-blue-800 dark:text-blue-200 border border-blue-500/25',
    },
  },
  {
    name: 'Create Node App',
    slug: 'create-node-app',
    description:
      'The original. Templates and extensions for the Node.js & TypeScript ecosystem — React, NestJS, Next.js, and more.',
    status: 'production',
    href: 'https://github.com/Create-Node-App',
    colors: {
      accent1: '#D97706',
      accent2: '#0D9488',
      border: 'rgba(217,119,6,0.28)',
      badgeClass: 'bg-amber-500/15 text-amber-900 dark:text-amber-200 border border-amber-500/25',
    },
  },
];

function StackGlyph({ accent1, accent2 }: { accent1: string; accent2: string }) {
  const id = `stack-${accent1.replace('#', '')}`;
  return (
    <svg width="42" height="42" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={accent1} />
          <stop offset="100%" stopColor={accent2} />
        </linearGradient>
      </defs>
      <rect
        x="4"
        y="4"
        width="34"
        height="34"
        rx="9"
        fill={`url(#${id})`}
        fillOpacity="0.14"
        stroke={accent1}
        strokeOpacity="0.35"
      />
      <path
        d="M13 13 L21 29 L29 13"
        stroke={`url(#${id})`}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="29" cy="27" r="3" fill={accent2} />
    </svg>
  );
}

function statusLabel(status: EcosystemEntry['status']) {
  if (status === 'production') return 'Production';
  if (status === 'beta') return 'Beta';
  return 'Planned';
}

export function EcosystemSection() {
  return (
    <section className="w-full py-12 md:py-20 border-t border-border/60">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center text-center space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/60 px-4 py-1.5 text-xs font-medium text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            Ecosystem &amp; V domain packs
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            One philosophy. <span className="text-gradient-primary">Any language.</span>
          </h2>
          <p className="max-w-2xl text-muted-foreground md:text-lg">
            Start with V today — explore{' '}
            <a
              href="https://github.com/vulpi-apps/vulpi"
              className="text-primary font-medium hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              vulpi
            </a>
            ,{' '}
            <a
              href="https://github.com/vlang-science/vsl"
              className="text-primary font-medium hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              vsl
            </a>
            ,{' '}
            <a
              href="https://github.com/vlang-science/vtl"
              className="text-primary font-medium hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              vtl
            </a>
            , and{' '}
            <a
              href="https://github.com/ulises-jeremias/rxv"
              className="text-primary font-medium hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              rxv
            </a>{' '}
            starters out of the box.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {ECOSYSTEM.map((entry) => (
            <Card
              key={entry.slug}
              className="relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-card/90"
              style={{ borderColor: entry.colors.border }}
            >
              <div
                className="absolute top-0 left-0 right-0 h-0.5"
                style={{
                  background: `linear-gradient(90deg, ${entry.colors.accent1}, ${entry.colors.accent2})`,
                }}
              />

              <CardHeader className="pb-3 pt-5">
                <div className="flex items-start justify-between gap-3">
                  <StackGlyph accent1={entry.colors.accent1} accent2={entry.colors.accent2} />
                  <span className={`text-xs font-semibold rounded-full px-2.5 py-1 mt-0.5 ${entry.colors.badgeClass}`}>
                    {statusLabel(entry.status)}
                  </span>
                </div>
                <CardTitle className="text-base font-display mt-2">{entry.name}</CardTitle>
                <CardDescription className="text-sm leading-relaxed">{entry.description}</CardDescription>
              </CardHeader>

              <CardContent className="pt-0">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 px-3 text-xs gap-1.5 -ml-2 text-muted-foreground hover:text-foreground"
                  asChild
                >
                  <Link href={entry.href} target="_blank" rel="noreferrer">
                    {entry.status === 'planned' ? (
                      <>
                        Follow on GitHub
                        <ExternalLink className="h-3 w-3" />
                      </>
                    ) : (
                      <>
                        Explore
                        <ArrowRight className="h-3 w-3" />
                      </>
                    )}
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
