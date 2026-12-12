import {
  ArrowRight,
  Beaker,
  Box,
  Brain,
  Code,
  Container,
  Database,
  GitBranch,
  Layers,
  Terminal,
  Workflow,
} from 'lucide-react';
import Link from 'next/link';
import type React from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { Category } from '@/lib/schemas';

interface TemplateCategoriesProps {
  categories: Category[];
}

export function TemplateCategories({ categories }: TemplateCategoriesProps) {
  const categoryIcons: Record<string, React.ReactNode> = {
    web: <Code className="h-5 w-5 text-primary" />,
    cli: <Terminal className="h-5 w-5 text-sky-600 dark:text-sky-400" />,
    library: <Box className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />,
    systems: <Workflow className="h-5 w-5 text-slate-700 dark:text-slate-300" />,
    scientific: <Beaker className="h-5 w-5 text-amber-600 dark:text-amber-400" />,
    'machine-learning': <Brain className="h-5 w-5 text-cyan-700 dark:text-cyan-400" />,
    reactive: <Layers className="h-5 w-5 text-blue-600 dark:text-blue-400" />,
    ci: <GitBranch className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />,
    containers: <Container className="h-5 w-5 text-sky-700 dark:text-sky-400" />,
    database: <Database className="h-5 w-5 text-blue-700 dark:text-blue-400" />,
  };

  const categoryColors: Record<string, { bg: string; border: string }> = {
    web: {
      bg: 'from-primary/15 to-sky-500/15 group-hover:from-primary/25 group-hover:to-sky-500/25',
      border: 'group-hover:border-primary/50',
    },
    cli: {
      bg: 'from-sky-500/15 to-blue-500/15 group-hover:from-sky-500/25 group-hover:to-blue-500/25',
      border: 'group-hover:border-sky-500/50',
    },
    library: {
      bg: 'from-indigo-500/15 to-sky-500/15 group-hover:from-indigo-500/25 group-hover:to-sky-500/25',
      border: 'group-hover:border-indigo-500/50',
    },
    systems: {
      bg: 'from-slate-500/15 to-sky-500/15 group-hover:from-slate-500/25 group-hover:to-sky-500/25',
      border: 'group-hover:border-slate-500/50',
    },
    scientific: {
      bg: 'from-amber-500/15 to-sky-500/15 group-hover:from-amber-500/25 group-hover:to-sky-500/25',
      border: 'group-hover:border-amber-500/50',
    },
    'machine-learning': {
      bg: 'from-cyan-500/15 to-blue-500/15 group-hover:from-cyan-500/25 group-hover:to-blue-500/25',
      border: 'group-hover:border-cyan-500/50',
    },
    reactive: {
      bg: 'from-blue-500/15 to-indigo-500/15 group-hover:from-blue-500/25 group-hover:to-indigo-500/25',
      border: 'group-hover:border-blue-500/50',
    },
    ci: {
      bg: 'from-emerald-500/15 to-sky-500/15 group-hover:from-emerald-500/25 group-hover:to-sky-500/25',
      border: 'group-hover:border-emerald-500/50',
    },
    containers: {
      bg: 'from-sky-500/15 to-indigo-500/15 group-hover:from-sky-500/25 group-hover:to-indigo-500/25',
      border: 'group-hover:border-sky-500/50',
    },
    database: {
      bg: 'from-blue-500/15 to-cyan-500/15 group-hover:from-blue-500/25 group-hover:to-cyan-500/25',
      border: 'group-hover:border-blue-500/50',
    },
  };

  const fallback = categoryColors.web;

  return (
    <>
      {categories.map((category) => {
        const colors = categoryColors[category.slug] || fallback;
        const icon = categoryIcons[category.slug] || <Code className="h-5 w-5 text-primary" />;

        return (
          <Card
            key={category.slug}
            className="flex flex-col overflow-hidden border-border transition-all duration-300 hover:shadow-md hover:shadow-primary/10 hover:-translate-y-1.5 group gradient-border-subtle bg-card/90"
          >
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <div
                  className={`h-10 w-10 rounded-md bg-gradient-to-br ${colors.bg} flex items-center justify-center transition-all duration-300`}
                >
                  {icon}
                </div>
              </div>
              <CardTitle className="group-hover:text-primary transition-colors duration-200">{category.name}</CardTitle>
              <CardDescription>{category.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <p className="text-sm text-muted-foreground">{category.details}</p>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className={`w-full transition-all duration-300 ${colors.border}`} asChild>
                <Link href={`/templates?category=${category.slug}`}>
                  View Templates
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        );
      })}
    </>
  );
}
