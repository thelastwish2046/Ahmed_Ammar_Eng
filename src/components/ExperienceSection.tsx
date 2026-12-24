import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  Images,
  MapPin,
  X,
} from 'lucide-react';
import type { CvContent, Language } from '../data/cvData';
import { useReveal } from '../hooks/useReveal';

interface ExperienceSectionProps {
  content: CvContent;
  lang: Language;
}

export function ExperienceSection({ content, lang }: ExperienceSectionProps) {
  const { ref, visible } = useReveal<HTMLElement>(true);
  const [selectedRoleId, setSelectedRoleId] = useState<string | null>(null);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const selectedRole =
    selectedRoleId !== null
      ? content.experience.roles.find((r) => r.id === selectedRoleId) ?? null
      : null;

  const gallery = selectedRole?.gallery ?? [];
  const safePhotoIdx = gallery.length > 0 ? activePhotoIdx % gallery.length : 0;
  const activePhoto = gallery[safePhotoIdx] ?? null;

  const openRole = (roleId: string) => {
    setSelectedRoleId(roleId);
    setActivePhotoIdx(0);
  };

  const closeRole = () => {
    setSelectedRoleId(null);
    setActivePhotoIdx(0);
  };

  const stepPhoto = (delta: number) => {
    if (gallery.length <= 1) return;
    setActivePhotoIdx((prev) => (prev + delta + gallery.length) % gallery.length);
  };

  useEffect(() => {
    if (!selectedRole) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeRole();
      } else if (e.key === 'ArrowRight' && gallery.length > 1) {
        setActivePhotoIdx((prev) => (prev + (lang === 'ar' ? -1 : 1) + gallery.length) % gallery.length);
      } else if (e.key === 'ArrowLeft' && gallery.length > 1) {
        setActivePhotoIdx((prev) => (prev + (lang === 'ar' ? 1 : -1) + gallery.length) % gallery.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedRole, gallery.length, lang]);

  return (
    <section
      id="experience"
      ref={ref}
      className={`reveal-item ${visible ? 'is-visible' : ''} max-w-[1160px] mx-auto px-5 sm:px-8 pt-10 pb-12 sm:pt-12 sm:pb-14`}
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <div className="w-11 h-[1.5px] bg-[#7A5C3A] mb-3" aria-hidden="true" />
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h2
              className={`font-serif-display font-medium text-[#1E1C18] ${
                lang === 'en'
                  ? 'text-[28px] sm:text-[34px] leading-[1.15] tracking-[-0.01em]'
                  : 'text-[26px] sm:text-[32px] leading-[1.25] tracking-normal'
              }`}
            >
              {content.experience.sectionTitle}
            </h2>
            <span className="font-mono-tech ltr-isolate text-[12.5px] text-[#6B6256]">
              {content.experience.periodRange}
            </span>
          </div>
        </div>
        <p className="no-print text-[13.5px] text-[#6B6256]">
          {content.experience.sectionSubtitle}
        </p>
      </div>

      {/* All 5 Work Experience Roles as Warm Linen #F4EFE8 Cards with Subtle Warm Shadow */}
      <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {content.experience.roles.map((role, index) => (
          <button
            key={role.id}
            type="button"
            onClick={() => openRole(role.id)}
            className="print-avoid-break group flex flex-col text-start bg-[#F4EFE8] border border-[#E2D5C7] rounded-[10px] overflow-hidden shadow-[0_4px_16px_rgba(60,45,30,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#7A5C3A]/55 hover:shadow-[0_8px_24px_rgba(60,45,30,0.1)] cursor-pointer focus-visible:ring-2 focus-visible:ring-[#7A5C3A]"
          >
            {/* Clean Top Meta Row */}
            <div className="w-full px-5 pt-4 pb-3 border-b border-[#E2D5C7] flex items-center justify-between gap-2">
              <span
                className={`text-[10.5px] font-semibold text-[#7A5C3A] ${
                  lang === 'en' ? 'uppercase tracking-[0.12em]' : 'tracking-normal'
                }`}
              >
                {role.sector}
              </span>
              <span className="font-mono-tech ltr-isolate text-[11.5px] text-[#6B6256]">
                0{index + 1}
              </span>
            </div>

            {/* Optional Curated Site Photo Preview */}
            {role.coverImage && (
              <div className="no-print relative w-full aspect-[16/9] overflow-hidden border-b border-[#E2D5C7] bg-[#EAE2D6]">
                <img
                  src={role.coverImage}
                  alt={role.coverAlt ?? role.shortTitle}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
                {role.gallery && role.gallery.length > 1 && (
                  <span className="absolute bottom-2.5 end-2.5 inline-flex items-center gap-1.5 rounded-[6px] bg-[#1E1C18]/75 backdrop-blur-[4px] px-2.5 py-1 text-[11px] font-medium text-[#FDFCF9]">
                    <Images className="w-3 h-3 shrink-0" />
                    <span className="font-mono-tech ltr-isolate">{role.gallery.length}</span>
                    <span>{content.experience.photosLabel}</span>
                  </span>
                )}
              </div>
            )}

            {/* Card Body */}
            <div className="p-5 flex-1 flex flex-col w-full">
              <h3
                className={`font-serif-display font-semibold text-[#1E1C18] group-hover:text-[#7A5C3A] transition-colors ${
                  lang === 'en'
                    ? 'text-[19px] sm:text-[20px] leading-[1.25]'
                    : 'text-[18px] sm:text-[19px] leading-[1.35]'
                }`}
              >
                {role.shortTitle}
              </h3>

              <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12.5px] text-[#6B6256]">
                <span className="font-medium text-[#1E1C18]">{role.role}</span>
                <span aria-hidden="true" className="text-[#C8B9AA]">·</span>
                <span>{role.cityLabel}</span>
                <span aria-hidden="true" className="text-[#C8B9AA]">·</span>
                <span className="font-mono-tech ltr-isolate text-[12px] text-[#6B6256]">
                  {role.period}
                </span>
              </div>

              {/* Nested Warm Sand Spec Highlight (#EAE2D6) */}
              <div className="mt-4 rounded-[6px] bg-[#EAE2D6] border-s-2 border-s-[#7A5C3A] px-3 py-2.5">
                <p className="text-[12.5px] font-semibold text-[#1E1C18] leading-snug">
                  {role.keySpec}
                </p>
              </div>

              <p className="mt-3.5 text-[13.5px] leading-[1.6] text-[#6B6256] flex-1">
                {role.summary}
              </p>

              {/* Print-only full bullets */}
              <ul className="hidden print-only mt-2.5 space-y-1 text-[11px] leading-snug text-neutral-800 list-disc ps-4">
                {role.bullets.map((bullet, bIdx) => (
                  <li key={bIdx}>{bullet}</li>
                ))}
              </ul>

              {role.statusNote && (
                <p className="mt-2.5 text-[12px] italic text-[#6B6256]">
                  {role.statusNote}
                </p>
              )}

              <div className="no-print mt-4 pt-3 border-t border-[#E2D5C7] w-full flex items-center justify-between text-[12.5px] font-medium text-[#7A5C3A] group-hover:text-[#654B2E]">
                <span>{content.experience.viewScopeLabel}</span>
                <ArrowIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Interactive Role Technical Scope Modal */}
      {selectedRole &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="role-modal-title"
            className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1E1C18]/40 backdrop-blur-[2px]"
            onClick={closeRole}
          >
            <div
              className={`modal-panel-enter relative w-full ${
                gallery.length > 0 ? 'max-w-[700px]' : 'max-w-[640px]'
              } max-h-[88vh] overflow-y-auto rounded-[12px] bg-[#F4EFE8] border border-[#E2D5C7] shadow-[0_18px_48px_rgba(60,45,30,0.18)]`}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Top Strip */}
              <div className="sticky top-0 z-10 px-6 py-4 bg-[#EAE2D6] border-b border-[#E2D5C7] flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-[#7A5C3A]">
                  <Compass className="w-4 h-4 shrink-0" />
                  <span
                    className={`text-[11px] font-semibold ${
                      lang === 'en' ? 'uppercase tracking-[0.14em]' : 'tracking-normal'
                    }`}
                  >
                    {selectedRole.sector}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={closeRole}
                  aria-label={content.experience.closeModalLabel}
                  className="w-8 h-8 rounded-[7px] bg-[#F4EFE8] hover:bg-[#FFFFFF] text-[#7A5C3A] border border-[#7A5C3A]/45 inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-7">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-[#6B6256]">
                  <span className="inline-flex items-center gap-1 text-[#7A5C3A] font-medium">
                    <MapPin className="w-3.5 h-3.5" />
                    {selectedRole.cityLabel}
                  </span>
                  <span aria-hidden="true" className="text-[#C8B9AA]">·</span>
                  <span className="font-mono-tech ltr-isolate text-[12.5px]">
                    {selectedRole.period}
                  </span>
                  <span aria-hidden="true" className="text-[#C8B9AA]">·</span>
                  <span className="font-medium text-[#1E1C18]">{selectedRole.role}</span>
                </div>

                <h3
                  id="role-modal-title"
                  className="mt-2 font-serif-display text-[23px] sm:text-[26px] font-semibold leading-snug text-[#1E1C18]"
                >
                  {selectedRole.shortTitle}
                </h3>

                <p className="mt-1 text-[13.5px] text-[#6B6256]">
                  {selectedRole.organization}
                </p>

                {/* Key Technical Spec Highlight */}
                <div className="mt-5 rounded-[8px] bg-[#EAE2D6] border-s-2 border-s-[#7A5C3A] px-4 py-3">
                  <p
                    className={`text-[10.5px] font-semibold text-[#7A5C3A] mb-1 ${
                      lang === 'en' ? 'uppercase tracking-[0.12em]' : 'tracking-normal'
                    }`}
                  >
                    {content.experience.specLabel}
                  </p>
                  <p className="text-[13.5px] font-semibold text-[#1E1C18]">
                    {selectedRole.keySpec}
                  </p>
                </div>

                {/* Curated Interactive Site Photography Gallery */}
                {activePhoto && (
                  <div className="mt-5">
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <div className="flex items-center gap-1.5 text-[#7A5C3A]">
                        <Images className="w-3.5 h-3.5 shrink-0" />
                        <p
                          className={`text-[11px] font-semibold ${
                            lang === 'en' ? 'uppercase tracking-[0.14em]' : 'tracking-normal'
                          }`}
                        >
                          {content.experience.galleryHeading}
                        </p>
                      </div>
                      {gallery.length > 1 && (
                        <span className="font-mono-tech ltr-isolate text-[12px] text-[#6B6256]">
                          {safePhotoIdx + 1} / {gallery.length}
                        </span>
                      )}
                    </div>

                    {/* Main Stage */}
                    <div className="relative rounded-[9px] overflow-hidden border border-[#E2D5C7] bg-[#EAE2D6]">
                      <div className="relative aspect-[16/10] w-full overflow-hidden">
                        <img
                          key={activePhoto.src}
                          src={activePhoto.src}
                          alt={activePhoto.alt}
                          className="w-full h-full object-cover object-center"
                        />

                        {gallery.length > 1 && (
                          <>
                            <button
                              type="button"
                              onClick={() => stepPhoto(-1)}
                              aria-label={content.experience.prevPhotoLabel}
                              className="absolute top-1/2 -translate-y-1/2 start-3 w-8 h-8 rounded-[7px] bg-[#F4EFE8]/90 hover:bg-[#FFFFFF] text-[#7A5C3A] border border-[#7A5C3A]/40 shadow-sm inline-flex items-center justify-center transition-colors cursor-pointer"
                            >
                              {lang === 'ar' ? (
                                <ChevronRight className="w-4 h-4" />
                              ) : (
                                <ChevronLeft className="w-4 h-4" />
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => stepPhoto(1)}
                              aria-label={content.experience.nextPhotoLabel}
                              className="absolute top-1/2 -translate-y-1/2 end-3 w-8 h-8 rounded-[7px] bg-[#F4EFE8]/90 hover:bg-[#FFFFFF] text-[#7A5C3A] border border-[#7A5C3A]/40 shadow-sm inline-flex items-center justify-center transition-colors cursor-pointer"
                            >
                              {lang === 'ar' ? (
                                <ChevronLeft className="w-4 h-4" />
                              ) : (
                                <ChevronRight className="w-4 h-4" />
                              )}
                            </button>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Thumbnail Selector */}
                    {gallery.length > 1 && (
                      <div
                        className={`mt-2.5 grid grid-cols-3 gap-2 ${
                          gallery.length <= 4
                            ? 'sm:grid-cols-4'
                            : gallery.length === 5
                              ? 'sm:grid-cols-5'
                              : 'sm:grid-cols-6'
                        }`}
                      >
                        {gallery.map((photo, pIdx) => {
                          const isActive = pIdx === safePhotoIdx;
                          return (
                            <button
                              key={photo.src}
                              type="button"
                              onClick={() => setActivePhotoIdx(pIdx)}
                              aria-label={`${pIdx + 1} / ${gallery.length}`}
                              aria-pressed={isActive}
                              className={`relative aspect-[16/10] rounded-[6px] overflow-hidden border transition-all cursor-pointer ${
                                isActive
                                  ? 'border-[#7A5C3A] ring-2 ring-[#7A5C3A]/50 opacity-100'
                                  : 'border-[#E2D5C7] opacity-70 hover:opacity-100'
                              }`}
                            >
                              <img
                                src={photo.src}
                                alt={photo.alt}
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover object-center"
                              />
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                {/* Scope Highlights */}
                <div className="mt-5">
                  <p
                    className={`text-[11px] font-semibold text-[#7A5C3A] mb-2 ${
                      lang === 'en' ? 'uppercase tracking-[0.14em]' : 'tracking-normal'
                    }`}
                  >
                    {content.experience.scopeHeading}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedRole.scopeHighlights.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center rounded-full bg-[#EAE2D6] border border-[#DDD0C0] px-3 py-1 text-[12.5px] font-medium text-[#1E1C18]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Verified Site Responsibilities */}
                <div className="mt-5 pt-5 border-t border-[#E2D5C7]">
                  <p
                    className={`text-[11px] font-semibold text-[#7A5C3A] mb-3 ${
                      lang === 'en' ? 'uppercase tracking-[0.14em]' : 'tracking-normal'
                    }`}
                  >
                    {content.experience.responsibilitiesHeading}
                  </p>
                  <ul className="space-y-2.5">
                    {selectedRole.bullets.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-[14px] leading-[1.6] text-[#1E1C18]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-[#7A5C3A] shrink-0"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {selectedRole.statusNote && (
                  <p className="mt-4 pt-3.5 border-t border-[#E2D5C7] text-[13px] italic text-[#6B6256]">
                    {selectedRole.statusNote}
                  </p>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
