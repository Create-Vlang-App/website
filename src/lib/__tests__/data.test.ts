import { describe, expect, it, vi } from 'vitest';
import { catalogStatsFrom, getTemplatesData, normalizeCatalogPayload } from '../data';
import { getFallbackData } from '../mock-data';
import { templatesDataSchema } from '../schemas';
import { isCompatible } from '../utils';

describe('normalizeCatalogPayload', () => {
  it('maps upstream addons to extensions', () => {
    const raw = {
      categories: [],
      templates: [],
      addons: [
        {
          name: 'V Docker',
          description: 'Docker packaging',
          url: 'https://github.com/Create-Vlang-App/cva-templates?subdir=extensions/v-docker',
          type: 'web-server',
          category: 'containers',
          labels: ['Docker'],
          slug: 'v-docker',
        },
      ],
    };
    const normalized = normalizeCatalogPayload(raw) as { extensions: unknown[]; addons?: unknown };
    expect(normalized.extensions).toHaveLength(1);
    expect(normalized.addons).toBeUndefined();
  });

  it('leaves extensions untouched when already present', () => {
    const raw = {
      categories: [],
      templates: [],
      extensions: [{ slug: 'github-setup' }],
      addons: [{ slug: 'ignored' }],
    };
    const normalized = normalizeCatalogPayload(raw) as { extensions: { slug: string }[] };
    expect(normalized.extensions[0].slug).toBe('github-setup');
  });
});

describe('catalogStatsFrom', () => {
  it('counts templates, extensions, and categories', () => {
    const data = getFallbackData();
    const stats = catalogStatsFrom(data);
    expect(stats.templates).toBe(data.templates.length);
    expect(stats.extensions).toBe(data.extensions.length);
    expect(stats.categories).toBe(data.categories.length);
  });
});

