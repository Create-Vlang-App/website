'use client';

import { Gauge, Github, Menu, Package, Search } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { BrandLogo } from '@/components/brand-logo';
import { CommunityLogo } from '@/components/community-logo';
import { usePerformanceMode } from '@/components/performance-provider';
import { ThemeToggle } from '@/components/theme-toggle';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { DISCORD_INVITE_URL } from '@/lib/community';
import { cn } from '@/lib/utils';

interface NavItem {
  href: string;
  label: string;
}

const navItems: NavItem[] = [
  { href: '/templates', label: 'Templates' },
  { href: '/extensions', label: 'Extensions' },
  { href: '/docs', label: 'Docs' },
];

export function SiteHeader({ onOpenCommand }: { onOpenCommand?: () => void }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { performanceMode, togglePerformanceMode } = usePerformanceMode();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-colors backdrop-blur supports-[backdrop-filter]:bg-background/75',
        scrolled
          ? 'bg-background/90 shadow-sm border-b border-border/80'
          : 'bg-background/60 border-b border-transparent',
      )}
    >
      <div className="container flex h-16 items-center gap-2 sm:gap-4">
        <Link href="/" className="flex min-w-0 items-center gap-2.5 group">
          <BrandLogo size={36} priority />
          <span className="sr-only sm:hidden">create-vlang-app</span>
          <div className="hidden min-w-0 flex-col sm:flex">
            <span className="font-display text-sm font-semibold leading-tight tracking-tight truncate">
              create-vlang-app
            </span>
            <span aria-hidden="true" className="text-[11px] text-muted-foreground leading-tight hidden md:block">
              one command · any V stack
            </span>
          </div>
        </Link>
        <nav className="ml-auto hidden md:flex items-center gap-1" aria-label="Primary navigation">
          {navItems.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'relative px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground',
                  active && 'text-foreground font-semibold',
                )}
              >
                <span>{item.label}</span>
                {active && (
                  <span className="absolute left-1/2 -bottom-px h-1 w-4 -translate-x-1/2 rounded-full bg-primary" />
                )}
              </Link>
            );
          })}
        </nav>
        <Button
          size="sm"
          className="hidden lg:inline-flex bg-gradient-to-r from-[#2E5E9E] to-[#0284C7] text-white border-0 hover:opacity-95 transition-opacity glow text-xs font-medium"
          asChild
        >
          <Link href="/templates">Get started</Link>
        </Button>
        <div className="ml-auto flex items-center gap-0.5 sm:gap-1 md:gap-1.5 lg:ml-0">
          <Button
            variant={performanceMode ? 'secondary' : 'ghost'}
            size="icon"
            aria-label="Toggle performance mode"
            onClick={togglePerformanceMode}
            className={cn('hidden sm:inline-flex', performanceMode && 'text-primary')}
          >
            <Gauge className="h-5 w-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="hidden md:inline-flex"
            aria-label="Open command palette (Ctrl+K)"
            onClick={onOpenCommand}
          >
            <Search className="h-5 w-5" />
          </Button>
          <ThemeToggle />
          <Button variant="ghost" size="icon" className="hidden sm:inline-flex" asChild>
            <Link
              href="https://github.com/Create-Vlang-App/create-vlang-app"
              target="_blank"
              rel="noreferrer"
              aria-label="create-vlang-app CLI repository"
            >
              <Package className="h-5 w-5" />
            </Link>
          </Button>
          <Button variant="ghost" size="icon" className="hidden sm:inline-flex" asChild>
            <Link href={DISCORD_INVITE_URL} target="_blank" rel="noreferrer" aria-label="Discord Community">
              <CommunityLogo size={20} priority className="rounded" />
            </Link>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <Link
              href="https://github.com/Create-Vlang-App"
              target="_blank"
              rel="noreferrer"
              aria-label="Create Vlang App on GitHub"
            >
              <Github className="h-5 w-5" />
            </Link>
          </Button>
          <Button variant="outline" size="icon" className="md:hidden" aria-label="Search" onClick={onOpenCommand}>
            <Search className="h-4 w-4" />
          </Button>
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden" aria-label="Open menu">
                <Menu className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[min(100%,20rem)]">
              <SheetHeader>
                <SheetTitle>Navigate</SheetTitle>
              </SheetHeader>
              <nav className="mt-6 flex flex-col gap-1" aria-label="Mobile navigation">
                {navItems.map((item) => {
                  const active = pathname === item.href || pathname.startsWith(item.href + '/');
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        'rounded-md px-3 py-3 text-base font-medium transition-colors hover:bg-muted',
                        active ? 'bg-muted text-foreground' : 'text-muted-foreground',
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <Link
                  href="/templates/vulpi"
                  className="rounded-md px-3 py-3 text-base font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  Vulpi Desktop
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
