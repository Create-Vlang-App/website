import { AppWindow, Cpu, HardDrive, Layers, Lock, Shield, Sparkles, Terminal, Workflow, Zap } from 'lucide-react';
import Link from 'next/link';
import { AnimatedGradient } from '@/components/animated-gradient';
import { Button } from '@/components/ui/button';

const features = [
  { icon: AppWindow, label: 'Native OS webviews (WebKitGTK / WKWebView / WebView2)' },
  { icon: Lock, label: 'Deny-by-default vulpi.config.json' },
  { icon: Zap, label: 'Typed IPC & HMR via VULPI_DEV_URL' },
  { icon: Layers, label: 'vulpi-vite-ts · vulpi-react · vulpi-vue · vulpi-svelte' },
  { icon: HardDrive, label: 'vulpi-storage-fs capability plugins' },
  { icon: Shield, label: 'Headless runtime.MockBackend tests' },
  { icon: Cpu, label: 'Pinned to Vulpi v0.14.0' },
  { icon: Workflow, label: 'v fmt / v vet / v test ready' },
  { icon: Terminal, label: 'vulpi inspect & vulpi bundle' },
  { icon: Sparkles, label: 'Dynamic v.mod app naming' },
];

export function SaasAiBanner() {
  return (
    <section className="w-full py-12 md:py-20 lg:py-28 relative overflow-hidden bg-gradient-to-br from-[#0B1324] via-[#132242] to-[#0D334D]">
      <div className="absolute inset-0 z-0 opacity-35">
        <AnimatedGradient />
      </div>
      <div className="node-graph-bg absolute inset-0 z-0 opacity-20" />
      <div className="absolute inset-0 bg-grid-white opacity-20 [mask-image:radial-gradient(white,transparent_80%)] z-0" />

      <div className="container px-4 md:px-6 relative z-10">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/15 px-4 py-1.5 text-sm font-semibold text-amber-200 backdrop-blur-sm">
              <span>⚡</span>
              <span>Flagship Desktop · Vulpi v0.14.0</span>
            </div>

            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-white leading-tight">
                Desktop apps in V,{' '}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-300 via-blue-200 to-amber-300">
                  scaffolded in seconds.
                </span>
              </h2>
              <p className="text-lg text-slate-200 max-w-lg">
                Start with the <code className="text-sky-300 font-mono">vulpi</code> template and layer{' '}
                <code className="text-amber-300 font-mono">vulpi-vite-ts</code>,{' '}
                <code className="text-amber-300 font-mono">vulpi-react</code>,{' '}
                <code className="text-amber-300 font-mono">vulpi-vue</code>,{' '}
                <code className="text-amber-300 font-mono">vulpi-svelte</code>, and{' '}
                <code className="text-amber-300 font-mono">vulpi-storage-fs</code>.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {features.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-slate-100 backdrop-blur-sm"
                >
                  <Icon className="h-3.5 w-3.5 text-sky-300 shrink-0" />
                  <span>{label}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button
                size="lg"
                className="bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white shadow-lg shadow-sky-950/50 transition-all duration-300"
                asChild
              >
                <Link href="/templates/vulpi">Explore Vulpi Starter →</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-sky-300/35 bg-slate-900/60 text-slate-100 hover:bg-slate-800/80 hover:text-white backdrop-blur-sm transition-all duration-300"
                asChild
              >
                <Link href="/extensions?type=vulpi">Browse Vulpi Addons →</Link>
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <div className="w-full rounded-xl border border-sky-400/25 bg-slate-950/85 shadow-2xl shadow-slate-950/60 backdrop-blur-sm overflow-hidden">
              <div className="flex items-center gap-2 border-b border-white/10 bg-slate-900/80 px-4 py-3">
                <div className="h-3 w-3 rounded-full bg-rose-500/80" />
                <div className="h-3 w-3 rounded-full bg-amber-400/85" />
                <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
                <span className="ml-3 text-xs text-slate-300 font-mono">vulpi-desktop</span>
                <span className="ml-auto text-[11px] font-mono text-amber-300">CLI v0.2.4</span>
              </div>
              <div className="p-4 sm:p-6 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto">
                <p className="text-sky-300">$ create-vlang-app my-desktop \</p>
                <p className="text-slate-200 pl-4">--template vulpi \</p>
                <p className="text-slate-200 pl-4">--addons vulpi-react vulpi-storage-fs</p>
                <p className="mt-4 text-emerald-300">✔ Pinned https://github.com/vulpi-apps/vulpi@v0.14.0</p>
                <p className="text-emerald-300">✔ React 19 + Vite + @vulpi-apps/api preset merged</p>
                <p className="text-emerald-300">✔ Capability-scoped storage + fs plugin wired</p>
                <p className="text-slate-400 mt-3">$ cd my-desktop && v install && v test .</p>
                <p className="mt-2 animate-pulse text-amber-300">▊</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
