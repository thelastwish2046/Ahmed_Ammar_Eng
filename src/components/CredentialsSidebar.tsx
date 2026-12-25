import { useState } from 'react';
import {
  CalendarCheck2,
  Car,
  ChevronDown,
  GraduationCap,
  Languages,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import type { CvContent, Language } from '../data/cvData';
import { useReveal } from '../hooks/useReveal';

interface CredentialsSidebarProps {
  content: CvContent;
  lang: Language;
}

export function CredentialsSidebar({ content, lang }: CredentialsSidebarProps) {
  const { ref, visible } = useReveal<HTMLElement>(false);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});

  const toggleGroup = (id: string) => {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const getPersonalIcon = (idx: number) => {
    if (idx === 0) return CalendarCheck2;
    if (idx === 1) return Car;
    return MapPin;
  };

  return (
    <section
      id="skills"
      ref={ref}
      className={`reveal-item ${visible ? 'is-visible' : ''} max-w-[1160px] mx-auto px-5 sm:px-8 pt-2 pb-14 sm:pb-16`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Core Skills & Engineering Software + Education */}
        <div className="lg:col-span-7 space-y-7">
          <div className="print-avoid-break">
            <div
              className="w-11 h-[1.5px] bg-[#7A5C3A] dark:bg-[#C9A574] mb-3"
              aria-hidden="true"
            />
            <h2
              className={`font-serif-display font-medium text-[#1E1C18] dark:text-[#F5F1EA] ${
                lang === 'en'
                  ? 'text-[28px] sm:text-[34px] leading-[1.15] tracking-[-0.01em]'
                  : 'text-[26px] sm:text-[32px] leading-[1.25] tracking-normal'
              }`}
            >
              {content.sidebar.skillsTitle}
            </h2>

            {/* Grouped Skill Cards: collapsible on phones (<sm), always open 2x2 grid on sm+ */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 items-stretch">
              {content.sidebar.skillGroups.map((group) => {
                const isOpen = !!openGroups[group.id];
                const panelId = `skill-panel-${group.id}`;
                return (
                  <div
                    key={group.id}
                    className="print-avoid-break rounded-[10px] bg-[#F4EFE8] dark:bg-[#0B0A09] border border-[#E2D5C7] dark:border-[#231F1B] border-t-[3px] border-t-[#7A5C3A] dark:border-t-[#C9A574] shadow-[0_4px_16px_rgba(60,45,30,0.06)] dark:shadow-[0_8px_28px_rgba(0,0,0,0.65)] px-5 sm:pt-4 sm:pb-2 flex flex-col"
                  >
                    {/* Mobile Interactive Header Button (<sm) */}
                    <button
                      type="button"
                      onClick={() => toggleGroup(group.id)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="sm:hidden w-full py-3.5 flex items-center justify-between gap-3 text-start cursor-pointer touch-manipulation select-none"
                    >
                      <span className="text-[14.5px] font-semibold text-[#7A5C3A] dark:text-[#C9A574]">
                        {group.title}
                      </span>
                      <span className="inline-flex items-center gap-2 shrink-0">
                        <span className="font-mono-tech ltr-isolate text-[11.5px] text-[#6B6256] dark:text-[#A89F91]">
                          {group.items.length}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#7A5C3A] dark:text-[#C9A574] transition-transform duration-150 ease-out ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </span>
                    </button>

                    {/* Desktop/Tablet Static Header (sm+) */}
                    <h3 className="hidden sm:block text-[14.5px] font-semibold text-[#7A5C3A] dark:text-[#C9A574] pb-3 border-b border-[#E2D5C7] dark:border-[#231F1B]">
                      {group.title}
                    </h3>

                    {/* Collapsible List on Mobile, Always Open on sm+ & Print */}
                    <div
                      id={panelId}
                      className={`grid transition-[grid-template-rows] duration-150 ease-out sm:grid-rows-[1fr] print:grid-rows-[1fr] ${
                        isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                      }`}
                    >
                      <div
                        className={`overflow-hidden transition-opacity duration-100 ease-out sm:opacity-100 print:opacity-100 ${
                          isOpen ? 'opacity-100' : 'opacity-0'
                        }`}
                      >
                        <ul className="divide-y divide-[#E2D5C7] dark:divide-[#231F1B] border-t border-[#E2D5C7] dark:border-[#231F1B] sm:border-t-0 pb-1.5 sm:pb-0">
                          {group.items.map((item) => {
                            const isLatinTool = /^[A-Za-z0-9\s.&()-]+$/.test(item);
                            return (
                              <li
                                key={item}
                                className="py-2.5 text-[13.5px] font-medium text-[#1E1C18] dark:text-[#F5F1EA] leading-snug"
                              >
                                <span
                                  className={
                                    isLatinTool && lang === 'ar'
                                      ? 'ltr-isolate inline-block'
                                      : undefined
                                  }
                                >
                                  {item}
                                </span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Education Card */}
          <div className="print-avoid-break rounded-[10px] bg-[#F4EFE8] dark:bg-[#0B0A09] border border-[#E2D5C7] dark:border-[#231F1B] shadow-[0_4px_16px_rgba(60,45,30,0.06)] dark:shadow-[0_8px_28px_rgba(0,0,0,0.65)] p-5">
            <div className="flex items-center gap-2 text-[#7A5C3A] dark:text-[#C9A574] mb-2">
              <GraduationCap className="w-4 h-4 shrink-0" />
              <p
                className={`text-[11px] font-semibold ${
                  lang === 'en' ? 'uppercase tracking-[0.14em]' : 'tracking-normal'
                }`}
              >
                {content.sidebar.educationTitle}
              </p>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h3 className="text-[16px] font-semibold text-[#1E1C18] dark:text-[#F5F1EA]">
                  {content.sidebar.degree}
                </h3>
                <p className="mt-0.5 text-[13.5px] text-[#6B6256] dark:text-[#A89F91]">
                  {content.sidebar.university}
                </p>
              </div>
              <span className="font-mono-tech ltr-isolate text-[12.5px] text-[#6B6256] dark:text-[#A89F91]">
                {content.sidebar.gradYears}
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Direct Contact + Availability & Languages */}
        <div className="lg:col-span-5">
          <div className="print-avoid-break rounded-[10px] bg-[#F4EFE8] dark:bg-[#0B0A09] border border-[#E2D5C7] dark:border-[#231F1B] shadow-[0_4px_16px_rgba(60,45,30,0.06)] dark:shadow-[0_8px_28px_rgba(0,0,0,0.65)] p-5 sm:p-6 space-y-5">
            {/* Direct Contact Quick Links */}
            <div className="no-print pb-4 border-b border-[#E2D5C7] dark:border-[#231F1B]">
              <p
                className={`text-[11px] font-semibold text-[#7A5C3A] dark:text-[#C9A574] mb-3 ${
                  lang === 'en' ? 'uppercase tracking-[0.14em]' : 'tracking-normal'
                }`}
              >
                {lang === 'ar' ? 'التواصل المباشر' : 'Direct Contact'}
              </p>
              <div className="space-y-2.5">
                <a
                  href={content.hero.phoneHref}
                  className="flex items-center gap-2.5 text-[13.5px] font-medium text-[#1E1C18] dark:text-[#F5F1EA] hover:text-[#7A5C3A] dark:hover:text-[#C9A574] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#7A5C3A] dark:text-[#C9A574] shrink-0" />
                  <span className="font-mono-tech ltr-isolate">{content.hero.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${content.hero.email}`}
                  className="flex items-center gap-2.5 text-[13.5px] font-medium text-[#1E1C18] dark:text-[#F5F1EA] hover:text-[#7A5C3A] dark:hover:text-[#C9A574] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#7A5C3A] dark:text-[#C9A574] shrink-0" />
                  <span className="font-mono-tech ltr-isolate text-[13px]">
                    {content.hero.email}
                  </span>
                </a>

                <div className="pt-1 flex flex-wrap gap-2">
                  {/* Primary CTA */}
                  <a
                    href={content.hero.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-[7px] bg-[#7A5C3A] hover:bg-[#654B2E] dark:bg-[#B8925F] dark:hover:bg-[#C9A574] text-[#FDFCF9] dark:text-[#0B0A09] px-3.5 py-1.5 text-[12.5px] font-medium dark:font-semibold transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{content.hero.whatsappLabel}</span>
                  </a>
                  {/* Secondary Outlined CTA */}
                  <a
                    href={content.hero.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-[7px] bg-transparent hover:bg-[#EAE2D6] dark:hover:bg-[#141210] text-[#7A5C3A] dark:text-[#DFC197] border border-[#7A5C3A] dark:border-[#C9A574]/70 px-3.5 py-1.5 text-[12.5px] font-medium transition-colors"
                  >
                    <Linkedin className="w-3.5 h-3.5 text-[#7A5C3A] dark:text-[#C9A574] shrink-0" />
                    <span>{content.hero.linkedinLabel}</span>
                  </a>
                </div>
              </div>
            </div>

            <div>
              <p
                className={`text-[11px] font-semibold text-[#7A5C3A] dark:text-[#C9A574] mb-3.5 ${
                  lang === 'en' ? 'uppercase tracking-[0.14em]' : 'tracking-normal'
                }`}
              >
                {content.sidebar.personalTitle}
              </p>
              <dl className="space-y-3.5">
                {content.sidebar.personalDetails.map((item, idx) => {
                  const Icon = getPersonalIcon(idx);
                  return (
                    <div key={item.label} className="flex items-start gap-2.5">
                      <Icon className="w-4 h-4 mt-0.5 text-[#7A5C3A] dark:text-[#C9A574] shrink-0" />
                      <div className="min-w-0">
                        <dt className="text-[11.5px] text-[#6B6256] dark:text-[#A89F91] leading-tight">
                          {item.label}
                        </dt>
                        <dd
                          className={`mt-0.5 text-[13.5px] font-medium leading-snug ${
                            item.accent
                              ? 'text-[#7A5C3A] dark:text-[#C9A574]'
                              : 'text-[#1E1C18] dark:text-[#F5F1EA]'
                          }`}
                        >
                          {item.value}
                        </dd>
                      </div>
                    </div>
                  );
                })}
              </dl>
            </div>

            <div className="pt-4 border-t border-[#E2D5C7] dark:border-[#231F1B]">
              <div className="flex items-center gap-2 text-[#7A5C3A] dark:text-[#C9A574] mb-2.5">
                <Languages className="w-4 h-4 shrink-0" />
                <p
                  className={`text-[11px] font-semibold ${
                    lang === 'en' ? 'uppercase tracking-[0.14em]' : 'tracking-normal'
                  }`}
                >
                  {content.sidebar.languagesTitle}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {content.sidebar.languages.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-[7px] bg-[#EAE2D6] dark:bg-[#141210] border border-[#DDD0C0] dark:border-[#2A241E] px-3 py-2"
                  >
                    <div className="text-[13.5px] font-semibold text-[#1E1C18] dark:text-[#F5F1EA]">
                      {item.name}
                    </div>
                    <div className="text-[12px] text-[#6B6256] dark:text-[#A89F91]">
                      {item.level}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
