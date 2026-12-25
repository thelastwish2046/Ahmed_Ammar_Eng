import type { CvContent, Language } from '../data/cvData';

export type ThemeMode = 'light' | 'dark';

export const STORAGE_LANG_KEY = 'cv_lang';
export const STORAGE_THEME_KEY = 'cv_theme';

export function normalizeLanguage(raw: string | null | undefined): Language {
  return raw === 'ar' ? 'ar' : 'en';
}

export function normalizeTheme(raw: string | null | undefined): ThemeMode {
  return raw === 'dark' ? 'dark' : 'light';
}

export function computeSpreadRadius(
  originX: number,
  originY: number,
  viewportWidth: number,
  viewportHeight: number
): number {
  const maxX = Math.max(originX, viewportWidth - originX);
  const maxY = Math.max(originY, viewportHeight - originY);
  return Math.ceil(Math.hypot(maxX, maxY));
}

export function getDirection(lang: Language): 'ltr' | 'rtl' {
  return lang === 'ar' ? 'rtl' : 'ltr';
}

export function clampRoleIndex(index: number, total: number): number {
  if (total <= 0) return 0;
  return Math.max(0, Math.min(total - 1, Math.round(index)));
}

export function getNextRoleIndex(current: number, delta: number, total: number): number {
  return clampRoleIndex(current + delta, total);
}

export function formatRoleCounter(index: number, total: number, lang: Language): string {
  const safeTotal = Math.max(1, total);
  const safeIndex = clampRoleIndex(index, safeTotal) + 1;
  return lang === 'ar' ? `${safeIndex} من ${safeTotal}` : `${safeIndex} of ${safeTotal}`;
}

export function formatMetricValue(target: number, suffix: string, progress: number): string {
  const clamped = Math.max(0, Math.min(1, progress));
  const eased = 1 - Math.pow(1 - clamped, 3);
  const current = Math.round(target * eased);
  return `${current}${suffix}`;
}

export function validateCvParity(en: CvContent, ar: CvContent): {
  valid: boolean;
  issues: string[];
} {
  const issues: string[] = [];

  if (en.hero.portrait !== ar.hero.portrait) {
    issues.push('Portrait path mismatch between EN and AR');
  }
  if (en.hero.linkedinUrl !== ar.hero.linkedinUrl) {
    issues.push('LinkedIn URL mismatch between EN and AR');
  }
  if (en.hero.whatsappHref !== ar.hero.whatsappHref) {
    issues.push('WhatsApp link mismatch between EN and AR');
  }

  if (en.metrics.length !== ar.metrics.length) {
    issues.push('Metric count mismatch between EN and AR');
  }

  if (en.experience.roles.length !== ar.experience.roles.length) {
    issues.push('Experience role count mismatch between EN and AR');
  } else {
    for (let i = 0; i < en.experience.roles.length; i++) {
      const enRole = en.experience.roles[i];
      const arRole = ar.experience.roles[i];
      if (enRole.id !== arRole.id || enRole.period !== arRole.period) {
        issues.push(`Role parity mismatch at index ${i} (${enRole.id})`);
      }
      if (!enRole.sector || !arRole.sector || !enRole.keySpec || !arRole.keySpec) {
        issues.push(`Missing technical dossier metadata for role ${enRole.id}`);
      }
      if (enRole.bullets.length !== arRole.bullets.length) {
        issues.push(`Bullet count mismatch for role ${enRole.id}`);
      }
      if ((enRole.coverImage ?? '') !== (arRole.coverImage ?? '')) {
        issues.push(`Cover image mismatch for role ${enRole.id}`);
      }
      if ((enRole.gallery?.length ?? 0) !== (arRole.gallery?.length ?? 0)) {
        issues.push(`Gallery count mismatch for role ${enRole.id}`);
      }
    }
  }

  if (en.sidebar.personalDetails.length !== ar.sidebar.personalDetails.length) {
    issues.push('Personal details count mismatch between EN and AR');
  }
  if (en.sidebar.technicalSkills.length !== ar.sidebar.technicalSkills.length) {
    issues.push('Technical skills count mismatch between EN and AR');
  }
  if (en.sidebar.softwareTools.length !== ar.sidebar.softwareTools.length) {
    issues.push('Software tools count mismatch between EN and AR');
  }
  if (en.sidebar.skillGroups.length !== ar.sidebar.skillGroups.length) {
    issues.push('Skill groups count mismatch between EN and AR');
  } else {
    for (let i = 0; i < en.sidebar.skillGroups.length; i++) {
      const enGroup = en.sidebar.skillGroups[i];
      const arGroup = ar.sidebar.skillGroups[i];
      if (enGroup.id !== arGroup.id || enGroup.items.length !== arGroup.items.length) {
        issues.push(`Skill group parity mismatch at index ${i} (${enGroup.id})`);
      }
    }
  }
  if (en.sidebar.languages.length !== ar.sidebar.languages.length) {
    issues.push('Languages count mismatch between EN and AR');
  }

  return { valid: issues.length === 0, issues };
}
