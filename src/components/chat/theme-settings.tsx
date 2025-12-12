'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useTheme, type Theme } from '@/hooks/use-theme';
import { Settings } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

interface ThemeSettingsProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function ThemeSettings({ open, onOpenChange }: ThemeSettingsProps) {
  const { theme, setTheme, themes } = useTheme();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return <Skeleton className="h-10 w-10" />;
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Theme Settings">
          <Settings />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Theme Settings</DialogTitle>
        </DialogHeader>
        <div className="py-4">
          <Label className="text-lg font-semibold mb-4 block">Color Palettes</Label>
          <RadioGroup
            value={theme.name}
            onValueChange={(name) => {
              const newTheme = themes.find((t) => t.name === name);
              if (newTheme) {
                setTheme(newTheme);
              }
            }}
            className="grid grid-cols-2 gap-4"
          >
            {themes.map((t) => (
              <ThemeOption key={t.name} theme={t} isSelected={theme.name === t.name} />
            ))}
          </RadioGroup>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function ThemeOption({ theme, isSelected }: { theme: Theme, isSelected: boolean }) {
    const style: React.CSSProperties = {
        '--bg': `hsl(${theme.colors.background})`,
        '--fg': `hsl(${theme.colors.foreground})`,
        '--primary': `hsl(${theme.colors.primary})`,
        '--primary-fg': `hsl(${theme.colors['primary-foreground']})`,
        '--accent': `hsl(${theme.colors.accent})`,
    } as React.CSSProperties;

    return (
        <div>
            <RadioGroupItem value={theme.name} id={theme.name} className="peer sr-only" />
            <Label
              htmlFor={theme.name}
              style={style}
              className={cn(
                'block rounded-md border-2 p-4 cursor-pointer relative',
                isSelected ? 'border-ring' : 'border-border'
              )}
            >
                <div className="flex justify-between items-start mb-2">
                    <span className="font-semibold text-[var(--fg)]">{theme.name}</span>
                    {isSelected && <Check className="h-5 w-5 text-ring" />}
                </div>
                <div className="flex -space-x-2 rtl:space-x-reverse">
                    <div className="w-8 h-8 rounded-full bg-[var(--bg)] border-2 border-muted" />
                    <div className="w-8 h-8 rounded-full bg-[var(--primary)] border-2 border-muted" />
                    <div className="w-8 h-8 rounded-full bg-[var(--accent)] border-2 border-muted" />
                    <div className="w-8 h-8 rounded-full bg-[var(--fg)] border-2 border-muted" />
                </div>
            </Label>
        </div>
    )
}
