'use client';

import { useLocale } from 'next-intl';

import { IconButton } from '@/components/IconButton';
import { type Locale } from '@/i18n/routing';
import { type ClassName, cn } from '@/lib/cn';
import { getDictionary } from '@/lib/i18n/dictionaries';
import { useTheme } from '@/lib/theme/use-theme';

const SunIcon = ({ className }: ClassName) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    className={cn('size-[20px]', className)}
  >
    <circle cx="12" cy="12" r="4" fill="currentColor" stroke="none" />
    <path d="M12 3v2M12 19v2M5 5l1.4 1.4M17.6 17.6 19 19M3 12h2M19 12h2M5 19l1.4-1.4M17.6 6.4 19 5" />
  </svg>
);

const MoonIcon = ({ className }: ClassName) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={cn('size-[20px]', className)}
  >
    <path d="M20.354 15.354A9 9 0 0 1 8.646 3.646 9.003 9.003 0 1 0 20.354 15.354Z" />
  </svg>
);

export const ThemeToggle = ({ className }: ClassName) => {
  const { theme, toggle } = useTheme();
  const t = getDictionary(useLocale() as Locale);
  const isDark = theme === 'dark';
  return (
    <IconButton
      onClick={toggle}
      aria-label={isDark ? t.theme.toLight : t.theme.toDark}
      className={cn('hover:text-fg rounded-full transition-colors', className)}
    >
      {isDark ? <SunIcon /> : <MoonIcon />}
    </IconButton>
  );
};
