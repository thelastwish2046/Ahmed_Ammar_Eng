import { ArrowDownToLine } from 'lucide-react';
import { CV_PDF_PATHS, type CvContent, type Language } from '../data/cvData';

interface HeroSectionProps {
  content: CvContent;
  lang: Language;
  onSelectLanguage: (lang: Language) => void;
}

export function HeroSection({
  content,
  lang,
  onSelectLanguage,
}: HeroSectionProps) {
  const cvPdf = CV_PDF_PATHS[lang];

  return (
    <section id="about" className="relative hero-cream-bg border-b border-[#E7DCD3]">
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

      {/* Screen Clean Hero (Warm Cream #F7F1EC + Bronze #7A5C3A + Espresso #1E1C18) */}
      <div className="no-print">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-6 pb-9 sm:pt-8 sm:pb-11">
          {/* Top-End Action Row: Solid Bronze Download CV + Bronze-Outlined EN/AR Toggle */}
          <div className="flex items-center justify-end gap-2.5 mb-6 sm:mb-7">
            <a
              href={cvPdf.href}
              download={cvPdf.filename}
              className="inline-flex items-center justify-center gap-1.5 rounded-[7px] bg-[#7A5C3A] hover:bg-[#654B2E] text-[#FDFCF9] px-3.5 py-1.5 sm:px-4 sm:py-1.5 text-[13px] font-medium transition-colors shadow-[0_4px_16px_rgba(60,45,30,0.08)] cursor-pointer"
            >
              <span>{content.hero.downloadCvCta}</span>
              <ArrowDownToLine className="w-3.5 h-3.5 stroke-[1.9]" />
            </a>

            <div
              role="group"
              aria-label={content.meta.langLabel}
              className="inline-flex items-center rounded-[7px] border border-[#7A5C3A]/45 bg-[#FDFCF9] p-0.5 text-[12px] font-medium"
            >
              <button
                type="button"
                onClick={() => onSelectLanguage('en')}
                aria-pressed={lang === 'en'}
                className={`px-2.5 py-1 rounded-[5px] transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#7A5C3A] text-[#FDFCF9]'
                    : 'text-[#6B6256] hover:text-[#1E1C18]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onSelectLanguage('ar')}
                aria-pressed={lang === 'ar'}
                className={`px-2.5 py-1 rounded-[5px] transition-colors cursor-pointer ${
                  lang === 'ar'
                    ? 'bg-[#7A5C3A] text-[#FDFCF9]'
                    : 'text-[#6B6256] hover:text-[#1E1C18]'
                }`}
              >
                عربي
              </button>
            </div>
          </div>

          {/* Portrait + Name & Summary Identity Row */}
          <div className="flex flex-col md:flex-row md:items-center gap-6 sm:gap-8">
            <div className="flex items-center md:items-start gap-5 sm:gap-7">
              <div className="w-[92px] h-[92px] sm:w-[132px] sm:h-[132px] md:w-[152px] md:h-[152px] rounded-[10px] overflow-hidden bg-[#FDFCF9] border border-[#E7DCD3] shadow-[0_4px_16px_rgba(60,45,30,0.05)] shrink-0">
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
                  className={`font-serif-display font-medium text-[#1E1C18] ${
                    lang === 'en'
                      ? 'text-[30px] sm:text-[40px] leading-[1.06] tracking-[-0.015em]'
                      : 'text-[28px] sm:text-[36px] leading-[1.2] tracking-normal'
                  }`}
                >
                  {content.meta.brandName}
                </h1>
                <p
                  className={`mt-1.5 text-[11.5px] sm:text-[12.5px] font-semibold text-[#7A5C3A] ${
                    lang === 'en' ? 'uppercase tracking-[0.2em]' : 'tracking-normal'
                  }`}
                >
                  {content.meta.brandRole}
                </p>
                <div className="w-10 h-[2px] bg-[#7A5C3A] mt-3.5" aria-hidden="true" />
              </div>
            </div>

            {/* Right Column: Name (Desktop) & Concise Career Summary */}
            <div className="flex-1 min-w-0">
              <div className="hidden md:block">
                <h1
                  className={`font-serif-display font-medium text-[#1E1C18] ${
                    lang === 'en'
                      ? 'text-[46px] lg:text-[52px] leading-[1.06] tracking-[-0.015em]'
                      : 'text-[42px] lg:text-[48px] leading-[1.18] tracking-normal'
                  }`}
                >
                  {content.meta.brandName}
                </h1>
                <p
                  className={`mt-2 text-[12.5px] font-semibold text-[#7A5C3A] ${
                    lang === 'en' ? 'uppercase tracking-[0.22em]' : 'tracking-normal'
                  }`}
                >
                  {content.meta.brandRole}
                </p>
                <div className="w-11 h-[2px] bg-[#7A5C3A] my-4" aria-hidden="true" />
              </div>

              <p className="max-w-[700px] text-[14.5px] sm:text-[15.5px] leading-[1.68] text-[#6B6256]">
                {content.hero.subtitle}
              </p>
            </div>
          </div>
        </div>

        {/* Verified Engineering Numbers Stat Bar (Soft Warm Beige #F0ECE4 with Dark Text) */}
        <div className="border-t border-[#E7DCD3] bg-[#F0ECE4]">
          <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x rtl:md:divide-x-reverse divide-[#E7DCD3]">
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
                  <div className="font-serif-display text-[26px] sm:text-[30px] font-semibold leading-none text-[#1E1C18]">
                    <span className="ltr-isolate inline-block">
                      {metric.numericValue}
                      <span className="text-[#7A5C3A]">{metric.suffix}</span>
                    </span>
                  </div>
                  <div className="mt-1.5 text-[12.5px] sm:text-[13px] text-[#6B6256] leading-snug">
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
