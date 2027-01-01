import React, { useState, useRef } from 'react';
import { ArrowRight, CheckCircle2, Image as ImageIcon, Maximize2 } from 'lucide-react';
import { PageId } from '../types';
import { PERFUME_BRAND_SHOPIFY_REPORT } from '../data/seoData';

interface PerfumeBrandShopifyCaseStudyProps {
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
  { metric: 'Total Sales', value: '€ 25.175', highlight: true },
  { metric: 'Blended Spend', value: '€ 7.223' },
  { metric: 'Blended ROAS', value: '3,49' },
  { metric: 'Net Profit', value: '€ 8.517', highlight: true },
  { metric: 'Net Margin', value: '33,78 %' },
];

const BRAND_OWNER_BENEFITS = [
  {
    label: 'Strong sales volume:',
    text: 'Recording € 25.175 in total sales between 11 and 28 December 2026 shows active customer demand for the perfume brand during the period.',
  },
  {
    label: 'Positive return on spend:',
    text: 'With a blended ROAS of 3,49 on € 7.223 in blended spend, sales generated well above the amount spent.',
  },
  {
    label: 'Healthy net profit:',
    text: 'The store retained € 8.517 in net profit across the reported period.',
  },
  {
    label: 'Solid net margin:',
    text: 'A 33,78 % net margin gives the brand owner meaningful room to reinvest in stock, marketing, and long-term growth.',
  },
  {
    label: 'Clear visibility for planning:',
    text: 'Seeing sales, spend, ROAS, profit, and margin together makes it easier to evaluate performance and decide where to focus next.',
  },
];

export const PerfumeBrandShopifyCaseStudy: React.FC<PerfumeBrandShopifyCaseStudyProps> = ({
  onNavigate,
  onOpenLightbox,
  isActive = false,
}) => {
  const [imageError, setImageError] = useState(false);
  const triggerRef = useRef<HTMLDivElement | null>(null);

  const { imageUrl, imageAlt, period } = PERFUME_BRAND_SHOPIFY_REPORT;
  const hasImage = Boolean(imageUrl) && !imageError;

  return (
    <article
      id="perfume-brand-shopify"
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
            Perfume Brand · Shopify · {period}
          </span>
          <h2 className="text-2xl sm:text-3xl font-heading font-medium text-[var(--white)]">
            Perfume Brand — Shopify Sales Report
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
                  <td className="py-3.5 px-4 sm:px-6 font-medium text-[var(--white)]">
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

      {/* What these results give the brand owner */}
      <div className="py-6 border-b border-[var(--line)]">
        <div className="rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] p-5 sm:p-7 space-y-4">
          <h3 className="text-lg sm:text-xl font-heading font-semibold text-[var(--white)]">
            What these results mean for the brand owner
          </h3>
          <p className="text-sm sm:text-base text-[var(--white)] font-light leading-relaxed max-w-3xl">
            This Shopify dashboard captures sales and profitability performance for a perfume brand from 11 December to 28 December 2026.
          </p>
          <ul className="space-y-3">
            {BRAND_OWNER_BENEFITS.map((point) => (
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

      {/* Screenshot Proof */}
      <div className="pt-8 pb-4">
        <h3 className="text-sm uppercase tracking-wider text-[var(--gold)] mb-4 font-medium">
          Proof of Results
        </h3>

        <div className="rounded-xl border border-[#C9A227]/70 bg-[#0A0A0A] p-3 sm:p-4">
          <div
            ref={triggerRef}
            tabIndex={hasImage ? 0 : -1}
            role={hasImage ? 'button' : undefined}
            aria-label={hasImage ? 'View perfume brand Shopify sales screenshot in lightbox' : undefined}
            onClick={(e) => {
              if (hasImage) {
                onOpenLightbox(
                  imageUrl,
                  imageAlt,
                  'Perfume Brand — Shopify Sales Report (Dec 11 – Dec 28, 2026)',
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
                  'Perfume Brand — Shopify Sales Report (Dec 11 – Dec 28, 2026)',
                  e.currentTarget as HTMLElement
                );
              }
            }}
            className={`relative rounded-lg bg-white overflow-hidden flex items-center justify-center border border-[#2A2A2A] ${
              hasImage
                ? 'group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227]'
                : 'min-h-[220px] bg-[#141414]'
            }`}
          >
            {hasImage ? (
              <img
                src={imageUrl}
                alt={imageAlt}
                width={1280}
                height={632}
                loading="lazy"
                onError={() => setImageError(true)}
                className="w-full h-auto object-contain select-none"
              />
            ) : (
              <div className="flex flex-col items-center justify-center text-[#C9A227] p-6 text-center">
                <ImageIcon className="w-8 h-8 mb-2 opacity-80" />
                <span className="font-sans text-sm font-semibold">Screenshot unavailable</span>
              </div>
            )}

            {hasImage && (
              <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 motion-reduce:transition-none bg-black/85 text-[var(--gold)] text-sm font-sans px-2.5 py-1 rounded border border-[#C9A227]/40 flex items-center gap-1 backdrop-blur-sm pointer-events-none">
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Click to enlarge</span>
              </div>
            )}
          </div>

          {hasImage && (
            <div className="pt-3 mt-3 border-t border-[var(--line)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="text-sm text-[var(--muted)]">Shopify Dashboard · {period}</span>
              <button
                type="button"
                onClick={(e) =>
                  onOpenLightbox(
                    imageUrl,
                    imageAlt,
                    'Perfume Brand — Shopify Sales Report (Dec 11 – Dec 28, 2026)',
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
              Want clearer visibility into your store&apos;s performance?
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
