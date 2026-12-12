'use client';
import { ArrowRight, Filter, Search, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { AnimatedGradient } from '@/components/animated-gradient';
import { CatalogSkeletonGrid } from '@/components/catalog-skeleton';
import { ExtensionCard } from '@/components/extension-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { getTemplatesData } from '@/lib/data';
import type { Extension } from '@/lib/schemas';
import { cn } from '@/lib/utils';

export function ExtensionsPageClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const typeParam = searchParams.get('type');

  const [extensions, setExtensions] = useState<Extension[]>([]);
  const [templateTypes, setTemplateTypes] = useState<string[]>([]);
  const [extensionCategories, setExtensionCategories] = useState<string[]>([]);
  const [filteredExtensions, setFilteredExtensions] = useState<Extension[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState('');

  useEffect(() => {
    async function fetchData() {
      setIsLoading(true);
      const data = await getTemplatesData();
      setExtensions(data.extensions);
      const types = Array.from(
        new Set(
          data.extensions
            .flatMap((ext) => (Array.isArray(ext.type) ? ext.type : [ext.type]))
            .filter((type) => type !== 'all'),
        ),
      );
      setTemplateTypes(types);
      const categories = [...new Set(data.extensions.map((e) => e.category))].sort();
      setExtensionCategories(categories);
      setIsLoading(false);
    }
    fetchData();
  }, []);

  useEffect(() => {
    if (extensions.length === 0) return;
    let filtered = [...extensions];
    if (selectedCategory) {
      filtered = filtered.filter((extension) => extension.category === selectedCategory);
    } else if (typeParam && typeParam !== 'all') {
      filtered = filtered.filter((extension) =>
        Array.isArray(extension.type)
          ? extension.type.includes(typeParam) || extension.type.includes('all')
          : extension.type === typeParam || extension.type === 'all',
      );
    }
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (extension) =>
          extension.name.toLowerCase().includes(query) ||
          extension.description.toLowerCase().includes(query) ||
          extension.labels.some((label) => label.toLowerCase().includes(query)),
      );
    }
    setFilteredExtensions(filtered);
  }, [typeParam, selectedCategory, searchQuery, extensions]);

  const handleTypeChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === 'all') params.delete('type');
    else params.set('type', value);
    router.push(`/extensions?${params.toString()}`);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    const params = new URLSearchParams(searchParams.toString());
    if (e.target.value) params.set('search', e.target.value);
    else params.delete('search');
    router.replace(`/extensions?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex-1">
        <div className="w-full bg-gradient-to-r from-[#1E3A6D] via-[#2B5496] to-[#0369A1] text-white py-3 relative">
          <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
            <div className="absolute inset-0 bg-grid-white opacity-30 [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
          </div>
          <div className="container px-4 md:px-6 flex flex-wrap items-center justify-center gap-2 relative z-10 text-center">
            <div className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm border border-white/20 shrink-0">
              <Sparkles className="h-4 w-4 text-amber-300" />
              <span className="font-semibold text-amber-200">NEW</span>
            </div>
            <span className="text-sm md:text-base min-w-0 text-balance">
              Vulpi desktop presets (React 19, Vue 3, Svelte 5, Vite TS, storage/fs) now in cva-templates!
              <Link
                href="/templates/vulpi"
                className="ml-2 inline-flex items-center gap-1 underline hover:text-white/85 transition-colors group font-semibold"
              >
                Explore Vulpi
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </span>
          </div>
        </div>

        <section className="w-full py-12 md:py-24 lg:py-28 bg-gradient-to-b from-background to-background/80 relative overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-45">
            <AnimatedGradient />
          </div>
          <div className="container px-4 md:px-6 relative z-10">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2 fade-in-up">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none text-gradient-primary">
                  Extensions
                </h1>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Enhance your V templates with composable addons and Vulpi frontend presets
                </p>
              </div>
            </div>
            <div className="mx-auto max-w-5xl py-8 fade-in-up-delay-1">
              <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide mb-4">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('')}
                  aria-pressed={selectedCategory === ''}
                  className={cn(
                    'shrink-0 rounded-full px-3 py-1 text-xs font-medium transition-colors',
                    selectedCategory === ''
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
                  )}
                >
                  All
                </button>
                {extensionCategories.map((cat) => (
                  <button
                    type="button"
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    aria-pressed={selectedCategory === cat}
                    className={cn(
                      'shrink-0 rounded-full px-3 py-1 text-xs font-medium transition-colors',
                      selectedCategory === cat
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <div className="flex flex-col gap-4 md:flex-row">
                <div className="relative flex-1 min-w-0">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search extensions..."
                    aria-label="Search extensions"
                    className="w-full bg-background/50 backdrop-blur-sm pl-8 border-cyan-500/20 focus:border-cyan-500/40 transition-all duration-300"
                    value={searchQuery}
                    onChange={handleSearchChange}
                  />
                </div>
                <div className="flex gap-2 w-full md:w-auto">
                  <Select value={typeParam || 'all'} onValueChange={handleTypeChange}>
                    <SelectTrigger
                      aria-label="Filter extensions by template type"
                      className="w-full md:w-[180px] bg-background/50 backdrop-blur-sm border-primary/20 focus:border-primary/40 transition-all duration-300"
                    >
                      <SelectValue placeholder="Type" />
                    </SelectTrigger>
                    <SelectContent className="bg-background/95 backdrop-blur-sm border-primary/20">
                      <SelectItem value="all">All Types</SelectItem>
                      {templateTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label="Reset extension filters"
                    onClick={() => {
                      setSelectedCategory('');
                      setSearchQuery('');
                      router.replace('/extensions');
                    }}
                    className="bg-background/50 backdrop-blur-sm border-primary/20 hover:bg-background/70 transition-all duration-300"
                  >
                    <Filter className="h-4 w-4" />
                    <span className="sr-only">Reset filters</span>
                  </Button>
                </div>
              </div>
            </div>
            {isLoading ? (
              <CatalogSkeletonGrid label="Loading extensions…" className="pt-0" />
            ) : (
              <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 py-8 md:grid-cols-2 lg:grid-cols-3">
                {filteredExtensions.length > 0 ? (
                  filteredExtensions.map((extension, index) => (
                    <div key={extension.slug} className={`fade-in-up-delay-${(index % 3) + 1}`}>
                      <ExtensionCard extension={extension} />
                    </div>
                  ))
                ) : (
                  <div className="col-span-3 text-center py-12">
                    <p className="text-muted-foreground">No extensions found. Please try a different search or type.</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
