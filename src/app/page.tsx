import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { AnimatedGradient } from '@/components/animated-gradient';
import { AnimatedTerminal } from '@/components/animated-terminal';
import { AnnouncementBanner } from '@/components/announcement-banner';
import { BrandLogo } from '@/components/brand-logo';
import { ContributorsSection } from '@/components/contributors-section';
import { CopyButton } from '@/components/copy-button';
import { DiscordCommunitySection } from '@/components/discord-community-section';
import { EcosystemSection } from '@/components/ecosystem-section';
import { FeaturedTemplate } from '@/components/featured-template';
import { HeroSection } from '@/components/hero-section';
import { RecipesSection } from '@/components/recipes-section';
import { SaasAiBanner } from '@/components/saas-ai-banner';
import { StatsBar } from '@/components/stats-bar';
import { TemplateCategories } from '@/components/template-categories';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { catalogStatsFrom, getTemplatesData } from '@/lib/data';

const PRIMARY_COMMAND = 'create-vlang-app my-app';
const FEATURED_SLUGS = ['vulpi', 'web-server', 'cli-app', 'vsl-starter'];

export default async function Home() {
  const catalog = await getTemplatesData();
  const { templates, categories } = catalog;
  const stats = catalogStatsFrom(catalog);

  const prioritized = FEATURED_SLUGS.map((slug) => templates.find((t) => t.slug === slug)).filter(
    (t): t is NonNullable<typeof t> => Boolean(t),
  );
  const remaining = templates.filter((t) => !FEATURED_SLUGS.includes(t.slug));
  const featuredTemplates = [...prioritized, ...remaining].slice(0, 4);

  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex-1">
        <AnnouncementBanner
          icon={<BrandLogo size={22} className="rounded" />}
          label="v0.2.4 + Vulpi v0.14.0"
          message={
            <>
              CLI v0.2.4 is out alongside the Vulpi desktop starter and React, Vue, Svelte, Vite TS &amp; storage/fs
              presets.
            </>
          }
          ctaHref="/templates/vulpi"
          ctaLabel="Explore Vulpi"
        />
        <HeroSection
          eyebrow={
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3.5 py-1 text-xs font-semibold text-foreground shadow-sm">
              <BrandLogo size={20} />
              <span>CLI v0.2.4 · V 0.5.3+ · Vulpi v0.14.0</span>
            </div>
          }
          title={
            <>
              From zero to V stack
              <br />
              in one command.
            </>
          }
          description="Compose curated templates and modular addons into Vulpi desktop apps, veb web servers, CLIs, libraries, and scientific V projects."
          actions={
            <>
              <CopyButton
                command={PRIMARY_COMMAND}
                size="lg"
                className="bg-gradient-to-r from-[#2E5E9E] to-[#0284C7] hover:opacity-95 glow transition-all duration-300 text-white"
              />
              <Button size="lg" variant="outline" asChild>
                <Link href="/templates">Explore templates</Link>
              </Button>
            </>
          }
          sideVisual={<AnimatedTerminal />}
        />

        <StatsBar templates={stats.templates} extensions={stats.extensions} categories={stats.categories} />

        <SaasAiBanner />

        <section className="w-full py-12 md:py-24 lg:py-28 bg-muted/40 relative overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-40">
            <AnimatedGradient />
          </div>
          <div className="container px-4 md:px-6 relative z-10">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm font-medium">Featured templates</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-gradient-primary">
                  Start with a solid foundation
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                  Curated starters for Vulpi desktop apps, web servers, CLIs, and scientific V stacks.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 py-12 md:grid-cols-2">
              {featuredTemplates.length > 0 ? (
                featuredTemplates.map((template, index) => (
                  <div key={template.slug} className={`fade-in-up-delay-${(index % 3) + 1}`}>
                    <FeaturedTemplate
                      name={template.name}
                      slug={template.slug}
                      description={template.description}
                      type={template.type}
                      category={template.category}
                      labels={template.labels}
                    />
                  </div>
                ))
              ) : (
                <div className="col-span-2 text-center py-12">
                  <p className="text-muted-foreground">No templates found. Please check back later.</p>
                </div>
              )}
            </div>
            <div className="flex justify-center">
              <Button variant="outline" size="lg" asChild>
                <Link href="/templates">
                  View all {stats.templates} templates
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <RecipesSection />

        <section className="w-full py-12 md:py-24 lg:py-28 relative overflow-hidden">
          <div className="container px-4 md:px-6 relative z-10">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm font-medium">Categories</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-gradient-primary">
                  Find your stack
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                  Browse by domain when you already know the shape of your V project.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 py-12 md:grid-cols-2 lg:grid-cols-3">
              <TemplateCategories categories={categories} />
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-28 bg-muted/40 relative overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-40">
            <AnimatedGradient />
          </div>
          <div className="container px-4 md:px-6 relative z-10">
            <div className="grid gap-6 lg:grid-cols-[1fr_420px] lg:gap-12 xl:grid-cols-[1fr_560px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm font-medium">How it works</div>
                  <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-gradient-primary">
                    Compose, then generate
                  </h2>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
                    Select a template, layer compatible addons, and generate a clean V project with a single command —
                    interactive or headless for CI.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button variant="outline" asChild>
                    <Link href="/docs">
                      Read the docs
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <Card className="w-full backdrop-blur-sm bg-card/90 border-border gradient-border-subtle">
                  <CardHeader>
                    <CardTitle>Create your project</CardTitle>
                    <CardDescription>Use CLI v0.2.4 to generate your V app</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="bg-muted rounded-md p-4 font-mono text-sm overflow-x-auto">
                      <p className="text-primary font-semibold">$ create-vlang-app my-app \</p>
                      <p className="pl-4">--template web-server \</p>
                      <p className="pl-4">--addons v-docker github-setup</p>
                    </div>
                    <CopyButton
                      command="create-vlang-app my-app --template web-server --addons v-docker github-setup --no-interactive"
                      variant="outline"
                      className="w-full"
                    />
                  </CardContent>
                  <CardFooter>
                    <p className="text-sm text-muted-foreground">
                      Generates a veb server with Docker packaging, setup-v CI, and V-native fmt/vet hooks.
                    </p>
                  </CardFooter>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <ContributorsSection />

        <DiscordCommunitySection />

        <EcosystemSection />

        <section className="w-full py-12 md:py-24 lg:py-28 relative overflow-hidden">
          <div className="container px-4 md:px-6 relative z-10">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-gradient-primary">
                  Ready when you are
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                  One command to scaffold. Browse templates when you want inspiration.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <CopyButton
                  command={PRIMARY_COMMAND}
                  size="lg"
                  className="bg-gradient-to-r from-[#2E5E9E] to-[#0284C7] hover:opacity-95 glow transition-all duration-300 text-white"
                />
                <Button size="lg" variant="outline" asChild>
                  <Link href="/templates">Explore templates</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
