import React from 'react';
import { ArrowRight, ExternalLink, Mail, ShieldAlert } from 'lucide-react';
import { PageId } from '../types';
import { CONTACT_DETAILS } from '../data/seoData';
import { BrandIcon } from '../components/BrandIcon';

interface PaymentsPageProps {
  onNavigate: (page: PageId) => void;
}

const PREFILLED_GREY_MESSAGE =
  'Hello Jewels, I would like to pay for my agreed SEO project. Please send the Grey payment details.';

const WHATSAPP_GREY_URL = `${CONTACT_DETAILS.WHATSAPP_URL}?text=${encodeURIComponent(
  PREFILLED_GREY_MESSAGE
)}`;

const EMAIL_GREY_URL = `mailto:${CONTACT_DETAILS.EMAIL}?subject=${encodeURIComponent(
  'Grey payment details for agreed SEO project'
)}&body=${encodeURIComponent(PREFILLED_GREY_MESSAGE)}`;

const HOW_IT_WORKS_STEPS = [
  {
    number: '1',
    text: 'Agree your project and quote with Jewels.',
  },
  {
    number: '2',
    text: 'Request the Grey payment details using the button above.',
  },
  {
    number: '3',
    text: 'Send payment in the agreed currency and amount.',
  },
  {
    number: '4',
    text: 'Send your payment receipt so we can confirm it.',
  },
];

export const PaymentsPage: React.FC<PaymentsPageProps> = ({ onNavigate }) => {
  return (
    <div className="pt-28 sm:pt-36 min-h-screen bg-[#0A0A0A] text-[var(--white)]">
      {/* a) HERO */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto mb-12 text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-medium tracking-tight text-[var(--white)] mb-5 text-balance">
          Payments
        </h1>
        <p className="text-base sm:text-lg text-[var(--muted)] max-w-xl mx-auto leading-relaxed font-normal">
          Already agreed a quote with Jewels? Here is how to pay.
        </p>
      </section>

      {/* b) PAY WITH GREY CARD */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto mb-14">
        <div className="bg-[#141414] border border-[#2A2A2A] rounded-2xl p-6 sm:p-10 shadow-xl">
          <h2 className="text-2xl sm:text-3xl font-heading font-semibold text-[var(--white)] mb-3">
            Pay with Grey
          </h2>
          <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed mb-7">
            Contact Jewels directly to receive Grey payment details for your agreed project quote.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <a
              href={WHATSAPP_GREY_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Request Grey payment details via WhatsApp (opens in a new tab)"
              className="inline-flex items-center justify-center gap-2.5 min-h-[44px] px-7 py-3.5 rounded-lg bg-[#C9A227] hover:bg-[#E2C25A] text-[#0A0A0A] font-semibold text-sm tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#C9A227] focus-visible:outline-offset-2 motion-safe:active:scale-[0.98] whitespace-nowrap"
            >
              <BrandIcon brand="whatsapp" size={18} variant="currentColor" className="shrink-0" />
              <span>Request Grey payment details</span>
              <ExternalLink className="w-4 h-4 shrink-0" />
            </a>

            <a
              href={EMAIL_GREY_URL}
              aria-label={`Request Grey payment details via email at ${CONTACT_DETAILS.EMAIL}`}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3.5 rounded-lg bg-[#0A0A0A] hover:bg-[#1E1E1E] border border-[#2A2A2A] hover:border-[#C9A227] text-[var(--white)] hover:text-[#C9A227] font-medium text-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#C9A227] focus-visible:outline-offset-2"
            >
              <Mail className="w-4 h-4 text-[#C9A227] shrink-0" />
              <span>Email ({CONTACT_DETAILS.EMAIL})</span>
            </a>
          </div>
        </div>
      </section>

      {/* c) HOW IT WORKS */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto mb-12">
        <h2 className="text-2xl sm:text-3xl font-heading font-semibold text-[var(--white)] mb-6">
          How it works
        </h2>
        <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <li
              key={step.number}
              className="bg-[#141414] border border-[#2A2A2A] rounded-xl p-5 flex items-start gap-4"
            >
              <span className="w-8 h-8 rounded-lg bg-[#0A0A0A] border border-[#2A2A2A] text-[#C9A227] font-heading font-semibold text-sm flex items-center justify-center shrink-0 tabular-nums">
                {step.number}
              </span>
              <p className="text-sm sm:text-base text-[var(--white)] leading-relaxed pt-0.5">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* d) NOTICE */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto mb-10">
        <div
          role="note"
          className="bg-[#141414] border border-[#2A2A2A] rounded-xl p-5 sm:p-6 flex items-start gap-3.5"
        >
          <ShieldAlert className="w-5 h-5 text-[#C9A227] shrink-0 mt-0.5" />
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            Payments are for agreed quotes only. Jewels will only send payment details directly to you. Please do not pay to any account details you did not receive directly from us.
          </p>
        </div>
      </section>

      {/* e) OTHER WAYS TO PAY */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto mb-20">
        <div className="bg-[#141414] border border-[#2A2A2A] rounded-xl p-5 sm:p-6">
          <h2 className="text-lg font-heading font-semibold text-[var(--white)] mb-2">
            Other ways to pay
          </h2>
          <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
            Prefer to hire through a marketplace? You can also contact Jewels on{' '}
            <button
              type="button"
              onClick={() => onNavigate('freelance-profiles')}
              className="text-[#C9A227] hover:text-[#E2C25A] underline underline-offset-4 font-medium cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C9A227] focus-visible:outline-offset-2 rounded"
            >
              Fiverr
            </button>
            ,{' '}
            <button
              type="button"
              onClick={() => onNavigate('freelance-profiles')}
              className="text-[#C9A227] hover:text-[#E2C25A] underline underline-offset-4 font-medium cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C9A227] focus-visible:outline-offset-2 rounded"
            >
              Upwork
            </button>{' '}
            or{' '}
            <button
              type="button"
              onClick={() => onNavigate('freelance-profiles')}
              className="text-[#C9A227] hover:text-[#E2C25A] underline underline-offset-4 font-medium cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C9A227] focus-visible:outline-offset-2 rounded"
            >
              Osdire
            </button>
            .
          </p>
        </div>
      </section>

      {/* f) CTA BAND */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-[#2A2A2A] bg-[#0A0A0A] text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-heading font-medium text-[var(--white)] mb-4 text-balance">
            Need a quote before you pay?
          </h2>
          <p className="text-sm sm:text-base text-[var(--muted)] max-w-xl mx-auto mb-7 leading-relaxed">
            Discuss your SEO goals with Jewels and agree your project scope first.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-7 py-3.5 rounded-lg bg-[#C9A227] hover:bg-[#E2C25A] text-[#0A0A0A] font-semibold text-sm tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#C9A227] focus-visible:outline-offset-2 cursor-pointer motion-safe:active:scale-[0.98]"
          >
            <span>Request an SEO Consultation</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </section>
    </div>
  );
};
