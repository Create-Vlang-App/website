'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { useState } from 'react';
import { BrandLogo } from '@/components/brand-logo';
import { CommandMenu } from '@/components/command-menu';
import { PerformanceProvider } from '@/components/performance-provider';
import { SiteHeader } from '@/components/site-header';
import { ThemeProvider } from '@/components/theme-provider';

type CatalogStats = {
  templates: number;
  extensions: number;
  categories: number;
};

type NavTarget = {
  name: string;
  slug: string;
};

export function LayoutShell({
  children,
  stats = { templates: 8, extensions: 19, categories: 10 },
  templates = [],
  extensions = [],
}: {
  children: ReactNode;
  stats?: CatalogStats;
  templates?: NavTarget[];
  extensions?: NavTarget[];
}) {
  const [open, setOpen] = useState(false);
  return (
    <PerformanceProvider>
      <ThemeProvider defaultTheme="dark">
        <div className="flex min-h-screen flex-col">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
          >
            Skip to main content
          </a>
          <SiteHeader onOpenCommand={() => setOpen(true)} />
          <CommandMenu open={open} onOpenChange={setOpen} templates={templates} extensions={extensions} />
          <main id="main-content" className="flex-1" tabIndex={-1}>
            {children}
          </main>
          <footer className="w-full border-t mt-16">
            <div className="border-b border-border/50">
              <div className="container flex flex-wrap items-center justify-center gap-x-8 gap-y-2 py-4 text-xs text-muted-foreground">
                <span>
                  <strong className="text-foreground font-display font-semibold">{stats.templates}</strong> templates
                </span>
                <span className="text-border">·</span>
                <span>
                  <strong className="text-foreground font-display font-semibold">{stats.extensions}</strong> extensions
                </span>
                <span className="text-border">·</span>
                <span>
                  <strong className="text-foreground font-display font-semibold">{stats.categories}</strong> categories
                </span>
                <span className="text-border">·</span>
                <span>CLI v0.2.4</span>
                <span className="text-border">·</span>
                <span>MIT licensed</span>
              </div>
            </div>
            <div className="container py-10">
              <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5">
                    <BrandLogo size={32} />
                    <span className="font-display text-sm font-semibold">create-vlang-app</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed max-w-[230px]">
                    One command. Any V stack. Compose templates and extensions into Vulpi desktop, web, CLI, and
                    scientific V apps.
                  </p>
                  <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} Create Vlang App.</p>
                </div>
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Resources</p>
                  <nav className="flex flex-col gap-2" aria-label="Footer resources">
                    {[
                      { href: '/templates', label: 'Templates' },
                      { href: '/extensions', label: 'Extensions' },
                      { href: '/templates/vulpi', label: 'Vulpi Desktop Starter' },
                      { href: '/docs', label: 'Documentation' },
                      { href: '/docs/installation', label: 'Installation' },
                      { href: '/docs/contributing', label: 'Contributing Guide' },
                    ].map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </nav>
                </div>
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Community</p>
                  <nav className="flex flex-col gap-2" aria-label="Footer community">
                    {[
                      { href: 'https://discord.gg/bR5VyATgka', label: 'Discord Community', external: true },
                      { href: 'https://github.com/Create-Vlang-App', label: 'GitHub Organization', external: true },
                      {
                        href: 'https://github.com/Create-Vlang-App/create-vlang-app/releases',
                        label: 'CLI Releases (v0.2.4)',
                        external: true,
                      },
                      {
                        href: 'https://github.com/Create-Vlang-App/cva-templates',
                        label: 'cva-templates Bank',
                        external: true,
                      },
                      {
                        href: 'https://github.com/Create-Vlang-App/cva-templates/issues/new?template=bug-report.yml',
                        label: 'Report an issue',
                        external: true,
                      },
                    ].map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        target={item.external ? '_blank' : undefined}
                        rel={item.external ? 'noreferrer' : undefined}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </nav>
                </div>
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Ecosystem</p>
                  <nav className="flex flex-col gap-2" aria-label="Footer ecosystem">
                    <Link
                      href="https://github.com/vulpi-apps/vulpi"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-sm transition-colors hover:text-foreground"
                    >
                      <span className="h-2 w-2 rounded-full bg-amber-500 shrink-0" />
                      <span className="text-muted-foreground hover:text-foreground transition-colors">
                        Vulpi Desktop
                        <span className="ml-1.5 text-[11px] font-medium text-amber-700 dark:text-amber-400">
                          v0.14.0
                        </span>
                      </span>
                    </Link>
                    <Link
                      href="https://github.com/vlang-science"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-sm transition-colors hover:text-foreground"
                    >
                      <span className="h-2 w-2 rounded-full bg-sky-500 shrink-0" />
                      <span className="text-muted-foreground hover:text-foreground transition-colors">
                        vlang-science
                        <span className="ml-1.5 text-[11px] font-medium text-muted-foreground">vsl · vtl</span>
                      </span>
                    </Link>
                    <Link
                      href="https://github.com/Create-Node-App"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-sm transition-colors hover:text-foreground"
                    >
                      <span className="h-2 w-2 rounded-full bg-primary shrink-0" />
                      <span className="text-muted-foreground hover:text-foreground transition-colors">
                        Create Node App
                        <span className="ml-1.5 text-[11px] font-medium text-muted-foreground">sibling</span>
                      </span>
                    </Link>
                    <Link
                      href="https://create-awesome-python-app.vercel.app"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-sm transition-colors hover:text-foreground"
                    >
                      <span className="h-2 w-2 rounded-full bg-blue-500 shrink-0" />
                      <span className="text-muted-foreground hover:text-foreground transition-colors">
                        Create Python App
                        <span className="ml-1.5 text-[11px] font-medium text-muted-foreground">sibling</span>
                      </span>
                    </Link>
                  </nav>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </ThemeProvider>
    </PerformanceProvider>
  );
}
