import React, { useState, useRef } from 'react';
import { ArrowRight, CheckCircle2, Image as ImageIcon, Maximize2 } from 'lucide-react';
import { PageId } from '../types';
import { WOMEN_RECONNECT_SCREENSHOTS } from '../data/seoData';

interface WomenReconnectCaseStudyProps {
  onNavigate: (page: PageId, extraId?: string) => void;
  onOpenLightbox: (
    imageUrl: string,
    imageAlt: string,
    title: string,
    trigger: HTMLElement | null
  ) => void;
  isActive?: boolean;
}

const METRICS_ROWS = [
  {
    metric: 'Total clicks',
    before: '54',
    after: '78',
    changeNote: '+24 clicks',
  },
  {
    metric: 'Total impressions',
    before: '260',
    after: '295',
  },
  {
    metric: 'Average CTR',
    before: '20.8%',
    after: '26.4%',
  },
  {
    metric: 'Average position',
    before: '8.1',
    after: '7',
  },
];

export const WomenReconnectCaseStudy: React.FC<WomenReconnectCaseStudyProps> = ({
  onNavigate,
  onOpenLightbox,
  isActive = false,
}) => {
  const [beforeError, setBeforeError] = useState(false);
  const [afterError, setAfterError] = useState(false);

  const beforeTriggerRef = useRef<HTMLDivElement | null>(null);
  const afterTriggerRef = useRef<HTMLDivElement | null>(null);

  const { beforeImageUrl, afterImageUrl, beforeAlt, afterAlt } = WOMEN_RECONNECT_SCREENSHOTS;

  const hasBeforeImage = Boolean(beforeImageUrl) && !beforeError;
  const hasAfterImage = Boolean(afterImageUrl) && !afterError;

  return (
    <article
      id="womenreconnect-global"
      tabIndex={-1}
      className={`p-6 sm:p-10 lg:p-12 rounded-2xl bg-[var(--card)] border transition-all duration-300 motion-reduce:transition-none ${
        isActive
          ? 'border-[var(--gold)] ring-2 ring-[var(--gold)]/40 shadow-xl shadow-[var(--gold)]/10'
          : 'border-[var(--line)] hover:border-[var(--gold)]/50'
      }`}
    >
      {/* Heading & Category Tags */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-[var(--line)]">
        <div>
          <span className="text-sm font-sans text-[var(--gold)] block mb-1">
            Canada · SEO optimization · Technical SEO
          </span>
          <h2 className="text-2xl sm:text-3xl font-heading font-medium text-[var(--white)]">
            womenreconnectglobal.com: Google Search Console Results
          </h2>
        </div>
        <span className="px-3 py-1 rounded text-sm font-sans font-medium bg-[var(--gold)]/10 border border-[var(--gold)] text-[var(--gold)] w-fit shrink-0">
          Google Search Console
        </span>
      </div>

      {/* Short Overview */}
      <div className="py-6 border-b border-[var(--line)]">
        <p className="text-base text-[var(--white)] font-light leading-relaxed max-w-4xl">
          SEO optimization for womenreconnectglobal.com, a website based in Canada. The Google Search Console screenshots below show performance before the SEO work and after 6 days of SEO work.
        </p>
      </div>

      {/* Before-and-After Screenshots: Side by side on desktop, stacked on mobile */}
      <div className="pt-8 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Image: Before SEO (Red #EA4335 label) */}
          <div className="rounded-xl border border-[#C9A227] bg-[#141414] p-4 flex flex-col justify-between shadow-lg">
            <div>
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-[var(--line)]">
                <span className="px-2.5 py-1 rounded bg-[#EA4335]/15 border border-[#EA4335] text-[#EA4335] text-sm font-sans font-semibold">
                  Before SEO
                </span>
              </div>

              <div
                ref={beforeTriggerRef}
                tabIndex={hasBeforeImage ? 0 : -1}
                role={hasBeforeImage ? 'button' : undefined}
                aria-label={
                  hasBeforeImage
                    ? 'View full Before SEO Google Search Console screenshot in lightbox'
                    : undefined
                }
                onClick={(e) => {
                  if (hasBeforeImage) {
                    onOpenLightbox(
                      beforeImageUrl,
                      beforeAlt,
                      'womenreconnectglobal.com — Before SEO',
                      e.currentTarget as HTMLElement
                    );
                  }
                }}
                onKeyDown={(e) => {
                  if ((e.key === 'Enter' || e.key === ' ') && hasBeforeImage) {
                    e.preventDefault();
                    onOpenLightbox(
                      beforeImageUrl,
                      beforeAlt,
                      'womenreconnectglobal.com — Before SEO',
                      e.currentTarget as HTMLElement
                    );
                  }
                }}
                className={`relative h-[260px] sm:h-[320px] md:h-[340px] rounded-lg bg-[#0A0A0A] overflow-hidden flex items-center justify-center border border-[#C9A227]/60 ${
                  hasBeforeImage
                    ? 'group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227]'
                    : ''
                }`}
              >
                {hasBeforeImage ? (
                  <img
                    src={beforeImageUrl}
                    alt={beforeAlt}
                    width={1200}
                    height={675}
                    loading="lazy"
                    onError={() => setBeforeError(true)}
                    className="max-h-full max-w-full w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:transform-none select-none"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-[#141414] text-[#C9A227] p-6 text-center">
                    <ImageIcon className="w-10 h-10 mb-2 opacity-80" />
                    <span className="font-sans text-sm font-semibold">Screenshot coming soon</span>
                  </div>
                )}

                {hasBeforeImage && (
                  <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 motion-reduce:transition-none bg-black/85 text-[var(--gold)] text-sm font-sans px-2.5 py-1 rounded border border-[#C9A227]/40 flex items-center gap-1 backdrop-blur-sm pointer-events-none">
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Click to enlarge</span>
                  </div>
                )}
              </div>
            </div>

            {hasBeforeImage && (
              <div className="pt-3 mt-3 border-t border-[var(--line)] flex items-center justify-between">
                <button
                  type="button"
                  onClick={(e) =>
                    onOpenLightbox(
                      beforeImageUrl,
                      beforeAlt,
                      'womenreconnectglobal.com — Before SEO',
                      e.currentTarget
                    )
                  }
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--gold)] hover:text-[var(--gold-hover)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227] rounded"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>View full image</span>
                </button>
              </div>
            )}
          </div>

          {/* Right Image: After 6 days of SEO (Green #34A853 label) */}
          <div className="rounded-xl border border-[#C9A227] bg-[#141414] p-4 flex flex-col justify-between shadow-lg">
            <div>
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-[var(--line)]">
                <span className="px-2.5 py-1 rounded bg-[#34A853]/15 border border-[#34A853] text-[#34A853] text-sm font-sans font-semibold">
                  After 6 days of SEO
                </span>
                <span className="text-sm font-sans text-[#34A853] font-medium flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  6 Days Later
                </span>
              </div>

              <div
                ref={afterTriggerRef}
                tabIndex={hasAfterImage ? 0 : -1}
                role={hasAfterImage ? 'button' : undefined}
                aria-label={
                  hasAfterImage
                    ? 'View full After 6 days of SEO Google Search Console screenshot in lightbox'
                    : undefined
                }
                onClick={(e) => {
                  if (hasAfterImage) {
                    onOpenLightbox(
                      afterImageUrl,
                      afterAlt,
                      'womenreconnectglobal.com — After 6 days of SEO',
                      e.currentTarget as HTMLElement
                    );
                  }
                }}
                onKeyDown={(e) => {
                  if ((e.key === 'Enter' || e.key === ' ') && hasAfterImage) {
                    e.preventDefault();
                    onOpenLightbox(
                      afterImageUrl,
                      afterAlt,
                      'womenreconnectglobal.com — After 6 days of SEO',
                      e.currentTarget as HTMLElement
                    );
                  }
                }}
                className={`relative h-[260px] sm:h-[320px] md:h-[340px] rounded-lg bg-[#0A0A0A] overflow-hidden flex items-center justify-center border border-[#C9A227]/60 ${
                  hasAfterImage
                    ? 'group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227]'
                    : ''
                }`}
              >
                {hasAfterImage ? (
                  <img
                    src={afterImageUrl}
                    alt={afterAlt}
                    width={1200}
                    height={675}
                    loading="lazy"
                    onError={() => setAfterError(true)}
                    className="max-h-full max-w-full w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:transform-none select-none"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-[#141414] text-[#C9A227] p-6 text-center">
                    <ImageIcon className="w-10 h-10 mb-2 opacity-80" />
                    <span className="font-sans text-sm font-semibold">Screenshot coming soon</span>
                  </div>
                )}

                {hasAfterImage && (
                  <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 motion-reduce:transition-none bg-black/85 text-[var(--gold)] text-sm font-sans px-2.5 py-1 rounded border border-[#C9A227]/40 flex items-center gap-1 backdrop-blur-sm pointer-events-none">
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Click to enlarge</span>
                  </div>
                )}
              </div>
            </div>

            {hasAfterImage && (
              <div className="pt-3 mt-3 border-t border-[var(--line)] flex items-center justify-between">
                <button
                  type="button"
                  onClick={(e) =>
                    onOpenLightbox(
                      afterImageUrl,
                      afterAlt,
                      'womenreconnectglobal.com — After 6 days of SEO',
                      e.currentTarget
                    )
                  }
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--gold)] hover:text-[var(--gold-hover)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227] rounded"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>View full image</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Figures Comparison Table */}
      <div className="pb-6">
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
                  className="py-3.5 px-4 sm:px-6 text-sm font-heading font-semibold text-[var(--muted)]"
                >
                  Before
                </th>
                <th
                  scope="col"
                  className="py-3.5 px-4 sm:px-6 text-sm font-heading font-semibold text-[#C9A227] bg-[#C9A227]/10"
                >
                  After
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line)] text-sm sm:text-base">
              {METRICS_ROWS.map((row) => (
                <tr key={row.metric} className="hover:bg-[#141414]/60 transition-colors motion-reduce:transition-none">
                  <td className="py-3.5 px-4 sm:px-6 font-medium text-[var(--white)]">
                    {row.metric}
                  </td>
                  <td className="py-3.5 px-4 sm:px-6 text-[var(--muted)] tabular-nums">
                    {row.before}
                  </td>
                  <td className="py-3.5 px-4 sm:px-6 font-semibold text-[#C9A227] bg-[#C9A227]/5 tabular-nums">
                    <span>{row.after}</span>
                    {row.changeNote && (
                      <span className="ml-2.5 text-sm font-medium text-[var(--white)]">
                        ({row.changeNote})
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-sm text-[var(--muted)] leading-relaxed">
          Figures are taken from Google Search Console screenshots. Results vary by website, industry and competition, and no results are guaranteed.
        </p>
      </div>

      {/* CTA at the end of the Case Study */}
      <div className="mt-4 pt-6 border-t border-[var(--line)]">
        <div className="p-6 sm:p-8 rounded-xl bg-[var(--ink)] border border-[var(--line)] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h3 className="text-lg font-heading font-medium text-[var(--white)] mb-1">
              Want to see similar progress for your website?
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
