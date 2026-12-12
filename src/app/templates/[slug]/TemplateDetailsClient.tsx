'use client';
import { AppWindow, ArrowLeft, ArrowRight, Check, Code, Github, Package, Puzzle, Server } from 'lucide-react';
import Link from 'next/link';
import React from 'react';
import { AnimatedGradient } from '@/components/animated-gradient';
import { CopyButton } from '@/components/copy-button';
import { ExtensionCard } from '@/components/extension-card';
import { ParticlesBackground } from '@/components/particles-background';
import { TemplateExtensionCombo } from '@/components/template-extension-combo';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { Extension, Template } from '@/lib/schemas';

function getTemplateIcon(type: string) {
  switch (type) {
    case 'vulpi':
      return <AppWindow className="h-6 w-6 text-primary" />;
    case 'web-server':
      return <Server className="h-6 w-6 text-primary" />;
    case 'cli-app':
      return <Code className="h-6 w-6 text-primary" />;
    case 'library-starter':
    case 'systems-app':
    case 'rxv-starter':
      return <Package className="h-6 w-6 text-primary" />;
    case 'vsl-starter':
    case 'vtl-starter':
      return <Code className="h-6 w-6 text-primary" />;
    default:
      return <Package className="h-6 w-6 text-primary" />;
  }
}

export interface TemplateDetailsClientProps {
  template: Template;
  compatibleExtensions: Extension[];
}

