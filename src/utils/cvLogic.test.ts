import test from 'node:test';
import assert from 'node:assert/strict';
import { CV_DATA, CV_PDF_PATHS, PORTRAIT_IMAGE_PATH } from '../data/cvData';
import {
  clampRoleIndex,
  computeSpreadRadius,
  formatMetricValue,
  formatRoleCounter,
  getDirection,
  getNextRoleIndex,
  normalizeLanguage,
  normalizeTheme,
  validateCvParity,
} from './cvLogic';

test('normalizeLanguage defaults to English and accepts Arabic', () => {
  assert.equal(normalizeLanguage('ar'), 'ar');
  assert.equal(normalizeLanguage('en'), 'en');
  assert.equal(normalizeLanguage(null), 'en');
  assert.equal(normalizeLanguage(undefined), 'en');
  assert.equal(normalizeLanguage('fr'), 'en');
});

test('normalizeTheme defaults to light and accepts dark, and computeSpreadRadius covers full viewport', () => {
  assert.equal(normalizeTheme('dark'), 'dark');
  assert.equal(normalizeTheme('light'), 'light');
  assert.equal(normalizeTheme(null), 'light');
  assert.equal(normalizeTheme('amoled'), 'light');
  assert.equal(computeSpreadRadius(0, 0, 300, 400), 500);
  assert.ok(computeSpreadRadius(40, 32, 1280, 900) >= Math.hypot(1240, 868));
});

test('getDirection maps language to ltr or rtl', () => {
  assert.equal(getDirection('en'), 'ltr');
  assert.equal(getDirection('ar'), 'rtl');
});

test('clampRoleIndex and getNextRoleIndex keep index within bounds', () => {
  assert.equal(clampRoleIndex(-3, 5), 0);
  assert.equal(clampRoleIndex(2, 5), 2);
  assert.equal(clampRoleIndex(9, 5), 4);
  assert.equal(getNextRoleIndex(0, -1, 5), 0);
  assert.equal(getNextRoleIndex(0, 1, 5), 1);
  assert.equal(getNextRoleIndex(4, 1, 5), 4);
});

test('formatRoleCounter formats localized counters accurately', () => {
  assert.equal(formatRoleCounter(0, 5, 'en'), '1 of 5');
  assert.equal(formatRoleCounter(4, 5, 'en'), '5 of 5');
  assert.equal(formatRoleCounter(0, 5, 'ar'), '1 من 5');
  assert.equal(formatRoleCounter(2, 5, 'ar'), '3 من 5');
});

test('formatMetricValue handles start, mid, and end progress cleanly', () => {
  assert.equal(formatMetricValue(154, '', 0), '0');
  assert.equal(formatMetricValue(154, '', 1), '154');
  assert.equal(formatMetricValue(2, '+', 1), '2+');
  assert.equal(formatMetricValue(18, '', 1.5), '18');
  assert.equal(formatMetricValue(18, '', -0.2), '0');
});

test('EN and AR CV datasets maintain strict structural parity across all 5 experience dossier cards', () => {
  const result = validateCvParity(CV_DATA.en, CV_DATA.ar);
  assert.equal(result.valid, true, `Parity issues: ${result.issues.join(', ')}`);
  assert.equal(CV_DATA.en.experience.roles.length, 5);
  assert.equal(CV_DATA.en.hero.portrait, PORTRAIT_IMAGE_PATH);
  assert.equal(CV_DATA.en.hero.linkedinUrl, 'https://www.linkedin.com/in/ahmed-ammar-000686388/');
  assert.equal(CV_DATA.en.hero.whatsappHref, 'https://wa.me/9647705892772');
  assert.ok(!CV_DATA.en.sidebar.softwareTools.includes('Microsoft Word'));
  assert.equal(CV_DATA.en.sidebar.skillGroups.length, 4);
  assert.equal(CV_DATA.ar.sidebar.skillGroups.length, 4);
  assert.ok(
    CV_DATA.en.sidebar.skillGroups
      .find((g) => g.id === 'software-automation')
      ?.items.includes('AI Workflow Automation')
  );

  const haneemEn = CV_DATA.en.experience.roles.find((r) => r.id === 'r1');
  assert.ok(haneemEn?.coverImage);
  assert.equal(haneemEn?.gallery?.length, 5);

  const basraEn = CV_DATA.en.experience.roles.find((r) => r.id === 'r2');
  assert.ok(basraEn?.coverImage);
  assert.equal(basraEn?.gallery?.length, 1);

  const muhajEn = CV_DATA.en.experience.roles.find((r) => r.id === 'r4');
  const muhajAr = CV_DATA.ar.experience.roles.find((r) => r.id === 'r4');
  assert.equal(muhajEn?.cityLabel, 'Hillah');
  assert.equal(muhajAr?.cityLabel, 'الحلة');
  assert.ok(muhajEn?.coverImage);
  assert.equal(muhajEn?.gallery?.length, 6);
  assert.equal(CV_DATA.en.metrics.find((m) => m.id === 'cities')?.numericValue, 4);
  assert.equal(CV_DATA.ar.metrics.find((m) => m.id === 'cities')?.numericValue, 4);

  // All 5 work cards have 3 crisp facts; Age/birth date removed; Location shows Baghdad only
  for (const role of CV_DATA.en.experience.roles) {
    assert.equal(role.scopeHighlights.length, 3, `Expected 3 facts on EN ${role.id}`);
  }
  for (const role of CV_DATA.ar.experience.roles) {
    assert.equal(role.scopeHighlights.length, 3, `Expected 3 facts on AR ${role.id}`);
  }
  assert.equal(CV_DATA.en.sidebar.personalDetails.length, 3);
  assert.equal(CV_DATA.ar.sidebar.personalDetails.length, 3);
  assert.equal(CV_DATA.en.hero.locationBrief, 'Baghdad');
  assert.equal(CV_DATA.ar.hero.locationBrief, 'بغداد');
  assert.ok(
    CV_DATA.en.sidebar.personalDetails.every((d) => !/age|born|adhamiya/i.test(`${d.label} ${d.value}`))
  );
  assert.ok(
    CV_DATA.ar.sidebar.personalDetails.every((d) => !/العمر|مواليد|الأعظمية/.test(`${d.label} ${d.value}`))
  );

  // GitHub Pages subpath compatibility: all bundled public assets must use relative WebP/PDF paths
  assert.ok(PORTRAIT_IMAGE_PATH.startsWith('./assets/') && PORTRAIT_IMAGE_PATH.endsWith('.webp'));
  assert.equal(CV_PDF_PATHS.en.href, './cv/Ahmed_Ammar_CV_EN.pdf');
  assert.equal(CV_PDF_PATHS.ar.href, './cv/Ahmed_Ammar_CV_AR.pdf');
  for (const role of CV_DATA.en.experience.roles) {
    if (role.coverImage) {
      assert.ok(
        role.coverImage.startsWith('./assets/') && role.coverImage.endsWith('.webp'),
        `Expected relative .webp path on ${role.id} coverImage`
      );
    }
    for (const photo of role.gallery ?? []) {
      assert.ok(
        photo.src.startsWith('./assets/') && photo.src.endsWith('.webp'),
        `Expected relative .webp path on ${role.id} gallery photo`
      );
    }
  }
});
