import React, { useState, useRef, useEffect } from 'react';
import { ArrowRight, Check, Copy, ExternalLink, ShieldAlert } from 'lucide-react';
import { PageId } from '../types';
import { CONTACT_DETAILS } from '../data/seoData';

interface PaymentsPageProps {
  onNavigate: (page: PageId) => void;
}

interface AccountField {
  id: string;
  label: string;
  value: string;
  isMono?: boolean;
}

const GREY_LOGO_URL = 'https://i.postimg.cc/k4Vd7NJG/Grey-Logo.jpg';

// Grey USD account fields
const ROUTING_NUMBER = '101019644';
const ACCOUNT_TYPE = 'Checking';
const BANK_ADDRESS = '1801 Main st, Kansas city, Mo 64108';

const USD_ACCOUNT_FIELDS: AccountField[] = [
  {
    id: 'account-name',
    label: 'Account name',
    value: 'Precious ayobami ayofe',
  },
  {
    id: 'account-number',
    label: 'Account number',
    value: '210049157195',
    isMono: true,
  },
  {
    id: 'bank-name',
    label: 'Bank name',
    value: 'Lead',
  },
  ...(ROUTING_NUMBER
    ? [
        {
          id: 'routing-number',
          label: 'Routing number',
          value: ROUTING_NUMBER,
          isMono: true,
        },
      ]
    : []),
  ...(ACCOUNT_TYPE
    ? [
        {
          id: 'account-type',
          label: 'Account type',
          value: ACCOUNT_TYPE,
        },
      ]
    : []),
  ...(BANK_ADDRESS
    ? [
        {
          id: 'bank-address',
          label: 'Bank address',
          value: BANK_ADDRESS,
        },
      ]
    : []),
];