export function TemplateDetailsClient({ template, compatibleExtensions }: TemplateDetailsClientProps) {
  const isVulpi = template.slug === 'vulpi';
  const benefits = isVulpi
    ? [
        'Pinned to Vulpi v0.14.0 in v.mod with dynamic app naming',
        'Native OS webviews: Linux WebKitGTK 4.1, macOS WKWebView, Windows WebView2',
        'Deny-by-default vulpi.config.json capability manifest and typed IPC',
        'Headless runtime.MockBackend tests plus v fmt and v vet support',
        'Composable presets: vulpi-vite-ts, vulpi-react, vulpi-vue, vulpi-svelte, vulpi-storage-fs',
      ]
    : [
        'Pre-configured V project with v.mod',
        'v fmt, v vet, and v test out of the box',
        'Top-level feature modules and docs/',
        'AGENTS.md for AI assistant guardrails',
        'Extension-ready overlays for Docker, CI, and databases',
      ];

  return (
    <>
      <section className="w-full py-12 md:py-24 lg:py-28 bg-gradient-to-b from-background to-background/80 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-45">
          <AnimatedGradient />
        </div>
        <div className="container px-4 md:px-6 relative z-10">
          <div className="mb-8 fade-in-up">
            <Button variant="ghost" className="pl-0 hover:bg-background/20 transition-all duration-300" asChild>
              <Link href="/templates">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Templates
              </Link>
            </Button>
          </div>

          <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
            <div className="fade-in-up-delay-1">
              <div className="flex items-center gap-4 mb-6">
                <div className="h-16 w-16 rounded-lg bg-gradient-to-br from-primary/15 to-sky-500/20 flex items-center justify-center floating">
                  {getTemplateIcon(template.type)}
                </div>
                <div>
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-gradient-primary">
                    {template.name}
                  </h1>
                  <p className="text-muted-foreground">{template.category}</p>
                </div>
              </div>

              <p className="text-lg mb-6">{template.description}</p>

              <div className="flex flex-wrap gap-2 mb-8">
                {template.labels.map((label) => (
                  <Badge
                    key={label}
                    variant="secondary"
                    className="bg-secondary/70 transition-colors duration-200 hover:bg-primary/15"
                  >
                    {label}
                  </Badge>
                ))}
              </div>

              <Tabs defaultValue="overview" className="fade-in-up-delay-2">
                <TabsList className="mb-4 bg-muted/60">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="usage">Usage</TabsTrigger>
                  <TabsTrigger value="features">Features</TabsTrigger>
                </TabsList>
                <TabsContent value="overview" className="space-y-4">
                  <div className="prose prose-gray dark:prose-invert max-w-none">
                    <h3 className="text-gradient-primary">About this template</h3>
                    <p>
                      This template provides a solid foundation for building {template.type} applications in V. It ships
                      with structured modules, tests, and tooling so you can start shipping right away.
                    </p>
                    <h3 className="text-gradient-primary">Key Benefits</h3>
                    <ul>
                      {benefits.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                </TabsContent>
                <TabsContent value="usage" className="space-y-4">
                  <div className="prose prose-gray dark:prose-invert max-w-none">
                    <h3 className="text-gradient-primary">Getting Started</h3>
                    <p>To scaffold with this template, run:</p>
                    <div className="bg-muted rounded-md p-4 font-mono text-sm overflow-x-auto">
                      <p>create-vlang-app my-app --template {template.slug}</p>
                    </div>
                    <h3 className="text-gradient-primary">With Extensions</h3>
                    <p>Layer compatible extensions during generation:</p>
                    <div className="bg-muted rounded-md p-4 font-mono text-sm overflow-x-auto">
                      <p>
                        create-vlang-app my-app --template {template.slug} --addons{' '}
                        {compatibleExtensions.length >= 2
                          ? `${compatibleExtensions[0].slug} ${compatibleExtensions[1].slug}`
                          : compatibleExtensions.length === 1
                            ? compatibleExtensions[0].slug
                            : 'github-setup'}
                      </p>
                    </div>
                  </div>
                </TabsContent>
                <TabsContent value="features" className="space-y-4">
                  <div className="prose prose-gray dark:prose-invert max-w-none">
                    <h3 className="text-gradient-primary">Core Features</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 not-prose mt-4">
                      {[
                        {
                          title: 'v.mod + VPM',
                          desc: 'Dependencies declared in v.mod and installed with v install.',
                        },
                        {
                          title: 'Quality tooling',
                          desc: 'v fmt, v vet, and optional v-fmt-vet hooks for local quality gates.',
                        },
                        {
                          title: 'Testing setup',
                          desc: isVulpi
                            ? 'Headless runtime.MockBackend lifecycle & capability tests ready to run.'
                            : 'v test harness and module-level smoke tests ready to extend.',
                        },
                        {
                          title: 'Composable extensions',
                          desc: isVulpi
                            ? 'Add vulpi-vite-ts, vulpi-react, vulpi-vue, vulpi-svelte, or vulpi-storage-fs.'
                            : 'Docker, setup-v CI, databases, and Dev Containers via --addons.',
                        },
                      ].map((f) => (
                        <Card key={f.title} className="bg-card/85 border-border">
                          <CardHeader className="pb-2">
                            <CardTitle className="text-lg flex items-center">
                              <Check className="h-5 w-5 mr-2 text-emerald-600 dark:text-emerald-400" />
                              {f.title}
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <p className="text-sm text-muted-foreground">{f.desc}</p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
            <div className="space-y-6 fade-in-up-delay-3">
              <Card className="backdrop-blur-sm bg-card/90 border-border gradient-border-subtle">
                <CardHeader>
                  <CardTitle>Quick Start</CardTitle>
                  <CardDescription>Get up and running in seconds</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted rounded-md p-4 font-mono text-sm overflow-x-auto mb-4">
                    <p className="text-primary font-semibold">$ create-vlang-app my-app \</p>
                    <p className="pl-4">--template {template.slug}</p>
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col items-start gap-3">
                  <CopyButton
                    className="w-full bg-gradient-to-r from-[#2E5E9E] to-[#0284C7] hover:opacity-95 glow transition-all duration-300 text-white"
                    command={`create-vlang-app my-app --template ${template.slug}`}
                  />
                  <Button variant="outline" className="w-full" asChild>
                    <Link href={template.url} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      View on GitHub
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
              <Card className="backdrop-blur-sm bg-card/90 border-border gradient-border-subtle">
                <CardHeader>
                  <CardTitle>Template Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4">
                    <span className="text-muted-foreground shrink-0">Type</span>
                    <span className="font-medium min-w-0 break-words sm:text-right">{template.type}</span>
                  </div>
                  <Separator />
                  <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4">
                    <span className="text-muted-foreground shrink-0">Category</span>
                    <span className="font-medium min-w-0 break-words sm:text-right">{template.category}</span>
                  </div>
                  <Separator />
                  <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4">
                    <span className="text-muted-foreground shrink-0">Compatible Extensions</span>
                    <span className="font-medium sm:text-right">{compatibleExtensions.length}</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-28 bg-muted/40 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ParticlesBackground particleCount={30} speed={0.3} />
        </div>
        <div className="container px-4 md:px-6 relative z-10">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-gradient-primary">
                Compatible Extensions
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                Enhance your {template.name} starter with compatible addons
              </p>
            </div>
          </div>
          {compatibleExtensions.length > 0 ? (
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {compatibleExtensions.map((extension, index) => (
                <div key={extension.slug} className={`fade-in-up-delay-${(index % 3) + 1}`}>
                  <ExtensionCard extension={extension} templateSlug={template.slug} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-card/60 backdrop-blur-sm rounded-lg border border-border">
              <Puzzle className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground">No compatible extensions found for this template.</p>
              <Button variant="outline" className="mt-4" asChild>
                <Link href="/extensions">Browse All Extensions</Link>
              </Button>
            </div>
          )}
          {compatibleExtensions.length > 0 && (
            <div className="flex justify-center mt-8">
              <Button variant="outline" size="lg" asChild>
                <Link href="/extensions">
                  View All Extensions
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          )}
        </div>
      </section>

      {compatibleExtensions.length > 0 && (
        <section className="w-full py-12 md:py-24 lg:py-28 relative overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-40">
            <AnimatedGradient />
          </div>
          <div className="container px-4 md:px-6 relative z-10">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-gradient-primary">
                  Recommended Combinations
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                  Get started quickly with these popular template and extension combinations
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
              {compatibleExtensions.slice(0, 4).map((extension, index) => (
                <div key={extension.slug} className={`fade-in-up-delay-${(index % 2) + 1}`}>
                  <TemplateExtensionCombo template={template} extension={extension} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="w-full py-12 md:py-24 lg:py-28 relative overflow-hidden">
        <div className="container px-4 md:px-6 relative z-10">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-gradient-primary">Ready to Build?</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                Start creating your V app with this template
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <CopyButton
                command={`create-vlang-app my-app --template ${template.slug}`}
                size="lg"
                className="bg-gradient-to-r from-[#2E5E9E] to-[#0284C7] hover:opacity-95 glow text-white"
              />
              <Button size="lg" variant="outline" asChild>
                <Link href="/extensions">Browse Extensions</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
