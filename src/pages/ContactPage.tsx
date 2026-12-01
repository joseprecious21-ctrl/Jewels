import React, { useState, useEffect } from 'react';
import { 
  Send, CheckCircle2, AlertCircle, Sparkles, ExternalLink, ArrowRight, Loader2 
} from 'lucide-react';
import { PageId } from '../types';
import { SERVICES, CONTACT_DETAILS } from '../data/seoData';
import { BrandIcon, BrandBadge } from '../components/BrandIcon';

interface ContactPageProps {
  initialServiceId?: string;
  onNavigate: (page: PageId) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ initialServiceId, onNavigate }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    websiteUrl: '',
    serviceOfInterest: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (initialServiceId) {
      const match = SERVICES.find((s) => s.id === initialServiceId);
      if (match) {
        setFormData((prev) => ({ ...prev, serviceOfInterest: match.title }));
      }
    }
  }, [initialServiceId]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required.';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email address.';
    }
    if (!formData.serviceOfInterest) {
      newErrors.serviceOfInterest = 'Please select a service of interest.';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Please describe your search objectives or project scope.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const formElement = e.currentTarget;
      const formDataPayload = new FormData(formElement);

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formDataPayload,
      });

      const result = await response.json();

      if (response.status === 200 && result.success) {
        setIsSubmitted(true);
        resetForm();
      } else {
        setSubmitError(
          'Could not send your enquiry. Please email joseprecious21@gmail.com or use WhatsApp instead.'
        );
      }
    } catch {
      setSubmitError(
        'Could not send your enquiry. Please email joseprecious21@gmail.com or use WhatsApp instead.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      websiteUrl: '',
      serviceOfInterest: '',
      message: '',
    });
    setErrors({});
  };

  const handleSendAnother = () => {
    resetForm();
    setIsSubmitted(false);
    setSubmitError(null);
  };

  return (
    <div className="pt-28 sm:pt-36 min-h-screen bg-[var(--ink)]">
      
      {/* Page Heading & Invite Line (DARK SECTION: #0A0A0A) */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto mb-14 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--card)] border border-[var(--line)] text-sm text-[var(--gold)] mb-6">
          <Sparkles className="w-4 h-4" />
          <span className="tracking-wide uppercase font-medium text-sm">Direct SEO Inquiry</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-medium tracking-tight text-[var(--white)] mb-6">
          Contact Jewels
        </h1>

        <p className="text-base sm:text-lg text-[var(--muted)] max-w-2xl mx-auto leading-relaxed font-light mb-8">
          We invite you to discuss your SEO needs, review your current search visibility, and explore strategic optimization opportunities for your website.
        </p>

        {/* Helpful Banner: Prefer to hire through Fiverr, Upwork, or Osdire? */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[var(--card)] border border-[var(--line)] text-sm text-[var(--muted)] shadow-md">
          <span>Prefer to hire through Fiverr, Upwork, or Osdire?</span>
          <button
            type="button"
            onClick={() => onNavigate('freelance-profiles')}
            className="inline-flex items-center gap-1.5 text-[var(--gold)] hover:text-[var(--gold-hover)] font-medium transition-colors cursor-pointer underline underline-offset-4"
          >
            <span>View our Freelance Profiles</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* Main Grid: Form on Left/Center, Direct Contact Channels on Right */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* PROJECT ENQUIRY FORM CONTAINER (Charcoal #141414, Graphite #2A2A2A border) */}
          <div className="lg:col-span-7 bg-[var(--card)] border border-[var(--line)] rounded-2xl p-8 sm:p-10 shadow-2xl">
            
            {/* Clear Heading above form: "Request an SEO Consultation" */}
            <div className="mb-8 pb-6 border-b border-[var(--line)]">
              <span className="text-sm font-sans uppercase tracking-wider text-[var(--gold)] block mb-1">
                Consultation Proposal
              </span>
              <h2 className="text-2xl sm:text-3xl font-heading font-medium text-[var(--white)]">
                Request an SEO Consultation
              </h2>
              <p className="text-sm text-[var(--muted)] mt-1 font-light">
                All consultations and quotes are tailored to your domain scale and competition.
              </p>
            </div>

            {/* Submission Failure Alert (Red #EA4335) */}
            {submitError && (
              <div 
                role="alert"
                className="mb-6 p-4 rounded-xl bg-red-950/40 border border-[var(--alert)]/50 flex items-start gap-3 text-sm text-red-200 animate-in fade-in"
              >
                <AlertCircle className="w-5 h-5 text-[var(--alert)] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-medium text-[var(--white)]">{submitError}</p>
                  <div className="flex flex-wrap items-center gap-3 pt-2 text-sm">
                    <a 
                      href={`mailto:${CONTACT_DETAILS.EMAIL}`} 
                      className="inline-flex items-center gap-1.5 text-[var(--gold)] underline hover:text-[var(--white)]"
                    >
                      <BrandIcon brand="email" size={14} variant="currentColor" />
                      <span>Email directly ({CONTACT_DETAILS.EMAIL})</span>
                    </a>
                    <span>·</span>
                    <a 
                      href={CONTACT_DETAILS.WHATSAPP_URL} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      aria-label="Chat with Jewels on WhatsApp (opens in a new tab)"
                      className="inline-flex items-center gap-1.5 text-[var(--success)] underline hover:text-[var(--white)]"
                    >
                      <BrandIcon brand="whatsapp" size={14} variant="brand" />
                      <span>Open WhatsApp Chat</span>
                    </a>
                  </div>
                </div>
              </div>
            )}

            {isSubmitted ? (
              <div className="py-12 px-6 text-center bg-[var(--ink)]/60 rounded-xl border border-[var(--line)] animate-in fade-in duration-300">
                <div className="w-14 h-14 rounded-full bg-[var(--success)]/10 border border-[var(--success)]/40 flex items-center justify-center text-[var(--success)] mx-auto mb-4">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-heading font-medium text-[var(--white)] mb-2">
                  Thanks, your enquiry has been sent.
                </h3>
                <p className="text-sm text-[var(--muted)] max-w-md mx-auto leading-relaxed mb-6 font-light">
                  Jewels will get back to you soon to review your website details and discuss your search goals.
                </p>
                <button
                  type="button"
                  onClick={handleSendAnother}
                  className="px-5 py-2.5 rounded-lg bg-[var(--card)] hover:bg-[#1E1E1E] border border-[var(--line)] hover:border-[var(--gold)] text-sm font-sans font-medium text-[var(--white)] transition-all cursor-pointer"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form 
                action="https://api.web3forms.com/submit" 
                method="POST" 
                onSubmit={handleSubmit} 
                noValidate 
                className="space-y-6"
              >
                
                {/* 2. Web3Forms Hidden Access Key */}
                <input 
                  type="hidden" 
                  name="access_key" 
                  value="328096a4-bc44-47c1-967b-7db736f64d3a" 
                />

                {/* 3. Hidden inputs: Subject and From Name */}
                <input 
                  type="hidden" 
                  name="subject" 
                  value="New SEO enquiry from the Jewels website" 
                />
                <input 
                  type="hidden" 
                  name="from_name" 
                  value="Jewels Website" 
                />

                {/* 4. Honeypot anti-spam check (hidden from users) */}
                <input 
                  type="checkbox" 
                  name="botcheck" 
                  tabIndex={-1} 
                  autoComplete="off" 
                  style={{ display: 'none' }} 
                  className="hidden" 
                />
                
                {/* Field 1: Name (required) */}
                <div>
                  <label htmlFor="name" className="block text-sm font-sans uppercase tracking-wider text-[var(--muted)] mb-2">
                    Your Name <span className="text-[var(--gold)]">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Sarah Jenkins"
                    className={`w-full px-4 py-3 rounded-lg bg-[var(--card)] border text-sm text-[var(--white)] placeholder-[var(--muted)] transition-all focus:outline-none focus:border-[var(--gold)] focus:ring-1 focus:ring-[var(--gold)] ${
                      errors.name ? 'border-[var(--alert)] bg-red-950/20' : 'border-[var(--line)]'
                    }`}
                  />
                  {errors.name && (
                    <p className="text-sm text-[var(--alert)] mt-1.5 flex items-center gap-1 font-sans">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                {/* Field 2: Email (required, valid email) */}
                <div>
                  <label htmlFor="email" className="block text-sm font-sans uppercase tracking-wider text-[var(--muted)] mb-2">
                    Email Address <span className="text-[var(--gold)]">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. sarah@yourcompany.com"
                    className={`w-full px-4 py-3 rounded-lg bg-[var(--card)] border text-sm text-[var(--white)] placeholder-[var(--muted)] transition-all focus:outline-none focus:border-[var(--gold)] focus:ring-1 focus:ring-[var(--gold)] ${
                      errors.email ? 'border-[var(--alert)] bg-red-950/20' : 'border-[var(--line)]'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-sm text-[var(--alert)] mt-1.5 flex items-center gap-1 font-sans">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                {/* Field 3: Website URL (optional) */}
                <div>
                  <label htmlFor="website" className="block text-sm font-sans uppercase tracking-wider text-[var(--muted)] mb-2">
                    Website URL <span className="text-[var(--muted)] text-sm font-normal">(Optional)</span>
                  </label>
                  <input
                    type="url"
                    id="website"
                    name="website"
                    value={formData.websiteUrl}
                    onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
                    placeholder="https://yourwebsite.com"
                    className="w-full px-4 py-3 rounded-lg bg-[var(--card)] border border-[var(--line)] text-sm text-[var(--white)] placeholder-[var(--muted)] transition-all focus:outline-none focus:border-[var(--gold)] focus:ring-1 focus:ring-[var(--gold)]"
                  />
                </div>

                {/* Field 4: Service of Interest (Dropdown with all 12 services) */}
                <div>
                  <label htmlFor="service" className="block text-sm font-sans uppercase tracking-wider text-[var(--muted)] mb-2">
                    Service of Interest <span className="text-[var(--gold)]">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="service"
                      name="service"
                      required
                      value={formData.serviceOfInterest}
                      onChange={(e) => setFormData({ ...formData, serviceOfInterest: e.target.value })}
                      className={`w-full px-4 py-3 rounded-lg bg-[var(--card)] border text-sm text-[var(--white)] transition-all focus:outline-none focus:border-[var(--gold)] focus:ring-1 focus:ring-[var(--gold)] appearance-none cursor-pointer ${
                        errors.serviceOfInterest ? 'border-[var(--alert)] bg-red-950/20' : 'border-[var(--line)]'
                      }`}
                    >
                      <option value="" disabled className="bg-[var(--card)] text-[var(--muted)]">
                        Select a specialized service...
                      </option>
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title} className="bg-[var(--card)] text-[var(--white)]">
                          {s.title}
                        </option>
                      ))}
                      <option value="Multiple Integrated Services" className="bg-[var(--card)] text-[var(--white)]">
                        Multiple Integrated Services / Custom Scope
                      </option>
                    </select>
                  </div>
                  {errors.serviceOfInterest && (
                    <p className="text-sm text-[var(--alert)] mt-1.5 flex items-center gap-1 font-sans">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.serviceOfInterest}</span>
                    </p>
                  )}
                </div>

                {/* Field 5: Message (required) */}
                <div>
                  <label htmlFor="message" className="block text-sm font-sans uppercase tracking-wider text-[var(--muted)] mb-2">
                    Project Details & Objectives <span className="text-[var(--gold)]">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your current search status, key objectives, or specific challenges..."
                    className={`w-full px-4 py-3 rounded-lg bg-[var(--card)] border text-sm text-[var(--white)] placeholder-[var(--muted)] transition-all focus:outline-none focus:border-[var(--gold)] focus:ring-1 focus:ring-[var(--gold)] resize-none ${
                      errors.message ? 'border-[var(--alert)] bg-red-950/20' : 'border-[var(--line)]'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-sm text-[var(--alert)] mt-1.5 flex items-center gap-1 font-sans">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {/* Submit button with sending state (Gold button with visible hover to #E2C25A) */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-[var(--gold)] hover:bg-[var(--gold-hover)] text-[var(--ink)] font-semibold text-sm tracking-wide uppercase transition-all duration-200 shadow-xl shadow-[var(--gold)]/15 hover:shadow-[var(--gold)]/30 focus-visible:ring-2 focus-visible:ring-[var(--gold)] cursor-pointer active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-[var(--ink)]" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send enquiry</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>

              </form>
            )}

          </div>

          {/* DIRECT CONTACT CHANNELS & SOCIAL PROFILES */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Founder Profile Card */}
            <div className="bg-[var(--card)] border border-[var(--line)] rounded-2xl p-6 sm:p-7 shadow-xl">
              <div className="flex items-center gap-4 mb-5">
                {/* Profile Photo with Gold Ring */}
                <div className="relative w-16 h-16 sm:w-18 sm:h-18 rounded-2xl p-[2px] bg-[var(--gold)] shrink-0">
                  <div className="w-full h-full rounded-[14px] overflow-hidden bg-[var(--ink)] flex items-center justify-center">
                    <img
                      src={CONTACT_DETAILS.PROFILE_PHOTO}
                      alt="Profile photo of the founder of Jewels, SEO specialist"
                      width={72}
                      height={72}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>

                <div className="min-w-0">
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[var(--success)]/10 border border-[var(--success)]/40 text-sm font-sans text-[var(--success)] mb-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--success)] animate-pulse" />
                    <span>Accepting New Inquiries</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-heading font-medium text-[var(--white)] truncate">
                    Jewels
                  </h3>
                  <p className="text-sm font-sans text-[var(--gold)]">
                    Founder & SEO Specialist
                  </p>
                </div>
              </div>

              <p className="text-sm text-[var(--muted)] font-light leading-relaxed mb-4 pb-4 border-b border-[var(--line)]">
                Direct, one-on-one collaboration. You discuss your website goals directly with Jewels to review organic search visibility, <span className="text-[var(--google-blue)] font-medium">Google Business Profile</span> performance, and technical architecture.
              </p>

              <div className="grid grid-cols-2 gap-2 text-sm font-sans text-[var(--muted)]">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--gold)] shrink-0" />
                  <span>Custom Scoped</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--gold)] shrink-0" />
                  <span>No Junior Handoffs</span>
                </div>
              </div>
            </div>

            {/* Direct contact card */}
            <div className="bg-[var(--card)] border border-[var(--line)] rounded-2xl p-6 sm:p-8 shadow-xl">
              <span className="text-sm font-sans uppercase tracking-wider text-[var(--gold)] block mb-2">
                Fast Response & Verified Profiles
              </span>
              <h3 className="text-xl font-heading font-medium text-[var(--white)] mb-6">
                Direct Communication
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
                {/* WhatsApp Button (Official WhatsApp brand color) */}
                <a
                  href={CONTACT_DETAILS.WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with Jewels on WhatsApp (opens in a new tab)"
                  className="flex items-center justify-between p-4 rounded-xl bg-[var(--ink)] border border-[var(--line)] hover:border-[#25D366] hover:bg-[#1E1E1E] transition-all duration-200 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <BrandBadge brand="whatsapp" badgeSize="lg" />
                    <div className="min-w-0">
                      <div className="text-sm font-sans text-[var(--muted)]">WhatsApp</div>
                      <div className="text-sm font-medium text-[var(--white)] group-hover:text-[#25D366] transition-colors truncate">
                        Direct Chat Link
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[var(--muted)] group-hover:text-[#25D366] transition-colors shrink-0 ml-2" />
                </a>

                {/* Email Link (Official brand email envelope) */}
                <a
                  href={`mailto:${CONTACT_DETAILS.EMAIL}`}
                  aria-label={`Email Jewels directly at ${CONTACT_DETAILS.EMAIL}`}
                  className="flex items-center justify-between p-4 rounded-xl bg-[var(--ink)] border border-[var(--line)] hover:border-[var(--gold)] hover:bg-[#1E1E1E] transition-all duration-200 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <BrandBadge brand="email" badgeSize="lg" />
                    <div className="min-w-0">
                      <div className="text-sm font-sans text-[var(--muted)]">Email</div>
                      <div className="text-sm font-medium text-[var(--white)] group-hover:text-[var(--gold)] transition-colors truncate">
                        {CONTACT_DETAILS.EMAIL}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[var(--muted)] group-hover:text-[var(--white)] transition-colors shrink-0 ml-2" />
                </a>

                {/* TikTok Contact Card */}
                <a
                  href={CONTACT_DETAILS.TIKTOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Jewels on TikTok (opens in a new tab)"
                  className="flex items-center justify-between p-4 rounded-xl bg-[var(--ink)] border border-[var(--line)] hover:border-[var(--gold)] hover:bg-[#1E1E1E] transition-all duration-200 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <BrandBadge brand="tiktok" badgeSize="lg" />
                    <div className="min-w-0">
                      <div className="text-sm font-sans text-[var(--muted)]">TikTok</div>
                      <div className="text-sm font-medium text-[var(--white)] group-hover:text-[var(--gold)] transition-colors truncate">
                        @jewelsteam_1
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[var(--muted)] group-hover:text-[var(--white)] transition-colors shrink-0 ml-2" />
                </a>

                {/* Instagram Contact Card */}
                <a
                  href={CONTACT_DETAILS.INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Jewels on Instagram (opens in a new tab)"
                  className="flex items-center justify-between p-4 rounded-xl bg-[var(--ink)] border border-[var(--line)] hover:border-[#E4405F] hover:bg-[#1E1E1E] transition-all duration-200 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <BrandBadge brand="instagram" badgeSize="lg" />
                    <div className="min-w-0">
                      <div className="text-sm font-sans text-[var(--muted)]">Instagram</div>
                      <div className="text-sm font-medium text-[var(--white)] group-hover:text-[#E4405F] transition-colors truncate">
                        @jewelsteamgrowth_seo_solution
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[var(--muted)] group-hover:text-[var(--white)] transition-colors shrink-0 ml-2" />
                </a>

                {/* LinkedIn Contact Card */}
                <a
                  href={CONTACT_DETAILS.LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Jewels on LinkedIn (opens in a new tab)"
                  className="flex items-center justify-between p-4 rounded-xl bg-[var(--ink)] border border-[var(--line)] hover:border-[#0A66C2] hover:bg-[#1E1E1E] transition-all duration-200 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <BrandBadge brand="linkedin" badgeSize="lg" />
                    <div className="min-w-0">
                      <div className="text-sm font-sans text-[var(--muted)]">LinkedIn</div>
                      <div className="text-sm font-medium text-[var(--white)] group-hover:text-[#0A66C2] transition-colors truncate">
                        Precious Ayofe
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[var(--muted)] group-hover:text-[var(--white)] transition-colors shrink-0 ml-2" />
                </a>

                {/* Clutch Contact Card */}
                <a
                  href={CONTACT_DETAILS.CLUTCH_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View Jewels on Clutch (opens in a new tab)"
                  className="flex items-center justify-between p-4 rounded-xl bg-[var(--ink)] border border-[var(--line)] hover:border-[var(--gold)] hover:bg-[#1E1E1E] transition-all duration-200 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <BrandBadge brand="clutch" badgeSize="lg" />
                    <div className="min-w-0">
                      <div className="text-sm font-sans text-[var(--muted)]">Clutch</div>
                      <div className="text-sm font-medium text-[var(--white)] group-hover:text-[var(--gold)] transition-colors truncate">
                        View the Jewels profile on Clutch
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[var(--muted)] group-hover:text-[var(--white)] transition-colors shrink-0 ml-2" />
                </a>

                {/* Sortlist Contact Card */}
                <a
                  href={CONTACT_DETAILS.SORTLIST_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View Jewels on Sortlist (opens in a new tab)"
                  className="flex items-center justify-between p-4 rounded-xl bg-[var(--ink)] border border-[var(--line)] hover:border-[var(--gold)] hover:bg-[#1E1E1E] transition-all duration-200 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <BrandBadge brand="sortlist" badgeSize="lg" />
                    <div className="min-w-0">
                      <div className="text-sm font-sans text-[var(--muted)]">Sortlist</div>
                      <div className="text-sm font-medium text-[var(--white)] group-hover:text-[var(--gold)] transition-colors truncate">
                        View the Jewels profile on Sortlist
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[var(--muted)] group-hover:text-[var(--white)] transition-colors shrink-0 ml-2" />
                </a>
              </div>
            </div>

            {/* Freelance Platforms Alternative Card */}
            <div className="bg-[var(--card)] border border-[var(--line)] hover:border-[var(--gold)]/50 rounded-2xl p-6 shadow-xl transition-all">
              <span className="text-sm font-sans uppercase tracking-wider text-[var(--gold)] block mb-1">
                Freelance Marketplaces
              </span>
              <h4 className="text-base font-heading font-medium text-[var(--white)] mb-2">
                Prefer to hire through Fiverr, Upwork, or Osdire?
              </h4>
              <p className="text-sm text-[var(--muted)] font-light leading-relaxed mb-4">
                Find our verified freelancer profiles to message, order, and pay through your preferred marketplace platform.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('freelance-profiles')}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--ink)] hover:bg-[#1E1E1E] border border-[var(--line)] hover:border-[var(--gold)] text-sm font-sans font-medium text-[var(--white)] transition-all cursor-pointer"
              >
                <span>View Freelance Profiles</span>
                <ArrowRight className="w-3.5 h-3.5 text-[var(--gold)]" />
              </button>
            </div>

            {/* Payments Link Card */}
            <div className="bg-[var(--card)] border border-[var(--line)] hover:border-[var(--gold)]/50 rounded-2xl p-6 shadow-xl transition-all">
              <span className="text-sm font-sans uppercase tracking-wider text-[var(--gold)] block mb-1">
                Agreed Quotes
              </span>
              <h4 className="text-base font-heading font-medium text-[var(--white)] mb-2">
                Already agreed a quote with Jewels?
              </h4>
              <p className="text-sm text-[var(--muted)] font-light leading-relaxed mb-4">
                See how to pay for your agreed SEO project with Grey or request payment details.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('payments')}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--ink)] hover:bg-[#1E1E1E] border border-[var(--line)] hover:border-[var(--gold)] text-sm font-sans font-medium text-[var(--white)] transition-all cursor-pointer"
              >
                <span>Payments</span>
                <ArrowRight className="w-3.5 h-3.5 text-[var(--gold)]" />
              </button>
            </div>

            {/* Privacy & Custom Scoping Guarantee */}
            <div className="p-6 rounded-2xl bg-[var(--card)]/60 border border-[var(--line)] text-sm text-[var(--muted)] space-y-2">
              <div className="text-[var(--white)] font-medium">Consultation Protocol:</div>
              <p className="leading-relaxed">
                All client submissions and site audits are handled with complete confidentiality. Jewels provides clear, actionable feedback with custom scope-of-work documentation.
              </p>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
};