export const PaymentsPage: React.FC<PaymentsPageProps> = ({ onNavigate }) => {
  const [copiedFieldId, setCopiedFieldId] = useState<string | null>(null);
  const [logoError, setLogoError] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async (fieldId: string, value: string) => {
    let copied = false;

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(value);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = value;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        textarea.style.pointerEvents = 'none';
        document.body.appendChild(textarea);
        textarea.select();
        copied = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        copied = false;
      }
    }

    if (copied) {
      setCopiedFieldId(fieldId);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedFieldId(null);
      }, 2000);
    }
  };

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

      {/* b) PAY WITH GREY CARD (USD PAYMENTS) */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto mb-14">
        <div className="bg-[#141414] border border-[#2A2A2A] rounded-2xl p-6 sm:p-8 shadow-xl">
          <div className="flex items-center justify-between gap-4 pb-6 mb-6 border-b border-[#2A2A2A]">
            <div className="flex items-center gap-3.5">
              {!logoError && (
                <div className="w-11 h-11 rounded-lg overflow-hidden border border-[#2A2A2A] bg-[#0A0A0A] shrink-0 flex items-center justify-center">
                  <img
                    src={GREY_LOGO_URL}
                    alt="Grey logo"
                    width={44}
                    height={44}
                    onError={() => setLogoError(true)}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div>
                <h2 className="text-2xl sm:text-3xl font-heading font-semibold text-[var(--white)]">
                  Pay with Grey
                </h2>
                <p className="text-sm text-[var(--muted)] mt-0.5">
                  USD account
                </p>
              </div>
            </div>
          </div>

          <dl className="divide-y divide-[#2A2A2A]">
            {USD_ACCOUNT_FIELDS.map((field) => {
              const isCopied = copiedFieldId === field.id;
              return (
                <div
                  key={field.id}
                  className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <dt className="text-sm text-[var(--muted)] shrink-0">
                    {field.label}
                  </dt>
                  <dd className="flex items-center justify-between sm:justify-end gap-3 min-w-0">
                    <span
                      className={`text-sm sm:text-base text-[var(--white)] font-medium break-words sm:text-right ${
                        field.isMono
                          ? "font-[ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,'Liberation_Mono','Courier_New',monospace] tabular-nums tracking-wide"
                          : ''
                      }`}
                    >
                      {field.value}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(field.id, field.value)}
                      aria-label={isCopied ? `${field.label} copied` : `Copy ${field.label}`}
                      className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[38px] px-4 py-2 rounded-lg bg-[#C9A227] hover:bg-[#E2C25A] text-[#0A0A0A] font-semibold text-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#C9A227] focus-visible:outline-offset-2 cursor-pointer shrink-0 motion-reduce:transition-none"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-4 h-4 shrink-0" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 shrink-0" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </section>

      {/* c) HOW IT WORKS */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto mb-12">
        <h2 className="text-2xl sm:text-3xl font-heading font-semibold text-[var(--white)] mb-6">
          How it works
        </h2>
        <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <li className="bg-[#141414] border border-[#2A2A2A] rounded-xl p-5 flex items-start gap-4">
            <span className="w-8 h-8 rounded-lg bg-[#0A0A0A] border border-[#2A2A2A] text-[#C9A227] font-heading font-semibold text-sm flex items-center justify-center shrink-0 tabular-nums">
              1
            </span>
            <p className="text-sm sm:text-base text-[var(--white)] leading-relaxed pt-0.5">
              Agree your project and quote with Jewels.
            </p>
          </li>

          <li className="bg-[#141414] border border-[#2A2A2A] rounded-xl p-5 flex items-start gap-4">
            <span className="w-8 h-8 rounded-lg bg-[#0A0A0A] border border-[#2A2A2A] text-[#C9A227] font-heading font-semibold text-sm flex items-center justify-center shrink-0 tabular-nums">
              2
            </span>
            <p className="text-sm sm:text-base text-[var(--white)] leading-relaxed pt-0.5">
              Send payment in US dollars (USD) to the details above.
            </p>
          </li>

          <li className="bg-[#141414] border border-[#2A2A2A] rounded-xl p-5 flex items-start gap-4">
            <span className="w-8 h-8 rounded-lg bg-[#0A0A0A] border border-[#2A2A2A] text-[#C9A227] font-heading font-semibold text-sm flex items-center justify-center shrink-0 tabular-nums">
              3
            </span>
            <p className="text-sm sm:text-base text-[var(--white)] leading-relaxed pt-0.5">
              Use your name or invoice number as the payment reference.
            </p>
          </li>

          <li className="bg-[#141414] border border-[#2A2A2A] rounded-xl p-5 flex items-start gap-4">
            <span className="w-8 h-8 rounded-lg bg-[#0A0A0A] border border-[#2A2A2A] text-[#C9A227] font-heading font-semibold text-sm flex items-center justify-center shrink-0 tabular-nums">
              4
            </span>
            <p className="text-sm sm:text-base text-[var(--white)] leading-relaxed pt-0.5">
              Send your payment receipt to Jewels on{' '}
              <a
                href={CONTACT_DETAILS.WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Send payment receipt to Jewels on WhatsApp (opens in a new tab)"
                className="inline-flex items-center gap-1 text-[#C9A227] hover:text-[#E2C25A] underline underline-offset-4 font-medium focus-visible:outline-2 focus-visible:outline-[#C9A227] focus-visible:outline-offset-2 rounded"
              >
                <span>WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>{' '}
              or email (
              <a
                href={`mailto:${CONTACT_DETAILS.EMAIL}`}
                className="text-[#C9A227] hover:text-[#E2C25A] underline underline-offset-4 font-medium break-all focus-visible:outline-2 focus-visible:outline-[#C9A227] focus-visible:outline-offset-2 rounded"
              >
                {CONTACT_DETAILS.EMAIL}
              </a>
              ) so we can confirm it.
            </p>
          </li>
        </ol>
      </section>

      {/* d) SHORT NOTICE */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto mb-10">
        <div
          role="note"
          className="bg-[#141414] border border-[#2A2A2A] rounded-xl p-5 sm:p-6 flex items-center gap-3.5"
        >
          <ShieldAlert className="w-5 h-5 text-[#C9A227] shrink-0" />
          <p className="text-sm sm:text-base text-[var(--white)] leading-relaxed">
            Please confirm the amount with Jewels before you pay.
          </p>
        </div>
      </section>

      {/* e) MARKETPLACE ALTERNATIVE */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto mb-20">
        <div className="bg-[#141414] border border-[#2A2A2A] rounded-xl p-5 sm:p-6">
          <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
            Prefer to hire through a marketplace? Contact Jewels on{' '}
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
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-7 py-3.5 rounded-lg bg-[#C9A227] hover:bg-[#E2C25A] text-[#0A0A0A] font-semibold text-sm tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#C9A227] focus-visible:outline-offset-2 cursor-pointer motion-safe:transition-colors"
          >
            <span>Request an SEO Consultation</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </section>
    </div>
  );
};
