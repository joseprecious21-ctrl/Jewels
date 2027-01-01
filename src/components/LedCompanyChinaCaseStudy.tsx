import React, { useState, useRef } from 'react';
import { ArrowRight, Image as ImageIcon, Maximize2 } from 'lucide-react';
import { PageId } from '../types';
import { LED_COMPANY_CHINA_REPORT } from '../data/seoData';

interface LedCompanyChinaCaseStudyProps {
  onNavigate: (page: PageId, extraId?: string) => void;
  onOpenLightbox: (
    imageUrl: string,
    imageAlt: string,
    title: string,
    trigger: HTMLElement | null
  ) => void;
  isActive?: boolean;
}

const KEY_FIGURES = [
  { metric: 'Total clicks', value: '1.01M' },
  { metric: 'Total impressions', value: '24.5M' },
  { metric: 'Average CTR', value: '4.1%' },
  { metric: 'Average position', value: '7.5' },
];

export const LedCompanyChinaCaseStudy: React.FC<LedCompanyChinaCaseStudyProps> = ({
  onNavigate,
  onOpenLightbox,
  isActive = false,
}) => {
  const [imageError, setImageError] = useState(false);
  const triggerRef = useRef<HTMLDivElement | null>(null);

  const { imageUrl, imageAlt } = LED_COMPANY_CHINA_REPORT;
  const hasImage = Boolean(imageUrl) && !imageError;

  return (
    <article
      id="led-company-china"
      tabIndex={-1}
      className={`p-6 sm:p-10 lg:p-12 rounded-2xl bg-[var(--card)] border transition-all duration-300 motion-reduce:transition-none ${
        isActive
          ? 'border-[var(--gold)] ring-2 ring-[var(--gold)]/40 shadow-xl shadow-[var(--gold)]/10'
          : 'border-[var(--line)] hover:border-[var(--gold)]/50'
      }`}
    >
      {/* Heading & Category Tag */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-[var(--line)]">
        <div>
          <span className="text-sm font-sans text-[var(--gold)] block mb-1">
            China · Google Search Console
          </span>
          <h2 className="text-2xl sm:text-3xl font-heading font-medium text-[var(--white)]">
            LED Company (China): Google Search Console Results
          </h2>
        </div>
        <span className="px-3 py-1 rounded text-sm font-sans font-medium bg-[var(--gold)]/10 border border-[var(--gold)] text-[var(--gold)] w-fit shrink-0">
          Rankings
        </span>
      </div>

      {/* Short Overview */}
      <div className="py-6 border-b border-[var(--line)]">
        <p className="text-base text-[var(--white)] font-light leading-relaxed max-w-4xl">
          Google Search Console performance recorded for an LED company based in China.
        </p>
      </div>

      {/* Key Figures Table */}
      <div className="py-6 border-b border-[var(--line)]">
        <h3 className="text-sm uppercase tracking-wider text-[var(--gold)] mb-4 font-medium">
          Key Figures
        </h3>

        <div className="overflow-x-auto rounded-xl border border-[var(--line)] bg-[#0A0A0A]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[var(--line)] bg-[#141414]">
                <th
                  scope="col"
                  className="py-3.5 px-4 sm:px-6 text-sm font-heading font-semibold text-[var(--white)]"
                >
                  Metric
                </th>
                <th
                  scope="col"
                  className="py-3.5 px-4 sm:px-6 text-sm font-heading font-semibold text-[#C9A227] bg-[#C9A227]/10 text-right"
                >
                  Recorded Figure
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line)] text-sm sm:text-base">
              {KEY_FIGURES.map((row) => (
                <tr
                  key={row.metric}
                  className="hover:bg-[#141414]/60 transition-colors motion-reduce:transition-none"
                >
                  <td className="py-3.5 px-4 sm:px-6 font-medium text-[var(--white)]">
                    {row.metric}
                  </td>
                  <td className="py-3.5 px-4 sm:px-6 font-semibold text-[#C9A227] bg-[#C9A227]/5 text-right tabular-nums">
                    {row.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Screenshot Proof */}
      <div className="pt-8 pb-4">
        <h3 className="text-sm uppercase tracking-wider text-[var(--gold)] mb-4 font-medium">
          Google Search Console Screenshot
        </h3>

        <div className="rounded-xl border border-[#C9A227]/70 bg-[#0A0A0A] p-4 sm:p-6 max-w-md mx-auto sm:mx-0">
          <div
            ref={triggerRef}
            tabIndex={hasImage ? 0 : -1}
            role={hasImage ? 'button' : undefined}
            aria-label={hasImage ? 'View LED company Google Search Console screenshot in lightbox' : undefined}
            onClick={(e) => {
              if (hasImage) {
                onOpenLightbox(
                  imageUrl,
                  imageAlt,
                  'LED Company (China) — Google Search Console',
                  e.currentTarget as HTMLElement
                );
              }
            }}
            onKeyDown={(e) => {
              if ((e.key === 'Enter' || e.key === ' ') && hasImage) {
                e.preventDefault();
                onOpenLightbox(
                  imageUrl,
                  imageAlt,
                  'LED Company (China) — Google Search Console',
                  e.currentTarget as HTMLElement
                );
              }
            }}
            className={`relative rounded-lg bg-white overflow-hidden flex items-center justify-center border border-[#2A2A2A] ${
              hasImage
                ? 'group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227]'
                : 'min-h-[140px] bg-[#141414]'
            }`}
          >
            {hasImage ? (
              <img
                src={imageUrl}
                alt={imageAlt}
                width={180}
                height={101}
                loading="lazy"
                onError={() => setImageError(true)}
                className="w-full max-w-[320px] h-auto object-contain select-none"
              />
            ) : (
              <div className="flex flex-col items-center justify-center text-[#C9A227] p-6 text-center">
                <ImageIcon className="w-8 h-8 mb-2 opacity-80" />
                <span className="font-sans text-sm font-semibold">Screenshot unavailable</span>
              </div>
            )}

            {hasImage && (
              <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 motion-reduce:transition-none bg-black/85 text-[var(--gold)] text-sm font-sans px-2.5 py-1 rounded border border-[#C9A227]/40 flex items-center gap-1 backdrop-blur-sm pointer-events-none">
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Enlarge</span>
              </div>
            )}
          </div>

          {hasImage && (
            <div className="pt-3 mt-3 border-t border-[var(--line)] flex items-center justify-between gap-2">
              <span className="text-sm text-[var(--muted)]">Google Search Console</span>
              <button
                type="button"
                onClick={(e) =>
                  onOpenLightbox(
                    imageUrl,
                    imageAlt,
                    'LED Company (China) — Google Search Console',
                    e.currentTarget
                  )
                }
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--gold)] hover:text-[var(--gold-hover)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227] rounded shrink-0"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>View full image</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* CTA */}
      <div className="mt-6 pt-6 border-t border-[var(--line)]">
        <div className="p-6 sm:p-8 rounded-xl bg-[var(--ink)] border border-[var(--line)] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h3 className="text-lg font-heading font-medium text-[var(--white)] mb-1">
              Want to discuss your search visibility goals?
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-lg bg-[#C9A227] hover:bg-[#E2C25A] text-[#0A0A0A] font-semibold text-sm tracking-wide transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227] shrink-0"
          >
            <span>Request an SEO Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
};