describe('templatesDataSchema (V-domain fixtures)', () => {
  it('accepts a minimal cva-templates shaped catalog', () => {
    const catalog = {
      categories: [
        {
          slug: 'web',
          name: 'Web',
          description: 'HTTP servers and web-facing V apps.',
          details: 'veb/vweb starters.',
          labels: ['web', 'http'],
        },
      ],
      templates: [
        {
          name: 'Web Server',
          description: 'vweb/veb HTTP server starter',
          url: 'https://github.com/Create-Vlang-App/cva-templates?subdir=templates/web-server',
          type: 'web-server',
          category: 'web',
          labels: ['V', 'vweb'],
          slug: 'web-server',
        },
      ],
      extensions: [
        {
          name: 'GitHub Setup',
          description: 'GitHub Actions with vlang/setup-v',
          url: 'https://github.com/Create-Vlang-App/cva-templates?subdir=extensions/github-setup',
          type: ['web-server', 'cli-app'],
          category: 'ci',
          labels: ['GitHub', 'CI'],
          slug: 'github-setup',
        },
      ],
    };
    expect(templatesDataSchema.safeParse(catalog).success).toBe(true);
  });

  it('rejects CNA-era leftover shapes missing V catalog fields', () => {
    const leftover = {
      templates: [{ name: 'React Vite', framework: 'react' }],
      extensions: [{ name: 'Tailwind' }],
    };
    expect(templatesDataSchema.safeParse(leftover).success).toBe(false);
  });

  it('normalizes real cva-templates payload (including vulpi) to pass templatesDataSchema', async () => {
    const upstreamPayload = {
      categories: [
        {
          slug: 'web',
          name: 'Web',
          description: 'HTTP servers and web-facing V apps.',
          details: 'veb/vweb starters and related HTTP tooling.',
          labels: ['web', 'http', 'veb'],
        },
        {
          slug: 'cli',
          name: 'CLI',
          description: 'Command-line applications.',
          details: 'Flag parsing, subcommands, and operator-friendly CLIs.',
          labels: ['cli', 'tooling'],
        },
        {
          slug: 'scientific',
          name: 'Scientific',
          description: 'Scientific computing starters (vsl-backed).',
          details: 'Numerics, stats, geometry, and plotting via addons on vsl-starter.',
          labels: ['scientific', 'vsl', 'numerics'],
        },
        {
          slug: 'ci',
          name: 'CI & tooling',
          description: 'GitHub Actions, fmt/vet, and quality gates.',
          details: 'Cross-cutting extensions for CI and local quality.',
          labels: ['ci', 'github', 'fmt'],
        },
        {
          slug: 'containers',
          name: 'Containers',
          description: 'Docker and development containers.',
          details: 'Dockerfile, compose, and .devcontainer overlays.',
          labels: ['docker', 'devcontainer'],
        },
      ],
      templates: [
        {
          name: 'web-server',
          description: 'HTTP server starter using veb',
          url: 'https://github.com/Create-Vlang-App/cva-templates?subdir=templates/web-server',
          kind: 'template',
          tags: ['web', 'wave-1', 'veb'],
        },
        {
          name: 'vsl-starter',
          description: 'Scientific Computing Starter (vsl)',
          url: 'https://github.com/Create-Vlang-App/cva-templates?subdir=templates/vsl-starter',
          kind: 'template',
          tags: ['scientific', 'growth', 'vsl', 'domain'],
        },
        {
          name: 'vulpi',
          description: 'Desktop app starter using Vulpi (web UI, native V, system webview)',
          url: 'https://github.com/Create-Vlang-App/cva-templates?subdir=templates/vulpi',
          kind: 'template',
          tags: ['web', 'vulpi', 'desktop', 'webview'],
        },
      ],
      addons: [
        {
          name: 'development-container',
          description: 'Devcontainer with V toolchain via setup-v patterns',
          url: 'https://github.com/Create-Vlang-App/cva-templates?subdir=extensions/development-container',
          kind: 'addon',
          tags: ['devcontainer', 'wave-1'],
        },
        {
          name: 'github-setup',
          description: 'GitHub Actions CI using vlang/setup-v',
          url: 'https://github.com/Create-Vlang-App/cva-templates?subdir=extensions/github-setup',
          kind: 'addon',
          tags: ['ci', 'wave-1', 'github'],
        },
        {
          name: 'v-fmt-vet',
          description: 'Format and vet hooks (pre-commit + Makefile targets)',
          url: 'https://github.com/Create-Vlang-App/cva-templates?subdir=extensions/v-fmt-vet',
          kind: 'addon',
          tags: ['tooling', 'wave-1', 'fmt', 'vet'],
        },
        {
          name: 'vsl-plotting',
          description: 'vsl.plot wiring and scatter helper for scientific starters',
          url: 'https://github.com/Create-Vlang-App/cva-templates?subdir=extensions/vsl-plotting',
          kind: 'addon',
          tags: ['scientific', 'plot', 'vsl', 'domain'],
          compatibleWith: ['vsl-starter'],
        },
      ],
    };

    const normalized = normalizeCatalogPayload(upstreamPayload);
    const parsed = templatesDataSchema.safeParse(normalized);
    expect(parsed.success).toBe(true);
    if (!parsed.success) return;

    const vulpi = parsed.data.templates.find((t) => t.slug === 'vulpi');
    expect(vulpi).toBeDefined();
    expect(vulpi?.type).toBe('vulpi');
    expect(vulpi?.category).toBe('web');
    expect(vulpi?.labels).toEqual(['web', 'vulpi', 'desktop', 'webview']);

    const devcontainer = parsed.data.extensions.find((e) => e.slug === 'development-container');
    expect(devcontainer?.category).toBe('containers');
    expect(devcontainer?.type).toBe('all');

    const fmtVet = parsed.data.extensions.find((e) => e.slug === 'v-fmt-vet');
    expect(fmtVet?.category).toBe('cli');
    expect(fmtVet?.type).toBe('all');

    const vslPlotting = parsed.data.extensions.find((e) => e.slug === 'vsl-plotting');
    expect(vslPlotting?.type).toEqual(['vsl-starter']);
    expect(vulpi && vslPlotting ? isCompatible(vulpi, vslPlotting) : true).toBe(false);
    expect(vulpi && devcontainer ? isCompatible(vulpi, devcontainer) : false).toBe(true);

    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => upstreamPayload,
    } as Response);
    try {
      const liveCatalog = await getTemplatesData();
      expect(liveCatalog.templates.some((t) => t.slug === 'vulpi')).toBe(true);
      expect(liveCatalog.extensions).toHaveLength(4);
    } finally {
      fetchSpy.mockRestore();
    }
  });
});
