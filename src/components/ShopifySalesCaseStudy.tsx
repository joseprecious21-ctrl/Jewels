import React, { useState, useRef } from 'react';
import { ArrowRight, CheckCircle2, Image as ImageIcon, Maximize2 } from 'lucide-react';
import { PageId } from '../types';
import { SHOPIFY_SALES_REPORT } from '../data/seoData';

interface ShopifySalesCaseStudyProps {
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
  { metric: 'Orders', value: '1,371' },
  { metric: 'Gross sales', value: '₹4,215,311.00' },
  { metric: 'Discounts', value: '-₹7,079.40' },
  { metric: 'Sales reversals', value: '-₹27,632.00' },
  { metric: 'Net sales', value: '₹4,180,599.60', highlight: true },
];

const WHY_IT_MATTERS_POINTS = [
  {
    label: 'Demand:',
    text: '1,371 orders were placed during the period.',
  },
  {
    label: 'Revenue:',
    text: 'The store recorded ₹4,180,599.60 in net sales.',
  },
  {
    label: 'Revenue retained:',
    text: 'Discounts and sales reversals together were under 1% of gross sales.',
  },
  {
    label: 'Clear picture:',
    text: 'Tracking these figures helps a business see how it is performing and plan its next steps.',
  },
];

export const ShopifySalesCaseStudy: React.FC<ShopifySalesCaseStudyProps> = ({
  onNavigate,
  onOpenLightbox,
  isActive = false,
}) => {
  const [imageError, setImageError] = useState(false);
  const triggerRef = useRef<HTMLDivElement | null>(null);

  const { imageUrl, imageAlt, period } = SHOPIFY_SALES_REPORT;
  const hasImage = Boolean(imageUrl) && !imageError;

  return (
    <article
      id="shopify-sales-report"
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
            Shopify analytics · {period}
          </span>
          <h2 className="text-2xl sm:text-3xl font-heading font-medium text-[var(--white)]">
            Shopify Sales Analytics Report
          </h2>
        </div>
        <span className="px-3 py-1 rounded text-sm font-sans font-medium bg-[var(--gold)]/10 border border-[var(--gold)] text-[var(--gold)] w-fit shrink-0">
          Reporting
        </span>
      </div>

      {/* Key Figures */}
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
                  <td
                    className={`py-3.5 px-4 sm:px-6 ${
                      row.highlight ? 'font-semibold text-[var(--white)]' : 'font-medium text-[var(--white)]'
                    }`}
                  >
                    {row.metric}
                  </td>
                  <td
                    className={`py-3.5 px-4 sm:px-6 text-right tabular-nums ${
                      row.highlight
                        ? 'font-semibold text-[#C9A227] bg-[#C9A227]/10'
                        : 'font-medium text-[var(--muted)] bg-[#C9A227]/5'
                    }`}
                  >
                    {row.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Why these results matter */}
      <div className="py-6 border-b border-[var(--line)]">
        <div className="rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] p-5 sm:p-7 space-y-4">
          <h3 className="text-lg sm:text-xl font-heading font-semibold text-[var(--white)]">
            Why these results matter
          </h3>
          <p className="text-sm sm:text-base text-[var(--white)] font-light leading-relaxed max-w-3xl">
            This report shows real sales activity recorded in Shopify from 1 January to 25 December 2026.
          </p>
          <ul className="space-y-3">
            {WHY_IT_MATTERS_POINTS.map((point) => (
              <li
                key={point.label}
                className="flex items-start gap-2.5 text-sm sm:text-base text-[var(--muted)] leading-relaxed"
              >
                <CheckCircle2 className="w-4 h-4 text-[var(--gold)] shrink-0 mt-1" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-[var(--white)]">{point.label}</strong>{' '}
                  {point.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Screenshot Proof of Results */}
      <div className="pt-8 pb-4">
        <h3 className="text-sm uppercase tracking-wider text-[var(--gold)] mb-4 font-medium">
          Proof of Results
        </h3>

        <div className="rounded-xl border border-[#C9A227]/70 bg-[#0A0A0A] p-4 sm:p-6 max-w-sm mx-auto sm:mx-0">
          <div
            ref={triggerRef}
            tabIndex={hasImage ? 0 : -1}
            role={hasImage ? 'button' : undefined}
            aria-label={hasImage ? 'View Shopify analytics screenshot in lightbox' : undefined}
            onClick={(e) => {
              if (hasImage) {
                onOpenLightbox(
                  imageUrl,
                  imageAlt,
                  'Shopify analytics, 1 Jan to 25 Dec 2026',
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
                  'Shopify analytics, 1 Jan to 25 Dec 2026',
                  e.currentTarget as HTMLElement
                );
              }
            }}
            className={`relative rounded-lg bg-white overflow-hidden flex items-center justify-center border border-[#2A2A2A] ${
              hasImage
                ? 'group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227]'
                : 'min-h-[180px] bg-[#141414]'
            }`}
          >
            {hasImage ? (
              <img
                src={imageUrl}
                alt={imageAlt}
                width={180}
                height={180}
                loading="lazy"
                onError={() => setImageError(true)}
                className="w-full max-w-[260px] h-auto object-contain select-none"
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
              <span className="text-sm text-[var(--muted)]">1 Jan to 25 Dec 2026</span>
              <button
                type="button"
                onClick={(e) =>
                  onOpenLightbox(
                    imageUrl,
                    imageAlt,
                    'Shopify analytics, 1 Jan to 25 Dec 2026',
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
              Want to track and review your store performance?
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
