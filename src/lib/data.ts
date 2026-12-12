import { getFallbackData } from './mock-data';
import { type TemplatesData, templatesDataSchema } from './schemas';

const TEMPLATES_URL = 'https://raw.githubusercontent.com/Create-Vlang-App/cva-templates/main/templates.json';

/** Catalog counts for footer / stats bar — single source of truth. */
export type CatalogStats = {
  templates: number;
  extensions: number;
  categories: number;
};

export function catalogStatsFrom(data: TemplatesData): CatalogStats {
  return {
    templates: data.templates.length,
    extensions: data.extensions.length,
    categories: data.categories.length,
  };
}

function slugFromUrl(url: unknown): string | undefined {
  if (typeof url !== 'string' || !url) return undefined;
  try {
    const parsed = new URL(url);
    const subdir = parsed.searchParams.get('subdir');
    if (subdir) {
      const leaf = subdir.split('/').filter(Boolean).pop();
      if (leaf) return leaf;
    }
  } catch {
    // Ignore malformed URLs here; schema validation will reject invalid URLs.
  }
  return undefined;
}

function slugifyName(name: unknown): string | undefined {
  if (typeof name !== 'string') return undefined;
  const slug = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return slug || undefined;
}

function deriveCategory(
  entry: Record<string, unknown>,
  labels: string[],
  categorySlugs: Set<string>,
  categoryByLabel: Map<string, string>,
): string | undefined {
  if (typeof entry.category === 'string' && entry.category.length > 0) {
    return entry.category;
  }
  for (const label of labels) {
    const key = label.toLowerCase();
    if (categorySlugs.has(key)) return key;
  }
  for (const label of labels) {
    const mapped = categoryByLabel.get(label.toLowerCase());
    if (mapped) return mapped;
  }
  return labels[0];
}

/**
 * Normalizes upstream `cva-templates/templates.json` payloads to match `templatesDataSchema`.
 * - Maps `addons` -> `extensions`
 * - Infers missing `slug`, `labels` (from `tags`), `category`, and `type` (from `slug` / `compatibleWith`)
 */
export function normalizeCatalogPayload(raw: unknown): unknown {
  if (!raw || typeof raw !== 'object') return raw;
  const record = raw as Record<string, unknown>;

  const rawCategories = Array.isArray(record.categories) ? record.categories : [];
  const normalizedCategories = rawCategories.map((cat) => {
    if (!cat || typeof cat !== 'object') return cat;
    const item = cat as Record<string, unknown>;
    const labels = Array.isArray(item.labels)
      ? item.labels.filter((l): l is string => typeof l === 'string')
      : Array.isArray(item.tags)
        ? item.tags.filter((l): l is string => typeof l === 'string')
        : [];
    return {
      ...item,
      details:
        typeof item.details === 'string' ? item.details : typeof item.description === 'string' ? item.description : '',
      labels,
    };
  });

  const categorySlugs = new Set<string>();
  const categoryByLabel = new Map<string, string>();
  for (const cat of normalizedCategories) {
    if (!cat || typeof cat !== 'object') continue;
    const c = cat as Record<string, unknown>;
    if (typeof c.slug !== 'string' || !c.slug) continue;
    const slugLower = c.slug.toLowerCase();
    categorySlugs.add(slugLower);
    if (Array.isArray(c.labels)) {
      for (const label of c.labels) {
        if (typeof label === 'string' && !categoryByLabel.has(label.toLowerCase())) {
          categoryByLabel.set(label.toLowerCase(), c.slug);
        }
      }
    }
  }

  const normalizeEntry = (entry: unknown, kind: 'template' | 'extension'): unknown => {
    if (!entry || typeof entry !== 'object') return entry;
    const item = entry as Record<string, unknown>;
    const slug =
      typeof item.slug === 'string' && item.slug.length > 0
        ? item.slug
        : (slugFromUrl(item.url) ?? slugifyName(item.name));
    const labels = Array.isArray(item.labels)
      ? item.labels.filter((l): l is string => typeof l === 'string')
      : Array.isArray(item.tags)
        ? item.tags.filter((l): l is string => typeof l === 'string')
        : [];
    const category = deriveCategory(item, labels, categorySlugs, categoryByLabel) ?? 'general';

    let type = item.type;
    if (type == null) {
      if (kind === 'template') {
        type = slug;
      } else if (Array.isArray(item.compatibleWith) && item.compatibleWith.length > 0) {
        type = item.compatibleWith;
      } else {
        type = 'all';
      }
    }

    return {
      ...item,
      ...(slug !== undefined ? { slug } : {}),
      ...(type !== undefined ? { type } : {}),
      category,
      labels,
    };
  };

  const normalizedTemplates = Array.isArray(record.templates)
    ? record.templates.map((entry) => normalizeEntry(entry, 'template'))
    : record.templates;

  const sourceExtensions =
    record.extensions == null && Array.isArray(record.addons) ? record.addons : record.extensions;
  const normalizedExtensions = Array.isArray(sourceExtensions)
    ? sourceExtensions.map((entry) => normalizeEntry(entry, 'extension'))
    : sourceExtensions;

  const { addons: _addons, ...rest } = record;
  return {
    ...rest,
    ...(Array.isArray(record.categories) ? { categories: normalizedCategories } : {}),
    ...(normalizedTemplates !== undefined ? { templates: normalizedTemplates } : {}),
    ...(normalizedExtensions !== undefined ? { extensions: normalizedExtensions } : {}),
  };
}

export async function getTemplatesData(): Promise<TemplatesData> {
  try {
    const response = await fetch(TEMPLATES_URL, { next: { revalidate: 3600 } }); // Revalidate every hour

    if (!response.ok) {
      throw new Error(`Failed to fetch templates: ${response.status}`);
    }

    const rawData = normalizeCatalogPayload(await response.json());

    // Validate the data against our schema
    const result = templatesDataSchema.safeParse(rawData);

    if (!result.success) {
      console.error('Data validation error:', result.error.format());
      // Return fallback data if validation fails
      return getFallbackData();
    }

    return result.data;
  } catch (error) {
    console.error('Error fetching templates data:', error);
    // Return fallback data if fetch fails
    return getFallbackData();
  }
}
