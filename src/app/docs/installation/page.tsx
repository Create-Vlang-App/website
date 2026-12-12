import { ArrowLeft, ArrowRight, CheckCircle, Container, Package, Terminal } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

import { CopyButton } from '@/components/copy-button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { DISCORD_INVITE_URL } from '@/lib/community';

export const metadata: Metadata = {
  title: 'Installation | Create Vlang App Documentation',
  description:
    'Install create-vlang-app with a curl|sh oneliner, GitHub Releases, Homebrew, AUR, Docker, or VPM when registered.',
  alternates: { canonical: '/docs/installation' },
  openGraph: {
    title: 'Installation | Create Vlang App Documentation',
    description:
      'Install create-vlang-app with a curl|sh oneliner, GitHub Releases, Homebrew, AUR, Docker, or VPM when registered.',
    url: '/docs/installation',
    type: 'article',
  },
};

const methods = [
  {
    id: 'script',
    label: 'Install script',
    icon: <Terminal className="h-4 w-4" />,
    recommended: true,
  },
  {
    id: 'release',
    label: 'GitHub Release',
    icon: <Terminal className="h-4 w-4" />,
    recommended: false,
  },
  {
    id: 'homebrew',
    label: 'Homebrew',
    icon: <Terminal className="h-4 w-4" />,
    recommended: false,
  },
  {
    id: 'aur',
    label: 'AUR (Arch)',
    icon: <Terminal className="h-4 w-4" />,
    recommended: false,
  },
  {
    id: 'docker',
    label: 'Docker',
    icon: <Container className="h-4 w-4" />,
    recommended: false,
  },
  {
    id: 'vpm',
    label: 'VPM / v install',
    icon: <Package className="h-4 w-4" />,
    recommended: false,
  },
];

