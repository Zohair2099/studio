'use client';

import { useEffect, useMemo } from 'react';
import { useLocalStorage } from '@/lib/hooks/use-local-storage';

type ColorValues = {
  background: string;
  foreground: string;
  card: string;
  'card-foreground': string;
  popover: string;
  'popover-foreground': string;
  primary: string;
  'primary-foreground': string;
  secondary: string;
  'secondary-foreground': string;
  muted: string;
  'muted-foreground': string;
  accent: string;
  'accent-foreground': string;
  destructive: string;
  'destructive-foreground': string;
  border: string;
  input: string;
  ring: string;
  'sidebar-background': string;
  'sidebar-foreground': string;
  'sidebar-primary': string;
  'sidebar-primary-foreground': string;
  'sidebar-accent': string;
  'sidebar-accent-foreground': string;
  'sidebar-border': string;
  'sidebar-ring': string;
};

export interface Theme {
  name: string;
  colors: Partial<ColorValues>;
}

const defaultTheme: Theme = {
  name: 'Default Dark',
  colors: {
    background: '0 0% 20%',
    foreground: '240 67% 94%',
    card: '0 0% 25%',
    'card-foreground': '240 67% 94%',
    popover: '0 0% 15%',
    'popover-foreground': '240 67% 94%',
    primary: '240 67% 94%',
    'primary-foreground': '0 0% 10%',
    secondary: '0 0% 30%',
    'secondary-foreground': '240 67% 94%',
    muted: '0 0% 30%',
    'muted-foreground': '0 0% 63.9%',
    accent: '0 0% 83%',
    'accent-foreground': '0 0% 10%',
    destructive: '0 84.2% 60.2%',
    'destructive-foreground': '0 0% 98%',
    border: '0 0% 30%',
    input: '0 0% 30%',
    ring: '240 67% 94%',
    'sidebar-background': '0 0% 15%',
    'sidebar-foreground': '0 0% 83%',
    'sidebar-primary': '240 67% 94%',
    'sidebar-primary-foreground': '0 0% 10%',
    'sidebar-accent': '0 0% 25%',
    'sidebar-accent-foreground': '240 67% 94%',
    'sidebar-border': '0 0% 25%',
    'sidebar-ring': '240 67% 94%',
  },
};

const themes: Theme[] = [
  defaultTheme,
  {
    name: 'Midnight Blue',
    colors: {
      background: '222.2 47.4% 11.2%',
      foreground: '210 40% 98%',
      primary: '217.2 91.2% 59.8%',
      'primary-foreground': '210 40% 98%',
      accent: '217.2 91.2% 59.8%',
      'accent-foreground': '210 40% 98%',
      'sidebar-background': '222.2 47.4% 9.2%',
    },
  },
  {
    name: 'Forest',
    colors: {
      background: '142.1 76.2% 15.1%',
      foreground: '142.1 15% 90%',
      primary: '142.1 76.2% 36.1%',
      'primary-foreground': '142.1 15% 95%',
      accent: '142.1 76.2% 36.1%',
      'accent-foreground': '142.1 15% 95%',
      'sidebar-background': '142.1 76.2% 12.1%',
    },
  },
    {
    name: 'Light',
    colors: {
      background: '0 0% 100%',
      foreground: '222.2 84% 4.9%',
      card: '0 0% 100%',
      'card-foreground': '222.2 84% 4.9%',
      popover: '0 0% 100%',
      'popover-foreground': '222.2 84% 4.9%',
      primary: '221.2 83.2% 53.3%',
      'primary-foreground': '210 40% 98%',
      secondary: '210 40% 96.1%',
      'secondary-foreground': '222.2 47.4% 11.2%',
      muted: '210 40% 96.1%',
      'muted-foreground': '215.4 16.3% 46.9%',
      accent: '210 40% 96.1%',
      'accent-foreground': '222.2 47.4% 11.2%',
      destructive: '0 84.2% 60.2%',
      'destructive-foreground': '210 40% 98%',
      border: '214.3 31.8% 91.4%',
      input: '214.3 31.8% 91.4%',
      ring: '222.2 84% 4.9%',
      'sidebar-background': '210 40% 98%',
      'sidebar-foreground': '222.2 47.4% 11.2%',
      'sidebar-accent': '210 40% 94.1%',
      'sidebar-accent-foreground': '222.2 47.4% 11.2%',
      'sidebar-border': '214.3 31.8% 91.4%',
    },
  },
];


export function useTheme() {
  const [theme, setTheme] = useLocalStorage<Theme>('theme', defaultTheme);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const root = document.documentElement;
    
    // Clear previous theme colors
    const allColorKeys = Object.keys(defaultTheme.colors);
    allColorKeys.forEach(key => {
        root.style.removeProperty(`--${key}`);
    });

    const combinedColors = { ...defaultTheme.colors, ...theme.colors };

    for (const [key, value] of Object.entries(combinedColors)) {
      root.style.setProperty(`--${key}`, value);
    }
  }, [theme]);

  const themeOptions = useMemo(() => themes, []);

  return { theme, setTheme, themes: themeOptions };
}
