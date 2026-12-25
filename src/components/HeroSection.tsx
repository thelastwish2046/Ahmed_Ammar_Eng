import type { MouseEvent } from 'react';
import { ArrowDownToLine, Moon, Sun } from 'lucide-react';
import { CV_PDF_PATHS, type CvContent, type Language } from '../data/cvData';
import type { ThemeMode } from '../utils/cvLogic';

interface HeroSectionProps {
  content: CvContent;
  lang: Language;
  theme: ThemeMode;
  onSelectLanguage: (lang: Language) => void;
  onSelectTheme: (theme: ThemeMode, origin?: { x: number; y: number }) => void;
}

export function HeroSection({
  content,
  lang,
  theme,
  onSelectLanguage,
  onSelectTheme,
}: HeroSectionProps) {
  const cvPdf = CV_PDF_PATHS[lang];

  const triggerTheme = (nextTheme: ThemeMode, event: MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    onSelectTheme(nextTheme, {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  const themeGroupLabel = lang === 'ar' ? 'تبديل المظهر' : 'Switch color theme';
  const lightLabel = lang === 'ar' ? 'الوضع النهاري' : 'Light mode';
  const darkLabel = lang === 'ar' ? 'الوضع الداكن' : 'Dark mode';

  return (
    <section
      id="about"
      className="relative hero-cream-bg border-b border-[#E7DCD3] dark:border-[#231F1B]"
    >
      {/* Print-Only Compact Executive CV Header with Portrait */}
      <div className="hidden print-only border-b border-neutral-300 pb-4 mb-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={content.hero.portrait}
              alt={content.hero.portraitAlt}
              className="w-16 h-16 rounded-[6px] object-cover object-top border border-neutral-300 shrink-0"
            />
            <div>
              <h1 className="font-serif-display text-2xl font-semibold text-neutral-900">
                {content.meta.brandName}
              </h1>
              <p className="text-sm font-semibold text-[#7A5C3A] mt-0.5">
                {content.meta.brandRole}
              </p>
            </div>
          </div>
          <div className="text-xs text-neutral-700 space-y-0.5 text-end shrink-0">
            <p className="font-mono-tech ltr-isolate">{content.hero.phoneDisplay}</p>
            <p className="font-mono-tech ltr-isolate">{content.hero.email}</p>
            <p className="font-mono-tech ltr-isolate">linkedin.com/in/ahmed-ammar-000686388</p>
            <p>{content.hero.locationBrief}</p>
          </div>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-neutral-800">
          {content.hero.summary}
        </p>
      </div>

      {/* Screen Clean Hero (Light: White/Linen/Bronze | Dark: OLED Black #000000 / Obsidian #0B0A09 / Champagne Bronze #C9A574) */}
      <div className="no-print">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-6 pb-9 sm:pt-8 sm:pb-11">
          {/* Top Action Row: Left = Light/Dark Switch | Middle = Download CV | Right = EN/عربي Toggle */}
          <div
            dir="ltr"
            className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 mb-6 sm:mb-7"
          >
            {/* Top-Left: Light / OLED Dark Mode Switch */}
            <div
              role="group"
              aria-label={themeGroupLabel}
              className="justify-self-start inline-flex items-center rounded-[7px] border border-[#7A5C3A]/45 dark:border-[#C9A574]/40 bg-[#FDFCF9] dark:bg-[#0B0A09] p-0.5"
            >
              <button
                type="button"
                onClick={(e) => triggerTheme('light', e)}
                aria-pressed={theme === 'light'}
                aria-label={lightLabel}
                title={lightLabel}
                className={`inline-flex items-center justify-center px-2 py-1.5 sm:px-2.5 rounded-[5px] transition-colors cursor-pointer ${
                  theme === 'light'
                    ? 'bg-[#7A5C3A] text-[#FDFCF9]'
                    : 'text-[#6B6256] dark:text-[#A89F91] hover:text-[#1E1C18] dark:hover:text-[#F5F1EA]'
                }`}
              >
                <Sun className="w-3.5 h-3.5 stroke-[2]" />
              </button>
              <button
                type="button"
                onClick={(e) => triggerTheme('dark', e)}
                aria-pressed={theme === 'dark'}
                aria-label={darkLabel}
                title={darkLabel}
                className={`inline-flex items-center justify-center px-2 py-1.5 sm:px-2.5 rounded-[5px] transition-colors cursor-pointer ${
                  theme === 'dark'
                    ? 'bg-[#B8925F] text-[#0B0A09]'
                    : 'text-[#6B6256] dark:text-[#A89F91] hover:text-[#1E1C18] dark:hover:text-[#F5F1EA]'
                }`}
              >
                <Moon className="w-3.5 h-3.5 stroke-[2]" />
              </button>
            </div>

            {/* Center: Download CV Button */}
            <a
              href={cvPdf.href}
              download={cvPdf.filename}
              dir={lang === 'ar' ? 'rtl' : 'ltr'}
              className="justify-self-center inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-[7px] bg-[#7A5C3A] hover:bg-[#654B2E] dark:bg-[#B8925F] dark:hover:bg-[#C9A574] text-[#FDFCF9] dark:text-[#0B0A09] px-3.5 py-1.5 sm:px-4 sm:py-1.5 text-[12.5px] sm:text-[13px] font-medium dark:font-semibold transition-colors shadow-[0_4px_16px_rgba(60,45,30,0.08)] dark:shadow-[0_4px_18px_rgba(0,0,0,0.6)] cursor-pointer"
            >
              <span>{content.hero.downloadCvCta}</span>
              <ArrowDownToLine className="w-3.5 h-3.5 stroke-[1.9] shrink-0" />
            </a>

            {/* Top-Right: EN / عربي Toggle */}
            <div
              role="group"
              aria-label={content.meta.langLabel}
              className="justify-self-end inline-flex items-center rounded-[7px] border border-[#7A5C3A]/45 dark:border-[#C9A574]/40 bg-[#FDFCF9] dark:bg-[#0B0A09] p-0.5 text-[12px] font-medium"
            >
              <button
                type="button"
                onClick={() => onSelectLanguage('en')}
                aria-pressed={lang === 'en'}
                className={`px-2 sm:px-2.5 py-1 rounded-[5px] transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'en'
                    ? 'bg-[#7A5C3A] dark:bg-[#B8925F] text-[#FDFCF9] dark:text-[#0B0A09] dark:font-semibold'
                    : 'text-[#6B6256] dark:text-[#A89F91] hover:text-[#1E1C18] dark:hover:text-[#F5F1EA]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onSelectLanguage('ar')}
                aria-pressed={lang === 'ar'}
                className={`px-2 sm:px-2.5 py-1 rounded-[5px] transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'ar'
                    ? 'bg-[#7A5C3A] dark:bg-[#B8925F] text-[#FDFCF9] dark:text-[#0B0A09] dark:font-semibold'
                    : 'text-[#6B6256] dark:text-[#A89F91] hover:text-[#1E1C18] dark:hover:text-[#F5F1EA]'
                }`}
              >
                عربي
              </button>
            </div>
          </div>

          {/* Portrait + Name & Summary Identity Row */}
          <div className="flex flex-col md:flex-row md:items-center gap-6 sm:gap-8">
            <div className="flex items-center md:items-start gap-5 sm:gap-7">
              <div className="w-[92px] h-[92px] sm:w-[132px] sm:h-[132px] md:w-[152px] md:h-[152px] rounded-[10px] overflow-hidden bg-[#FDFCF9] dark:bg-[#0B0A09] border border-[#E7DCD3] dark:border-[#231F1B] shadow-[0_4px_16px_rgba(60,45,30,0.05)] dark:shadow-[0_8px_24px_rgba(0,0,0,0.65)] shrink-0">
                <img
                  src={content.hero.portrait}
                  alt={content.hero.portraitAlt}
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Mobile Name beside Photo */}
              <div className="md:hidden min-w-0">
                <h1
                  className={`font-serif-display font-medium text-[#1E1C18] dark:text-[#F5F1EA] ${
                    lang === 'en'
                      ? 'text-[30px] sm:text-[40px] leading-[1.06] tracking-[-0.015em]'
                      : 'text-[28px] sm:text-[36px] leading-[1.2] tracking-normal'
                  }`}
                >
                  {content.meta.brandName}
                </h1>
                <p
                  className={`mt-1.5 text-[11.5px] sm:text-[12.5px] font-semibold text-[#7A5C3A] dark:text-[#C9A574] ${
                    lang === 'en' ? 'uppercase tracking-[0.2em]' : 'tracking-normal'
                  }`}
                >
                  {content.meta.brandRole}
                </p>
                <div
                  className="w-10 h-[2px] bg-[#7A5C3A] dark:bg-[#C9A574] mt-3.5"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Right Column: Name (Desktop) & Concise Career Summary */}
            <div className="flex-1 min-w-0">
              <div className="hidden md:block">
                <h1
                  className={`font-serif-display font-medium text-[#1E1C18] dark:text-[#F5F1EA] ${
                    lang === 'en'
                      ? 'text-[46px] lg:text-[52px] leading-[1.06] tracking-[-0.015em]'
                      : 'text-[42px] lg:text-[48px] leading-[1.18] tracking-normal'
                  }`}
                >
                  {content.meta.brandName}
                </h1>
                <p
                  className={`mt-2 text-[12.5px] font-semibold text-[#7A5C3A] dark:text-[#C9A574] ${
                    lang === 'en' ? 'uppercase tracking-[0.22em]' : 'tracking-normal'
                  }`}
                >
                  {content.meta.brandRole}
                </p>
                <div
                  className="w-11 h-[2px] bg-[#7A5C3A] dark:bg-[#C9A574] my-4"
                  aria-hidden="true"
                />
              </div>

              <p className="max-w-[700px] text-[14.5px] sm:text-[15.5px] leading-[1.68] text-[#6B6256] dark:text-[#A89F91]">
                {content.hero.subtitle}
              </p>
            </div>
          </div>
        </div>

        {/* Verified Engineering Numbers Stat Bar */}
        <div className="border-t border-[#E7DCD3] dark:border-[#231F1B] bg-[#F0ECE4] dark:bg-[#0B0A09]">
          <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x rtl:md:divide-x-reverse divide-[#E7DCD3] dark:divide-[#231F1B]">
              {content.metrics.map((metric, idx) => (
                <div
                  key={metric.id}
                  className={`py-4 sm:py-5 ${
                    idx === 0
                      ? 'pe-4'
                      : idx === 1
                        ? 'ps-4 md:px-6'
                        : idx === 2
                          ? 'pe-4 md:px-6'
                          : 'ps-4 md:ps-6'
                  }`}
                >
                  <div className="font-serif-display text-[26px] sm:text-[30px] font-semibold leading-none text-[#1E1C18] dark:text-[#F5F1EA]">
                    <span className="ltr-isolate inline-block">
                      {metric.numericValue}
                      <span className="text-[#7A5C3A] dark:text-[#C9A574]">
                        {metric.suffix}
                      </span>
                    </span>
                  </div>
                  <div className="mt-1.5 text-[12.5px] sm:text-[13px] text-[#6B6256] dark:text-[#A89F91] leading-snug">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
