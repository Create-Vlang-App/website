'use client';
import { ArrowLeft, ArrowRight, Check, Github, Puzzle } from 'lucide-react';
import Link from 'next/link';
import React from 'react';
import { AnimatedGradient } from '@/components/animated-gradient';
import { CopyButton } from '@/components/copy-button';
import { ParticlesBackground } from '@/components/particles-background';
import { TemplateCard } from '@/components/template-card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { Extension, Template } from '@/lib/schemas';

export interface ExtensionDetailsClientProps {
  extension: Extension;
  compatibleTemplates: Template[];
}

export function ExtensionDetailsClient({ extension, compatibleTemplates }: ExtensionDetailsClientProps) {
  const sampleTemplate = compatibleTemplates[0]?.slug ?? 'web-server';

  return (
    <>
      <section className="w-full py-12 md:py-24 lg:py-28 bg-gradient-to-b from-background to-background/80 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-45">
          <AnimatedGradient />
        </div>
        <div className="container px-4 md:px-6 relative z-10">
          <div className="mb-8 fade-in-up">
            <Button variant="ghost" className="pl-0 hover:bg-background/20 transition-all duration-300" asChild>
              <Link href="/extensions">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Extensions
              </Link>
            </Button>
          </div>
          <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
            <div className="fade-in-up-delay-1">
              <div className="flex items-center gap-4 mb-6">
                <div className="h-16 w-16 rounded-lg bg-gradient-to-br from-sky-500/15 to-primary/15 flex items-center justify-center floating">
                  <Puzzle className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-gradient-primary">
                    {extension.name}
                  </h1>
                  <p className="text-muted-foreground">{extension.category}</p>
                </div>
              </div>
              <p className="text-lg mb-6">{extension.description}</p>
              <div className="flex flex-wrap gap-2 mb-8">
                {extension.labels.map((label) => (
                  <Badge
                    key={label}
                    variant="secondary"
                    className="bg-secondary/70 transition-colors duration-200 hover:bg-sky-500/15"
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
                    <h3 className="text-gradient-primary">About this extension</h3>
                    <p>
                      This extension enhances your V project with {extension.name} overlays and tooling. It integrates
                      cleanly with compatible starters without overwriting your core app structure.
                    </p>
                    <p>
                      Compatible with:{' '}
                      <code>{Array.isArray(extension.type) ? extension.type.join(', ') : extension.type}</code>.
                    </p>
                    <h3 className="text-gradient-primary">Key Benefits</h3>
                    <ul>
                      <li>Composable overlay merged cleanly onto compatible templates</li>
                      <li>Respects V-native v.mod and fmt/vet conventions</li>
                      <li>Tested against live cva-templates CI gates</li>
                    </ul>
                  </div>
                </TabsContent>
                <TabsContent value="usage" className="space-y-4">
                  <div className="prose prose-gray dark:prose-invert max-w-none">
                    <h3 className="text-gradient-primary">Getting Started</h3>
                    <p>Apply this extension with a compatible template:</p>
                    <div className="bg-muted rounded-md p-4 font-mono text-sm overflow-x-auto">
                      <p>
                        create-vlang-app my-app --template {sampleTemplate} --addons {extension.slug}
                      </p>
                    </div>
                    <h3 className="text-gradient-primary">With Specific Templates</h3>
                    {compatibleTemplates.slice(0, 2).map((template) => (
                      <div
                        key={template.slug}
                        className="bg-muted rounded-md p-4 font-mono text-sm overflow-x-auto mb-3"
                      >
                        <p>
                          create-vlang-app my-app --template {template.slug} --addons {extension.slug}
                        </p>
                      </div>
                    ))}
                  </div>
                </TabsContent>
                <TabsContent value="features" className="space-y-4">
                  <div className="prose prose-gray dark:prose-invert max-w-none">
                    <h3 className="text-gradient-primary">Core Features</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 not-prose mt-4">
                      {[
                        {
                          title: 'Easy Integration',
                          desc: 'Seamlessly merges with compatible templates with minimal setup.',
                        },
                        {
                          title: 'Composable Design',
                          desc: 'Pair multiple compatible addons in one CLI invocation.',
                        },
                        {
                          title: 'Well Documented',
                          desc: 'Includes README and authoring notes inside the generated repo.',
                        },
                        {
                          title: 'CI Verified',
                          desc: 'Validated against the cva-templates catalog contract.',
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
                  <CardDescription>Add this extension to your project</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted rounded-md p-4 font-mono text-sm overflow-x-auto mb-4">
                    <p className="text-primary font-semibold">$ create-vlang-app my-app \</p>
                    <p className="pl-4">--template {sampleTemplate} \</p>
                    <p className="pl-4">--addons {extension.slug}</p>
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col items-start gap-3">
                  <CopyButton
                    className="w-full bg-gradient-to-r from-[#2E5E9E] to-[#0284C7] hover:opacity-95 glow text-white"
                    command={`create-vlang-app my-app --template ${sampleTemplate} --addons ${extension.slug}`}
                  />
                  <Button variant="outline" className="w-full" asChild>
                    <Link href={extension.url} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      View on GitHub
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
              <Card className="backdrop-blur-sm bg-card/90 border-border gradient-border-subtle">
                <CardHeader>
                  <CardTitle>Extension Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4">
                    <span className="text-muted-foreground shrink-0">Compatible with</span>
                    <span className="font-medium min-w-0 break-words sm:text-right">
                      {Array.isArray(extension.type) ? extension.type.join(', ') : extension.type}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4">
                    <span className="text-muted-foreground shrink-0">Category</span>
                    <span className="font-medium min-w-0 break-words sm:text-right">{extension.category}</span>
                  </div>
                  <Separator />
                  <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4">
                    <span className="text-muted-foreground shrink-0">Compatible Templates</span>
                    <span className="font-medium sm:text-right">{compatibleTemplates.length}</span>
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
                Compatible Templates
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                Use {extension.name} with these starters to enhance your project
              </p>
            </div>
          </div>
          {compatibleTemplates.length > 0 ? (
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {compatibleTemplates.map((template, index) => (
                <div key={template.slug} className={`fade-in-up-delay-${(index % 3) + 1}`}>
                  <Link href={`/templates/${template.slug}/extensions/${extension.slug}`}>
                    <TemplateCard template={template} />
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-card/60 backdrop-blur-sm rounded-lg border border-border">
              <Puzzle className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground">No compatible templates found for this extension.</p>
              <Button variant="outline" className="mt-4" asChild>
                <Link href="/templates">Browse All Templates</Link>
              </Button>
            </div>
          )}
          {compatibleTemplates.length > 0 && (
            <div className="flex justify-center mt-8">
              <Button variant="outline" size="lg" asChild>
                <Link href="/templates">
                  View All Templates
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          )}
        </div>
      </section>
      <section className="w-full py-12 md:py-24 lg:py-28 relative overflow-hidden">
        <div className="container px-4 md:px-6 relative z-10">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-gradient-primary">
                Ready to Enhance Your Project?
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                Add {extension.name} to your template and start building
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <CopyButton
                command={`create-vlang-app my-app --template ${sampleTemplate} --addons ${extension.slug}`}
                size="lg"
                className="bg-gradient-to-r from-[#2E5E9E] to-[#0284C7] hover:opacity-95 glow text-white"
              />
              <Button size="lg" variant="outline" asChild>
                <Link href="/templates">Choose a Template</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
