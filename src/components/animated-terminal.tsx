'use client';

import { useEffect, useState } from 'react';

const STACKS = [
  {
    label: 'Vulpi desktop',
    lines: [
      {
        prefix: '$',
        text: ' create-vlang-app my-desktop --template vulpi --addons vulpi-react',
        color: 'text-foreground',
      },
      { prefix: '✔', text: ' Template   vulpi (Vulpi v0.14.0)', color: 'text-emerald-700 dark:text-emerald-400' },
      {
        prefix: '✔',
        text: ' Preset     vulpi-react (React 19 + Vite + TS)',
        color: 'text-emerald-700 dark:text-emerald-400',
      },
      { prefix: '✔', text: ' Capability deny-by-default IPC manifest ready', color: 'text-muted-foreground' },
      { prefix: '✔', text: ' Ready. cd my-desktop && v install && v run .', color: 'text-primary font-medium' },
    ],
  },
  {
    label: 'Web server',
    lines: [
      { prefix: '$', text: ' create-vlang-app my-api --template web-server', color: 'text-foreground' },
      { prefix: '✔', text: ' Template   web-server (veb)', color: 'text-emerald-700 dark:text-emerald-400' },
      { prefix: '✔', text: ' Extensions github-setup · v-docker', color: 'text-emerald-700 dark:text-emerald-400' },
      { prefix: '✔', text: ' Running v install...', color: 'text-muted-foreground' },
      { prefix: '✔', text: ' Ready. cd my-api && v run .', color: 'text-primary font-medium' },
    ],
  },
  {
    label: 'CLI tool',
    lines: [
      { prefix: '$', text: ' create-vlang-app my-cli --template cli-app', color: 'text-foreground' },
      { prefix: '✔', text: ' Template   cli-app', color: 'text-emerald-700 dark:text-emerald-400' },
      { prefix: '✔', text: ' Extensions github-setup · v-fmt-vet', color: 'text-emerald-700 dark:text-emerald-400' },
      { prefix: '✔', text: ' Running v install...', color: 'text-muted-foreground' },
      { prefix: '✔', text: ' Ready. cd my-cli && v run . --help', color: 'text-primary font-medium' },
    ],
  },
  {
    label: 'Scientific',
    lines: [
      { prefix: '$', text: ' create-vlang-app my-lab --template vsl-starter', color: 'text-foreground' },
      {
        prefix: '✔',
        text: ' Template   vsl-starter (vlang-science/vsl)',
        color: 'text-emerald-700 dark:text-emerald-400',
      },
      { prefix: '✔', text: ' Extensions vsl-plotting · github-setup', color: 'text-emerald-700 dark:text-emerald-400' },
      { prefix: '✔', text: ' Running v install...', color: 'text-muted-foreground' },
      { prefix: '✔', text: ' Ready. cd my-lab && v test .', color: 'text-primary font-medium' },
    ],
  },
];

export function AnimatedTerminal() {
  const [stackIdx, setStackIdx] = useState(0);
  const [visibleLines, setVisibleLines] = useState(1);
  const [cursorVisible, setCursorVisible] = useState(true);

  useEffect(() => {
    const stack = STACKS[stackIdx];
    setVisibleLines(1);

    const lineTimers: ReturnType<typeof setTimeout>[] = [];
    stack.lines.slice(1).forEach((_, i) => {
      lineTimers.push(setTimeout(() => setVisibleLines(i + 2), (i + 1) * 400 + 180));
    });

    const cycleTimer = setTimeout(
      () => {
        setStackIdx((prev) => (prev + 1) % STACKS.length);
      },
      stack.lines.length * 400 + 2800,
    );

    return () => {
      lineTimers.forEach(clearTimeout);
      clearTimeout(cycleTimer);
    };
  }, [stackIdx]);

  useEffect(() => {
    const t = setInterval(() => setCursorVisible((v) => !v), 530);
    return () => clearInterval(t);
  }, []);

  const stack = STACKS[stackIdx];

  return (
    <div className="relative w-full max-w-xl rounded-xl border border-border bg-card/95 backdrop-blur-sm overflow-hidden elevation-md font-mono text-xs sm:text-sm">
      <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border bg-muted/60">
        <span className="h-3 w-3 rounded-full bg-rose-500/80" />
        <span className="h-3 w-3 rounded-full bg-amber-400/85" />
        <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
        <span className="ml-2 text-xs font-medium text-foreground/80">{stack.label}</span>
        <div className="ml-auto flex gap-0.5">
          {STACKS.map((s, i) => (
            <button
              key={s.label}
              type="button"
              onClick={() => setStackIdx(i)}
              aria-label={`Preview ${s.label} scaffold`}
              className="h-6 w-6 flex items-center justify-center rounded-full hover:bg-muted-foreground/15 transition-colors"
            >
              <span
                className={`h-2 w-2 rounded-full transition-colors ${i === stackIdx ? 'bg-primary' : 'bg-muted-foreground/40'}`}
              />
            </button>
          ))}
        </div>
      </div>
      <div className="px-4 py-4 min-h-[160px] space-y-1.5 overflow-x-auto">
        {stack.lines.slice(0, visibleLines).map((line, i) => (
          <div key={`${stackIdx}-${i}`} className="flex items-start gap-2">
            <span className={`shrink-0 font-bold ${i === 0 ? 'text-primary' : line.color}`}>{line.prefix}</span>
            <span className={line.color}>{line.text}</span>
          </div>
        ))}
        {visibleLines < stack.lines.length && (
          <span
            className={`inline-block w-2 h-4 bg-primary ml-1 ${cursorVisible ? 'opacity-100' : 'opacity-0'} transition-opacity`}
          />
        )}
      </div>
    </div>
  );
}
