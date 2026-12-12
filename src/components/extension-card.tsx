import { Puzzle } from 'lucide-react';
import Link from 'next/link';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { Extension } from '@/lib/schemas';

interface ExtensionCardProps {
  extension: Extension;
  templateSlug?: string;
}

export function ExtensionCard({ extension, templateSlug }: ExtensionCardProps) {
  const href = templateSlug
    ? `/templates/${templateSlug}/extensions/${extension.slug}`
    : `/extensions/${extension.slug}`;

  return (
    <Link href={href} className="block h-full">
      <Card className="flex flex-col h-full overflow-hidden border-border transition-all duration-300 hover:shadow-md hover:shadow-primary/10 hover:-translate-y-1.5 cursor-pointer group gradient-border-subtle hover-raise bg-card/90 backdrop-blur-sm">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-10 w-10 rounded-md bg-gradient-to-br from-sky-500/15 to-primary/15 flex items-center justify-center group-hover:from-sky-500/25 group-hover:to-primary/25 transition-all duration-300">
              <Puzzle className="h-5 w-5 text-sky-700 dark:text-sky-400" />
            </div>
            <div className="text-xs font-medium text-muted-foreground">{extension.category}</div>
          </div>
          <CardTitle className="text-xl leading-snug group-hover:text-primary transition-colors duration-200">
            {extension.name}
          </CardTitle>
          <CardDescription className="line-clamp-3">{extension.description}</CardDescription>
          <div className="flex flex-wrap gap-1 mt-2">
            {(Array.isArray(extension.type) ? extension.type : [extension.type]).map((t) => (
              <span
                key={t}
                className="text-[11px] rounded border border-border px-1.5 py-0.5 text-muted-foreground font-mono"
              >
                {t}
              </span>
            ))}
          </div>
        </CardHeader>
        <CardContent className="flex-1 pt-2">
          <div className="flex flex-wrap gap-1">
            {extension.labels.slice(0, 3).map((label) => (
              <Badge
                key={label}
                variant="secondary"
                className="text-xs bg-secondary/70 transition-colors duration-200 hover:bg-sky-500/15"
              >
                {label}
              </Badge>
            ))}
            {extension.labels.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{extension.labels.length - 3} more
              </Badge>
            )}
          </div>
        </CardContent>
        <CardFooter className="flex flex-wrap items-start gap-x-1 gap-y-1 text-xs text-muted-foreground">
          <span className="shrink-0">Compatible with:</span>
          <span className="min-w-0 break-words">
            {Array.isArray(extension.type) ? extension.type.join(', ') : extension.type}
          </span>
        </CardFooter>
      </Card>
    </Link>
  );
}
