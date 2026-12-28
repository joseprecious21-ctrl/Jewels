import React from 'react';
import { ArrowRight, CheckCircle2, TrendingUp } from 'lucide-react';
import { PageId } from '../types';

interface CulturePerformanceCaseStudyProps {
  onNavigate: (page: PageId, extraId?: string) => void;
  isActive?: boolean;
}

const PERFORMANCE_HIGHLIGHTS = [
  { metric: 'Total Google Search Clicks', value: '178' },
  { metric: 'Total Search Impressions', value: '11,100+' },
  { metric: 'Average CTR', value: '1.6%' },
  { metric: 'Average Search Position', value: '13.1' },
];

const ONGOING_WORK = [
  'Search engine optimization and performance monitoring.',
  'Google Search Console analysis.',
  'Keyword visibility tracking.',
  'On-page SEO improvements.',
  'Search performance evaluation.',
  'Identifying opportunities to improve keyword rankings.',
  'Organic traffic growth strategies.',
];

export const CulturePerformanceCaseStudy: React.FC<CulturePerformanceCaseStudyProps> = ({
  onNavigate,
  isActive = false,
}) => {
  return (
    <article
      id="culture-website-performance"
      tabIndex={-1}
      className={`p-6 sm:p-10 lg:p-12 rounded-2xl bg-[var(--card)] border transition-all duration-300 motion-reduce:transition-none ${
        isActive
          ? 'border-[var(--gold)] ring-2 ring-[var(--gold)]/40 shadow-xl shadow-[var(--gold)]/10'
          : 'border-[var(--line)] hover:border-[var(--gold)]/50'
      }`}
    >
      {/* Heading & Status Badges */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-[var(--line)]">
        <div>
          <span className="text-sm font-sans text-[var(--gold)] block mb-1">
            Culture website performance in the last month
          </span>
          <h2 className="text-2xl sm:text-3xl font-heading font-medium text-[var(--white)]">
            Google Search Visibility &amp; Organic Traffic Growth
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded text-sm font-sans font-semibold bg-[var(--success)]/15 border border-[var(--success)]/50 text-[var(--success)]">
            <span className="w-2 h-2 rounded-full bg-[var(--success)]" aria-hidden="true" />
            Ongoing
          </span>
          <span className="px-3 py-1 rounded text-sm font-sans font-medium bg-[var(--gold)]/10 border border-[var(--gold)] text-[var(--gold)]">
            Google Search Console
          </span>
        </div>
      </div>

      {/* Project Metadata */}
      <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-6 border-b border-[var(--line)]">
        <div className="p-4 rounded-xl bg-[var(--ink)] border border-[var(--line)]">
          <dt className="text-sm font-sans text-[var(--muted)] mb-1">Project</dt>
          <dd className="text-sm font-medium text-[var(--white)]">Ongoing SEO Optimization</dd>
        </div>
        <div className="p-4 rounded-xl bg-[var(--ink)] border border-[var(--line)]">
          <dt className="text-sm font-sans text-[var(--muted)] mb-1">Agency</dt>
          <dd className="text-sm font-medium text-[var(--white)]">Jewels Team Growth</dd>
        </div>
        <div className="p-4 rounded-xl bg-[var(--ink)] border border-[var(--line)]">
          <dt className="text-sm font-sans text-[var(--muted)] mb-1">Platform</dt>
          <dd className="text-sm font-medium text-[var(--google-blue)]">Google Search Console</dd>
        </div>
        <div className="p-4 rounded-xl bg-[var(--ink)] border border-[var(--line)]">
          <dt className="text-sm font-sans text-[var(--muted)] mb-1">Status</dt>
          <dd className="text-sm font-medium text-[var(--success)]">Ongoing</dd>
        </div>
      </dl>

      {/* Project Overview */}
      <div className="py-6 border-b border-[var(--line)] space-y-3">
        <h3 className="text-sm uppercase tracking-wider text-[var(--gold)] font-medium">
          Project Overview
        </h3>
        <p className="text-base text-[var(--white)] font-light leading-relaxed max-w-4xl">
          This project focuses on improving a website&apos;s organic search visibility, strengthening its keyword presence, and attracting more visitors through Google Search.
        </p>
        <p className="text-base text-[var(--muted)] font-light leading-relaxed max-w-4xl">
          Through continuous SEO monitoring, performance analysis, and optimization efforts, the website has started recording encouraging search visibility and organic traffic activity.
        </p>
      </div>

      {/* Performance Highlights */}
      <div className="py-6 border-b border-[var(--line)]">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-4 h-4 text-[var(--gold)]" />
          <h3 className="text-sm uppercase tracking-wider text-[var(--gold)] font-medium">
            Performance Highlights
          </h3>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[var(--line)] bg-[#0A0A0A]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[var(--line)] bg-[#141414]">
                <th
                  scope="col"
                  className="py-3.5 px-4 sm:px-6 text-sm font-heading font-semibold text-[var(--white)]"
                >
                  SEO Metric
                </th>
                <th
                  scope="col"
                  className="py-3.5 px-4 sm:px-6 text-sm font-heading font-semibold text-[#C9A227] bg-[#C9A227]/10 text-right"
                >
                  Recorded Performance
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line)] text-sm sm:text-base">
              {PERFORMANCE_HIGHLIGHTS.map((row) => (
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

      {/* What We Are Working On */}
      <div className="py-6 border-b border-[var(--line)]">
        <h3 className="text-sm uppercase tracking-wider text-[var(--gold)] mb-4 font-medium">
          What We Are Working On
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {ONGOING_WORK.map((item, idx) => {
            const isGsc = item.includes('Google Search Console');
            return (
              <div
                key={idx}
                className="flex items-start gap-2.5 p-3 rounded-lg bg-[var(--ink)] border border-[var(--line)] text-sm text-[var(--white)] font-light"
              >
                <CheckCircle2
                  className={`w-4 h-4 shrink-0 mt-0.5 ${
                    isGsc ? 'text-[var(--google-blue)]' : 'text-[var(--gold)]'
                  }`}
                />
                <span>{item}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Results & Progress */}
      <div className="py-6 border-b border-[var(--line)] space-y-3">
        <h3 className="text-sm uppercase tracking-wider text-[var(--gold)] font-medium">
          Results &amp; Progress
        </h3>
        <p className="text-base text-[var(--white)] font-light leading-relaxed max-w-4xl">
          The website has recorded over 11,100 impressions and 178 clicks from Google Search.
        </p>
        <p className="text-base text-[var(--muted)] font-light leading-relaxed max-w-4xl">
          Its average search position of 13.1 indicates an opportunity to improve keyword rankings and move more search terms towards Google&apos;s first page.
        </p>
        <p className="text-base text-[var(--muted)] font-light leading-relaxed max-w-4xl">
          These results demonstrate encouraging progress in organic search visibility while the optimization project continues.
        </p>
      </div>

      {/* Next Phase & Our Goal */}
      <div className="py-6 space-y-4">
        <h3 className="text-sm uppercase tracking-wider text-[var(--gold)] font-medium">
          Next Phase
        </h3>
        <p className="text-base text-[var(--muted)] font-light leading-relaxed max-w-4xl">
          Our ongoing strategy focuses on improving search rankings, increasing organic click-through rates, expanding keyword visibility, and attracting more relevant visitors.
        </p>
        <div className="p-5 rounded-xl bg-[var(--ink)] border border-[var(--gold)]/40 space-y-2">
          <p className="text-sm sm:text-base text-[var(--white)] leading-relaxed">
            <span className="font-semibold text-[var(--gold)]">Our Goal:</span>{' '}
            Turn search visibility into sustainable organic traffic and meaningful business opportunities.
          </p>
          <p className="text-sm text-[var(--muted)] font-medium">
            Jewels Team Growth | Building Digital Visibility That Drives Growth.
          </p>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-2 pt-6 border-t border-[var(--line)]">
        <div className="p-6 sm:p-8 rounded-xl bg-[var(--ink)] border border-[var(--line)] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h3 className="text-lg font-heading font-medium text-[var(--white)] mb-1">
              Ready to grow your organic search visibility?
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
