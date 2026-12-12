import { ArrowRight, Github, HeartHandshake, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export function ContributorsSection() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-28 bg-muted/40 relative overflow-hidden">
      <div className="container px-4 md:px-6 relative z-10">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm font-medium">Open source</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-gradient-primary">Build with us</h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
              Users scaffold with one command. Contributors improve the CLI, templates, and docs in the open.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                size="lg"
                className="bg-gradient-to-r from-[#2E5E9E] to-[#0284C7] hover:opacity-95 text-white"
                asChild
              >
                <Link
                  href="https://github.com/Create-Vlang-App/create-vlang-app/blob/main/CONTRIBUTING.md"
                  target="_blank"
                  rel="noreferrer"
                >
                  Contributing guide
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="https://github.com/Create-Vlang-App" target="_blank" rel="noreferrer">
                  <Github className="mr-2 h-4 w-4" />
                  GitHub org
                </Link>
              </Button>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Card className="border-border bg-card/90 gradient-border-subtle">
              <CardHeader>
                <ShieldCheck className="h-6 w-6 text-sky-600 dark:text-sky-400 mb-2" />
                <CardTitle className="text-lg">Trusted tooling</CardTitle>
                <CardDescription>CI-friendly scaffolding, MIT license, and curated V starters.</CardDescription>
              </CardHeader>
            </Card>
            <Card className="border-border bg-card/90 gradient-border-subtle">
              <CardHeader>
                <HeartHandshake className="h-6 w-6 text-primary mb-2" />
                <CardTitle className="text-lg">Welcoming PRs</CardTitle>
                <CardDescription>Docs, templates, extensions, and DX fixes are all welcome.</CardDescription>
              </CardHeader>
              <CardContent>
                <Link
                  href="https://github.com/Create-Vlang-App/create-vlang-app"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium text-primary hover:underline"
                >
                  CLI: create-vlang-app v0.2.4
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
