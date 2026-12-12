import { Package } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { Template } from '@/lib/schemas';
import { cn } from '@/lib/utils';

interface TemplateCardProps {
  template: Template;
}

const categoryColors: Record<string, string> = {
  web: 'border-l-primary',
  cli: 'border-l-sky-600',
  library: 'border-l-indigo-500',
  systems: 'border-l-slate-500',
  scientific: 'border-l-amber-500',
  'machine-learning': 'border-l-cyan-600',
  reactive: 'border-l-blue-500',
  ci: 'border-l-emerald-600',
  containers: 'border-l-sky-500',
  database: 'border-l-blue-600',
};

export function TemplateCard({ template }: TemplateCardProps) {
  const accentColor = categoryColors[template.category] ?? 'border-l-primary';
  return (
    <Card
      className={cn(
        'flex flex-col h-full overflow-hidden border-border transition-all duration-300 cursor-pointer group gradient-border-subtle hover-raise bg-card/90 backdrop-blur-sm border-l-4',
        accentColor,
      )}
    >
      <CardHeader className="pb-2">
        <div className="flex items-center gap-2 mb-2">
          <div className="h-10 w-10 rounded-md bg-gradient-to-br from-primary/15 to-sky-500/20 flex items-center justify-center group-hover:from-primary/25 group-hover:to-sky-500/30 transition-all duration-300">
            <Package className="h-5 w-5 text-primary" />
          </div>
          <div className="text-xs font-medium text-muted-foreground">{template.category}</div>
        </div>
        <CardTitle className="text-xl leading-snug group-hover:text-primary transition-colors duration-200">
          {template.name}
        </CardTitle>
        <CardDescription className="line-clamp-3">{template.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pt-2">
        <div className="flex flex-wrap gap-1">
          {template.labels.slice(0, 3).map((label) => (
            <Badge
              key={label}
              variant="secondary"
              className="text-xs bg-secondary/70 transition-colors duration-200 hover:bg-primary/15"
            >
              {label}
            </Badge>
          ))}
          {template.labels.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{template.labels.length - 3} more
            </Badge>
          )}
        </div>
      </CardContent>
      <CardFooter className="text-xs text-muted-foreground">Type: {template.type}</CardFooter>
    </Card>
  );
}
