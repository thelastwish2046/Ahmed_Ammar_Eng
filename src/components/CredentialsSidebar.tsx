import {
  CalendarCheck2,
  Car,
  GraduationCap,
  Languages,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  User,
} from 'lucide-react';
import type { CvContent, Language } from '../data/cvData';
import { useReveal } from '../hooks/useReveal';

interface CredentialsSidebarProps {
  content: CvContent;
  lang: Language;
}

export function CredentialsSidebar({ content, lang }: CredentialsSidebarProps) {
  const { ref, visible } = useReveal<HTMLElement>(false);

  const getPersonalIcon = (idx: number) => {
    if (idx === 0) return CalendarCheck2;
    if (idx === 1) return Car;
    if (idx === 2) return MapPin;
    return User;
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
            <div className="w-11 h-[1.5px] bg-[#7A5C3A] mb-3" aria-hidden="true" />
            <h2
              className={`font-serif-display font-medium text-[#1E1C18] ${
                lang === 'en'
                  ? 'text-[28px] sm:text-[34px] leading-[1.15] tracking-[-0.01em]'
                  : 'text-[26px] sm:text-[32px] leading-[1.25] tracking-normal'
              }`}
            >
              {content.sidebar.skillsTitle}
            </h2>

            {/* Site & Structural Capabilities (Soft warm beige #F0ECE4 pills with dark #1E1C18 text) */}
            <p
              className={`mt-5 text-[11px] font-semibold text-[#7A5C3A] ${
                lang === 'en' ? 'uppercase tracking-[0.14em]' : 'tracking-normal'
              }`}
            >
              {content.sidebar.technicalSkillsTitle}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2.5">
              {content.sidebar.technicalSkills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center rounded-full bg-[#F0ECE4] border border-[#E7DCD3] px-3.5 py-1.5 text-[13px] sm:text-[13.5px] font-medium text-[#1E1C18] transition-colors hover:bg-[#E7E0D4]"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Engineering Software */}
            <p
              className={`mt-6 text-[11px] font-semibold text-[#7A5C3A] ${
                lang === 'en' ? 'uppercase tracking-[0.14em]' : 'tracking-normal'
              }`}
            >
              {content.sidebar.softwareTitle}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2.5">
              {content.sidebar.softwareTools.map((tool) => (
                <span
                  key={tool}
                  className="inline-flex items-center rounded-full bg-[#F0ECE4] border border-[#E7DCD3] px-3.5 py-1.5 text-[13px] sm:text-[13.5px] font-semibold text-[#1E1C18] ltr-isolate"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Education Card (#F4EFE8 with #E2D5C7 border and subtle warm shadow) */}
          <div className="print-avoid-break rounded-[10px] bg-[#F4EFE8] border border-[#E2D5C7] shadow-[0_4px_16px_rgba(60,45,30,0.06)] p-5">
            <div className="flex items-center gap-2 text-[#7A5C3A] mb-2">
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
                <h3 className="text-[16px] font-semibold text-[#1E1C18]">
                  {content.sidebar.degree}
                </h3>
                <p className="mt-0.5 text-[13.5px] text-[#6B6256]">
                  {content.sidebar.university}
                </p>
              </div>
              <span className="font-mono-tech ltr-isolate text-[12.5px] text-[#6B6256]">
                {content.sidebar.gradYears}
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Direct Contact (Phone, WhatsApp, LinkedIn, Email) + Availability & Languages */}
        <div className="lg:col-span-5">
          <div className="print-avoid-break rounded-[10px] bg-[#F4EFE8] border border-[#E2D5C7] shadow-[0_4px_16px_rgba(60,45,30,0.06)] p-5 sm:p-6 space-y-5">
            {/* Direct Contact Quick Links */}
            <div className="no-print pb-4 border-b border-[#E2D5C7]">
              <p
                className={`text-[11px] font-semibold text-[#7A5C3A] mb-3 ${
                  lang === 'en' ? 'uppercase tracking-[0.14em]' : 'tracking-normal'
                }`}
              >
                {lang === 'ar' ? 'التواصل المباشر' : 'Direct Contact'}
              </p>
              <div className="space-y-2.5">
                <a
                  href={content.hero.phoneHref}
                  className="flex items-center gap-2.5 text-[13.5px] font-medium text-[#1E1C18] hover:text-[#7A5C3A] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#7A5C3A] shrink-0" />
                  <span className="font-mono-tech ltr-isolate">{content.hero.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${content.hero.email}`}
                  className="flex items-center gap-2.5 text-[13.5px] font-medium text-[#1E1C18] hover:text-[#7A5C3A] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#7A5C3A] shrink-0" />
                  <span className="font-mono-tech ltr-isolate text-[13px]">{content.hero.email}</span>
                </a>

                <div className="pt-1 flex flex-wrap gap-2">
                  {/* Primary CTA: Solid Bronze #7A5C3A with Cream Text */}
                  <a
                    href={content.hero.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-[7px] bg-[#7A5C3A] hover:bg-[#654B2E] text-[#FDFCF9] px-3.5 py-1.5 text-[12.5px] font-medium transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{content.hero.whatsappLabel}</span>
                  </a>
                  {/* Secondary CTA: Outlined with Bronze Border */}
                  <a
                    href={content.hero.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-[7px] bg-transparent hover:bg-[#EAE2D6] text-[#7A5C3A] border border-[#7A5C3A] px-3.5 py-1.5 text-[12.5px] font-medium transition-colors"
                  >
                    <Linkedin className="w-3.5 h-3.5 text-[#7A5C3A] shrink-0" />
                    <span>{content.hero.linkedinLabel}</span>
                  </a>
                </div>
              </div>
            </div>

            <div>
              <p
                className={`text-[11px] font-semibold text-[#7A5C3A] mb-3.5 ${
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
                      <Icon className="w-4 h-4 mt-0.5 text-[#7A5C3A] shrink-0" />
                      <div className="min-w-0">
                        <dt className="text-[11.5px] text-[#6B6256] leading-tight">
                          {item.label}
                        </dt>
                        <dd
                          className={`mt-0.5 text-[13.5px] font-medium leading-snug ${
                            item.accent ? 'text-[#7A5C3A]' : 'text-[#1E1C18]'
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

            <div className="pt-4 border-t border-[#E2D5C7]">
              <div className="flex items-center gap-2 text-[#7A5C3A] mb-2.5">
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
                    className="rounded-[7px] bg-[#EAE2D6] border border-[#DDD0C0] px-3 py-2"
                  >
                    <div className="text-[13.5px] font-semibold text-[#1E1C18]">
                      {item.name}
                    </div>
                    <div className="text-[12px] text-[#6B6256]">{item.level}</div>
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