export default function InstallationPage() {
  return (
    <div className="container py-10">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Installation</h1>
          <p className="text-lg text-muted-foreground">
            Get <code>create-vlang-app</code> (and the <code>create-awesome-vlang-app</code> alias) running in seconds.
          </p>
        </div>

        <Alert>
          <Terminal className="h-4 w-4" />
          <AlertTitle>Instalación rápida en español</AlertTitle>
          <AlertDescription>
            Instala Create Vlang App con el{' '}
            <Link href="https://create-awesome-vlang-app.vercel.app/install.sh" className="font-medium underline">
              script install.sh
            </Link>{' '}
            y únete a nuestra{' '}
            <Link href={DISCORD_INVITE_URL} target="_blank" rel="noreferrer" className="font-medium underline">
              comunidad de Discord
            </Link>{' '}
            si necesitas ayuda.
          </AlertDescription>
        </Alert>

        <Alert className="border-primary/30 bg-primary/5">
          <CheckCircle className="h-4 w-4 text-primary" />
          <AlertTitle>Release binary via install script</AlertTitle>
          <AlertDescription>
            The recommended path today is the curl|sh installer (downloads a verified GitHub Release binary into{' '}
            <code>~/.local/bin</code>). VPM (<code>v install create-vlang-app</code>) remains available when the module
            is registered.
          </AlertDescription>
        </Alert>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight">Install methods</h2>

          <Tabs defaultValue="script">
            <TabsList className="flex h-auto flex-wrap gap-1">
              {methods.map((m) => (
                <TabsTrigger key={m.id} value={m.id} className="flex items-center gap-1.5">
                  {m.icon}
                  {m.label}
                  {m.recommended && (
                    <Badge variant="secondary" className="ml-1 text-[10px] px-1 py-0">
                      recommended
                    </Badge>
                  )}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value="script" className="mt-4 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Terminal className="h-5 w-5 text-primary" />
                    Install script
                  </CardTitle>
                  <CardDescription>
                    Detects OS/arch, verifies <code>SHA256SUMS</code>, installs into <code>~/.local/bin</code>, and
                    creates a <code>create-awesome-vlang-app</code> symlink.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div>
                    <p className="text-sm font-medium mb-2">curl:</p>
                    <pre className="rounded-md bg-muted px-4 py-3 font-mono text-xs sm:text-sm overflow-x-auto mb-2">
                      <code>curl -fsSL https://create-awesome-vlang-app.vercel.app/install.sh | sh</code>
                    </pre>
                    <CopyButton
                      command="curl -fsSL https://create-awesome-vlang-app.vercel.app/install.sh | sh"
                      size="sm"
                      variant="outline"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-2">wget:</p>
                    <pre className="rounded-md bg-muted px-4 py-3 font-mono text-xs sm:text-sm overflow-x-auto mb-2">
                      <code>wget -qO- https://create-awesome-vlang-app.vercel.app/install.sh | sh</code>
                    </pre>
                    <CopyButton
                      command="wget -qO- https://create-awesome-vlang-app.vercel.app/install.sh | sh"
                      size="sm"
                      variant="outline"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-2">Pin a version:</p>
                    <pre className="rounded-md bg-muted px-4 py-3 font-mono text-xs sm:text-sm overflow-x-auto mb-2">
                      <code>
                        CVA_VERSION=0.2.4 curl -fsSL https://create-awesome-vlang-app.vercel.app/install.sh | sh
                      </code>
                    </pre>
                    <CopyButton
                      command="CVA_VERSION=0.2.4 curl -fsSL https://create-awesome-vlang-app.vercel.app/install.sh | sh"
                      size="sm"
                      variant="outline"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-2">Scaffold:</p>
                    <pre className="rounded-md bg-muted px-4 py-3 font-mono text-xs sm:text-sm overflow-x-auto mb-2">
                      <code>create-vlang-app my-app --template vulpi --addons vulpi-react</code>
                    </pre>
                    <CopyButton
                      command="create-vlang-app my-app --template vulpi --addons vulpi-react"
                      size="sm"
                      variant="outline"
                    />
                  </div>
                  <Alert>
                    <AlertDescription>
                      Fallback raw URL:{' '}
                      <code>
                        curl -fsSL
                        https://raw.githubusercontent.com/Create-Vlang-App/create-vlang-app/main/scripts/install.sh | sh
                      </code>
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="vpm" className="mt-4 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="h-5 w-5 text-primary" />
                    VPM / v install
                  </CardTitle>
                  <CardDescription>
                    When the module is registered on VPM. Requires the{' '}
                    <a
                      href="https://vlang.io"
                      className="text-primary hover:underline"
                      target="_blank"
                      rel="noreferrer"
                    >
                      V compiler
                    </a>
                    .
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div>
                    <p className="text-sm font-medium mb-2">Install the CLI module:</p>
                    <CopyButton
                      command="v install create-vlang-app"
                      className="w-full justify-start font-mono text-sm bg-muted hover:bg-muted/80 text-foreground rounded-md px-4 py-3"
                      variant="outline"
                    />
                  </div>

                  <div>
                    <p className="text-sm font-medium mb-2">Scaffold a project:</p>
                    <CopyButton
                      command="create-vlang-app my-app --template web-server"
                      className="w-full justify-start font-mono text-sm bg-muted hover:bg-muted/80 text-foreground rounded-md px-4 py-3"
                      variant="outline"
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="release" className="mt-4 space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Terminal className="h-5 w-5 text-primary" />
                    GitHub Releases (manual)
                  </CardTitle>
                  <CardDescription>
                    Prefer the install script above. Use this to pin a specific asset by hand.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <CopyButton
                    command={`curl -fsSL -o create-vlang-app \\
  "https://github.com/Create-Vlang-App/create-vlang-app/releases/download/create-vlang-app%400.2.4/create-vlang-app-linux-x86_64"
chmod +x create-vlang-app
mv create-vlang-app ~/.local/bin/`}
                    className="w-full justify-start font-mono text-sm bg-muted hover:bg-muted/80 text-foreground rounded-md px-4 py-3 whitespace-pre-wrap h-auto"
                    variant="outline"
                  />
                  <p className="text-sm text-muted-foreground">
                    All assets:{' '}
                    <a
                      href="https://github.com/Create-Vlang-App/create-vlang-app/releases"
                      className="text-primary hover:underline"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Create-Vlang-App/create-vlang-app releases
                    </a>
                    .
                  </p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="homebrew" className="mt-4 space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Terminal className="h-5 w-5 text-primary" />
                    Homebrew
                  </CardTitle>
                  <CardDescription>
                    Official tap:{' '}
                    <a
                      href="https://github.com/Create-Vlang-App/homebrew-tap"
                      className="text-primary hover:underline"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Create-Vlang-App/tap
                    </a>
                    .
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <pre className="rounded-md bg-muted px-4 py-3 font-mono text-xs sm:text-sm overflow-x-auto">
                    <code>brew tap Create-Vlang-App/tap &amp;&amp; brew install create-vlang-app</code>
                  </pre>
                  <CopyButton
                    command="brew tap Create-Vlang-App/tap && brew install create-vlang-app"
                    size="sm"
                    variant="outline"
                  />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="aur" className="mt-4 space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Terminal className="h-5 w-5 text-primary" />
                    AUR (Arch Linux)
                  </CardTitle>
                  <CardDescription>
                    Maintained in{' '}
                    <a
                      href="https://github.com/Create-Vlang-App/aur-package"
                      className="text-primary hover:underline"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Create-Vlang-App/aur-package
                    </a>{' '}
                    (prebuilt binary or source build).
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <pre className="rounded-md bg-muted px-4 py-3 font-mono text-xs sm:text-sm overflow-x-auto">
                    <code>paru -S create-awesome-vlang-app-bin</code>
                  </pre>
                  <CopyButton command="paru -S create-awesome-vlang-app-bin" size="sm" variant="outline" />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="docker" className="mt-4 space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Container className="h-5 w-5 text-primary" />
                    Docker
                  </CardTitle>
                  <CardDescription>Run without a local install. Useful in CI/CD pipelines.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm font-medium mb-2">Scaffold into the current directory:</p>
                    <div className="rounded-md bg-muted p-4">
                      <pre className="text-sm font-mono overflow-x-auto">{`docker run --rm -it \\
  -v "\${PWD}:/app" -w /app \\
  ulisesjeremias/create-vlang-app:latest \\
  my-app --template web-server --no-interactive`}</pre>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight">Verify the installation</h2>
          {[
            'create-vlang-app --version',
            'create-awesome-vlang-app --version',
            'create-vlang-app --list-templates',
          ].map((cmd) => (
            <div key={cmd} className="flex flex-col sm:flex-row sm:items-center gap-2 rounded-md bg-muted p-3">
              <code className="font-mono text-sm flex-1">{cmd}</code>
              <CopyButton command={cmd} size="sm" variant="outline" />
            </div>
          ))}
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight">Templates catalog (cva-templates)</h2>
          <p>
            Starters and extensions live in{' '}
            <a
              href="https://github.com/Create-Vlang-App/cva-templates"
              className="text-primary hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              Create-Vlang-App/cva-templates
            </a>
            . The CLI clones or refreshes this catalog into <code>~/.cache/cva</code> unless <code>--no-cache</code> or{' '}
            <code>CVA_NO_CATALOG_CACHE</code> is set.
          </p>
        </section>

        <div className="flex flex-col gap-2 min-[400px]:flex-row pt-4">
          <a
            href="https://github.com/Create-Vlang-App/create-vlang-app/releases"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            View release notes →
          </a>
        </div>
        <div className="flex flex-col gap-2 min-[400px]:flex-row mt-2">
          <Link
            href="/docs"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Docs
          </Link>
          <Link
            href="/docs/advanced/usage"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors ml-auto"
          >
            CLI flags & cache
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
