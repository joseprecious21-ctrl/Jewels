import React, { useState, useEffect } from 'react';
import { 
  Sparkles, CheckCircle2, Shield, ArrowLeftRight, 
  LayoutDashboard, Maximize2, Image as ImageIcon 
} from 'lucide-react';
import { PageId, PortfolioProject } from '../types';
import { VERIFIED_CASE_STUDIES, PORTFOLIO_PROJECTS } from '../data/seoData';
import { PlaceholderFrame } from '../components/PlaceholderFrame';
import { CtaBand } from '../components/CtaBand';
import { ImageLightboxModal } from '../components/ImageLightboxModal';
import { ReviveWellnessCaseStudy } from '../components/ReviveWellnessCaseStudy';
import { WomenReconnectCaseStudy } from '../components/WomenReconnectCaseStudy';
import { CulturePerformanceCaseStudy } from '../components/CulturePerformanceCaseStudy';
import { ShopifySalesCaseStudy } from '../components/ShopifySalesCaseStudy';
import { LedCompanyChinaCaseStudy } from '../components/LedCompanyChinaCaseStudy';
import { PerfumeBrandShopifyCaseStudy } from '../components/PerfumeBrandShopifyCaseStudy';

interface CaseStudiesPageProps {
  onNavigate: (page: PageId, extraId?: string) => void;
  activeProjectId?: string;
}

export const CaseStudiesPage: React.FC<CaseStudiesPageProps> = ({ onNavigate, activeProjectId }) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [lightboxState, setLightboxState] = useState<{
    isOpen: boolean;
    imageUrl: string;
    imageAlt: string;
    title: string;
    triggerElement: HTMLElement | null;
  }>({
    isOpen: false,
    imageUrl: '',
    imageAlt: '',
    title: '',
    triggerElement: null,
  });

  // Smooth scroll to active project card / case study when navigating with an ID
  useEffect(() => {
    if (activeProjectId) {
      const timer = setTimeout(() => {
        const el = document.getElementById(activeProjectId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [activeProjectId]);

  const handleOpenLightbox = (project: PortfolioProject, trigger: HTMLElement | null) => {
    if (!project.imageUrl) return;
    setLightboxState({
      isOpen: true,
      imageUrl: project.imageUrl,
      imageAlt: project.imageAlt || project.title,
      title: project.title,
      triggerElement: trigger,
    });
  };

  const handleOpenDirectLightbox = (
    imageUrl: string,
    imageAlt: string,
    title: string,
    trigger: HTMLElement | null
  ) => {
    setLightboxState({
      isOpen: true,
      imageUrl,
      imageAlt,
      title,
      triggerElement: trigger,
    });
  };

  const handleCloseLightbox = () => {
    setLightboxState((prev) => ({ ...prev, isOpen: false }));
  };

  const handleImageError = (projectId: string) => {
    setFailedImages((prev) => ({ ...prev, [projectId]: true }));
  };

  return (
    <div className="pt-28 sm:pt-36 min-h-screen bg-[var(--ink)]">
      
      {/* Page Heading & Intro Line (DARK SECTION: #0A0A0A) */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto mb-16 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--card)] border border-[var(--line)] text-sm text-[var(--gold)] mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          <span className="tracking-wide uppercase font-medium text-sm">Real Deliverables & Verification</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-medium tracking-tight text-[var(--white)] mb-6">
          SEO Case Studies
        </h1>

        <p className="text-base sm:text-lg text-[var(--muted)] max-w-2xl mx-auto leading-relaxed font-light">
          Detailed project breakdowns demonstrating optimization progress, verified technical implementations, and before-and-after search outcomes.
        </p>

        <div className="mt-6 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[var(--card)] border border-[var(--line)] text-sm text-[var(--muted)] font-normal">
          <Shield className="w-3.5 h-3.5 text-[var(--gold)]" />
          <span>Strict Policy: No invented numbers or fabricated metrics</span>
        </div>
      </section>

      <div className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto mb-20 space-y-16">
        
        {/* CASE STUDY 1: BEFORE AND AFTER (DARK SECTION: Charcoal #141414 card with Red Before & Green After) */}
        <article 
          id="results-before-after"
          className="p-8 sm:p-12 rounded-2xl bg-[var(--card)] border border-[var(--line)] hover:border-[var(--gold)]/50 transition-all duration-300"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-[var(--line)]">
            <div>
              <span className="text-sm font-medium text-[var(--gold)] block mb-1">
                Featured Case Study · Comparative Growth Analysis
              </span>
              <h2 className="text-2xl sm:text-3xl font-heading font-medium text-[var(--white)]">
                SEO Results: Before and After
              </h2>
            </div>
            <span className="text-sm px-3 py-1 rounded bg-[var(--ink)] border border-[var(--line)] text-[var(--muted)] w-fit font-normal">
              Reporting & Analytics
            </span>
          </div>

          <div className="py-6 border-b border-[var(--line)]">
            <h3 className="text-sm uppercase tracking-wider text-[var(--muted)] mb-2 font-medium">
              Project Overview
            </h3>
            <p className="text-base text-[var(--white)] font-light leading-relaxed max-w-4xl">
              Comparative search performance evaluation documenting metric improvements from initial technical audit through structured implementation, indexation stabilization, and organic ranking maturation.
            </p>
          </div>

          <div className="py-6 border-b border-[var(--line)]">
            <h3 className="text-sm uppercase tracking-wider text-[var(--muted)] mb-4 font-medium">
              Work Performed
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { text: 'Baseline search engine audit & crawl error cataloging', isGbp: false },
                { text: 'Comprehensive on-page tag and keyword hierarchy realignment', isGbp: false },
                { text: 'Google Search Console indexing cleanup and coverage monitoring', isGbp: true },
                { text: 'Ongoing comparative ranking and query capture tracking', isGbp: false }
              ].map((work, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-3 rounded-lg bg-[var(--ink)] border border-[var(--line)] text-sm text-[var(--white)] font-light">
                  <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${work.isGbp ? 'text-[var(--google-blue)]' : 'text-[var(--gold)]'}`} />
                  <span>
                    {work.isGbp ? (
                      <>
                        <span className="text-[var(--google-blue)] font-medium">Google Search Console</span> indexing cleanup and coverage monitoring
                      </>
                    ) : (
                      work.text
                    )}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Showcase: Image 2 with "Before" (Red #EA4335) and "After" (Green #34A853) */}
          <div className="pt-8">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <ArrowLeftRight className="w-4 h-4 text-[var(--gold)]" />
                <h3 className="text-sm font-heading font-medium text-[var(--white)] tracking-wide uppercase">
                  Before-and-After Performance Documentation
                </h3>
              </div>
              <div className="flex items-center gap-3 text-sm font-medium">
                <span className="px-2.5 py-0.5 rounded bg-[var(--alert)]/10 border border-[var(--alert)]/40 text-[var(--alert)] font-semibold text-sm">
                  Before
                </span>
                <span className="text-[var(--gold)]">→</span>
                <span className="px-2.5 py-0.5 rounded bg-[var(--success)]/10 border border-[var(--success)]/40 text-[var(--success)] font-semibold text-sm">
                  After
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-[var(--line)] bg-[var(--ink)] p-2 overflow-hidden shadow-2xl">
              <img
                src="https://i.postimg.cc/hGX07Vc6/SEO-Results-Before-and-After.png"
                alt="SEO Results Before and After comparative growth analytics documentation"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-auto rounded-lg object-contain"
              />
              <div className="mt-2 p-3 bg-[var(--card)] rounded-b-lg border-t border-[var(--line)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm font-normal">
                <span className="text-[var(--muted)]">Visual 2: Verified Before and After Comparison</span>
                <span className="text-[var(--success)] font-medium">[Documented search outcome]</span>
              </div>
            </div>
          </div>
        </article>

        {/* CASE STUDY 2: ENTERPRISE SEO GROWTH DASHBOARD (WHITE SECTION RHYTHM: #FAFAFA card with #E4E4E4 border) */}
        <article 
          id="enterprise-dashboard"
          className="p-8 sm:p-12 rounded-2xl bg-[#FAFAFA] border border-[#E4E4E4] text-[var(--ink)] shadow-md transition-all duration-300"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-[#E4E4E4]">
            <div>
              <span className="text-sm font-medium text-[var(--gold)] block mb-1">
                Enterprise Case Study · Visibility Analytics
              </span>
              <h2 className="text-2xl sm:text-3xl font-heading font-medium text-[var(--ink)]">
                Enterprise SEO Growth Dashboard
              </h2>
            </div>
            <span className="text-sm px-3 py-1 rounded bg-white border border-[#E4E4E4] text-[#666666] w-fit font-normal">
              Reporting & Dashboard
            </span>
          </div>

          <div className="py-6 border-b border-[#E4E4E4]">
            <h3 className="text-sm uppercase tracking-wider text-[#777777] mb-2 font-medium">
              Project Overview
            </h3>
            <p className="text-base text-[var(--ink)] font-light leading-relaxed max-w-4xl">
              Centralized enterprise search reporting and data tracking architecture displaying aggregate impressions, keyword expansion trends, and search engine visibility indexing across target commercial categories.
            </p>
          </div>

          <div className="py-6 border-b border-[#E4E4E4]">
            <h3 className="text-sm uppercase tracking-wider text-[#777777] mb-4 font-medium">
              Work Performed
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { text: 'Enterprise organic visibility tracking architecture', isGsc: false },
                { text: 'Unified Google Search Console and analytics data synthesis', isGsc: true },
                { text: 'Keyword ranking trajectory and click-through rate monitoring', isGsc: false },
                { text: 'Executive performance reporting and milestone verification', isGsc: false }
              ].map((work, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-3 rounded-lg bg-white border border-[#E4E4E4] text-sm text-[var(--ink)] font-light">
                  <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${work.isGsc ? 'text-[var(--google-blue)]' : 'text-[var(--gold)]'}`} />
                  <span>
                    {work.isGsc ? (
                      <>
                        Unified <span className="text-[var(--google-blue)] font-medium">Google Search Console</span> and analytics data synthesis
                      </>
                    ) : (
                      work.text
                    )}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Showcase: Image 1 */}
          <div className="pt-8">
            <div className="flex items-center gap-2 mb-4">
              <LayoutDashboard className="w-4 h-4 text-[var(--gold)]" />
              <h3 className="text-sm font-heading font-medium text-[var(--ink)] tracking-wide uppercase">
                Enterprise Dashboard Visual Documentation
              </h3>
            </div>

            <div className="rounded-xl border border-[#E4E4E4] bg-white p-2 overflow-hidden shadow-xl">
              <img
                src="https://i.postimg.cc/6Q8hGCtm/Enterprise-SEO-Growth-Dashboard.png"
                alt="Enterprise SEO Growth Dashboard tracking organic keyword progression"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-auto rounded-lg object-contain"
              />
              <div className="mt-2 p-3 bg-[#F5F5F5] rounded-b-lg border-t border-[#E4E4E4] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm font-normal">
                <span className="text-[#666666]">Visual 1: Enterprise SEO Growth Dashboard</span>
                <span className="text-[var(--success)] font-medium">Aggregate Organic Analytics</span>
              </div>
            </div>
          </div>
        </article>

        {/* CASE STUDY 3: CULTURE PERFUMES (Awaiting Owner Submission) */}
        {VERIFIED_CASE_STUDIES.filter((s) => s.id === 'culture-perfumes').map((study) => {
          return (
            <article 
              key={study.id}
              id={study.id}
              className="p-8 sm:p-12 rounded-2xl bg-[#FAFAFA] border border-[#E4E4E4] text-[var(--ink)] shadow-md transition-all duration-300"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-[#E4E4E4]">
                <div>
                  <span className="text-sm font-medium text-[var(--gold)] block mb-1">
                    Client Project · {study.subtitle}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-heading font-medium text-[var(--ink)]">
                    {study.title}
                  </h2>
                </div>
                <span className="text-sm px-3 py-1 rounded w-fit bg-white border border-[#E4E4E4] text-[#666666] font-normal">
                  {study.category}
                </span>
              </div>

              <div className="py-6 border-b border-[#E4E4E4]">
                <h3 className="text-sm uppercase tracking-wider text-[#777777] mb-2 font-medium">
                  Project Overview
                </h3>
                <p className="text-base text-[var(--ink)] font-light leading-relaxed max-w-4xl">
                  {study.description}
                </p>
              </div>

              <div className="py-6 border-b border-[#E4E4E4]">
                <h3 className="text-sm uppercase tracking-wider text-[#777777] mb-4 font-medium">
                  Work Performed (Confirmed)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {study.workPerformed.map((work, workIdx) => {
                    const isGoogleItem = work.includes('Google Search Console') || work.includes('Google Business Profile');
                    return (
                      <div 
                        key={workIdx} 
                        className="flex items-start gap-2.5 p-3 rounded-lg text-sm font-light bg-white border border-[#E4E4E4] text-[var(--ink)]"
                      >
                        <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${isGoogleItem ? 'text-[var(--google-blue)]' : 'text-[var(--gold)]'}`} />
                        <span>{work}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Placeholder for screenshots and verified results */}
              <div className="pt-8">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm uppercase tracking-wider text-[#777777] font-medium">
                    Screenshots & Verified Results
                  </span>
                  <span className="text-sm text-[var(--gold)] bg-[var(--ink)] px-2.5 py-0.5 rounded border border-[var(--line)] font-medium">
                    [Awaiting Owner Submission]
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <PlaceholderFrame 
                    label={`Before: ${study.title}`}
                    hint={study.beforePlaceholder}
                    aspectRatio="video"
                    tag="Before"
                  />
                  <PlaceholderFrame 
                    label={`After: ${study.title}`}
                    hint={study.afterPlaceholder}
                    aspectRatio="video"
                    tag="After"
                  />
                </div>

                <p className="mt-4 text-sm text-[var(--muted)] font-normal text-right">
                  [{study.placeholderNote}]
                </p>
              </div>
            </article>
          );
        })}

        {/* CASE STUDY 4: REVIVE WELLNESS (Verified Before-and-After Comparison) */}
        <ReviveWellnessCaseStudy 
          onNavigate={onNavigate}
          onOpenLightbox={handleOpenDirectLightbox}
          isActive={activeProjectId === 'revive-wellness'}
        />

        {/* CASE STUDY 5: WOMENRECONNECTGLOBAL.COM (Google Search Console Before and After) */}
        <WomenReconnectCaseStudy
          onNavigate={onNavigate}
          onOpenLightbox={handleOpenDirectLightbox}
          isActive={activeProjectId === 'womenreconnect-global'}
        />

        {/* CASE STUDY 6: CULTURE WEBSITE PERFORMANCE IN THE LAST MONTH (ONGOING SEO) */}
        <CulturePerformanceCaseStudy
          onNavigate={onNavigate}
          isActive={activeProjectId === 'culture-website-performance'}
        />

        {/* CASE STUDY 7: SHOPIFY SALES ANALYTICS REPORT */}
        <ShopifySalesCaseStudy
          onNavigate={onNavigate}
          onOpenLightbox={handleOpenDirectLightbox}
          isActive={activeProjectId === 'shopify-sales-report'}
        />

        {/* CASE STUDY 8: LED COMPANY (CHINA) */}
        <LedCompanyChinaCaseStudy
          onNavigate={onNavigate}
          onOpenLightbox={handleOpenDirectLightbox}
          isActive={activeProjectId === 'led-company-china'}
        />

        {/* CASE STUDY 9: PERFUME BRAND — SHOPIFY SALES REPORT */}
        <PerfumeBrandShopifyCaseStudy
          onNavigate={onNavigate}
          onOpenLightbox={handleOpenDirectLightbox}
          isActive={activeProjectId === 'perfume-brand-shopify'}
        />

        {/* ADDITIONAL DOCUMENTED PROJECTS (IMAGES 3 TO 6 WITH NEUTRAL TITLES) */}
        <div className="pt-6">
          <div className="mb-8">
            <span className="text-sm uppercase tracking-wider text-[var(--gold)] block mb-1 font-medium">
              Documented Deliverables
            </span>
            <h3 className="text-2xl font-heading font-medium text-[var(--white)]">
              Project Deliverables & Visual Verification
            </h3>
            <p className="text-sm text-[var(--muted)] mt-1 font-normal">
              Project screenshots 1 to 4 are labeled with neutral titles until confirmed by the owner.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PORTFOLIO_PROJECTS.slice(2).filter((p) => p.id !== 'revive-wellness' && p.id !== 'womenreconnect-global' && p.id !== 'culture-website-performance' && p.id !== 'shopify-sales-report' && p.id !== 'led-company-china' && p.id !== 'perfume-brand-shopify').map((project) => {
              const isRankingResults = project.id === 'seo-ranking-results';
              const isGoldFramed = isRankingResults;
              const isGbp = project.category === 'Google Business Profile';
              const isRankings = project.category === 'Rankings';
              const isActive = project.id === activeProjectId;
              const hasError = failedImages[project.id];
              const hasImage = Boolean(project.imageUrl) && !hasError;

              const imgWidth = isRankingResults ? 901 : 800;
              const imgHeight = isRankingResults ? 352 : 600;

              return (
                <div
                  key={project.id}
                  id={project.id}
                  className={`p-6 rounded-2xl bg-[var(--card)] border transition-all duration-300 flex flex-col justify-between motion-reduce:transition-none ${
                    isActive
                      ? 'border-[var(--gold)] ring-1 ring-[var(--gold)]/40 shadow-lg shadow-[var(--gold)]/10'
                      : 'border-[var(--line)] hover:border-[var(--gold)]/50'
                  }`}
                >
                  <div>
                    {/* Visual Screenshot Thumbnail - Gold-bordered frame (#C9A227) */}
                    <div 
                      className={`relative aspect-[4/3] rounded-xl overflow-hidden bg-[var(--ink)] mb-5 group cursor-pointer ${
                        isGoldFramed
                          ? 'border border-[var(--gold)] shadow-md shadow-[var(--gold)]/20 ring-1 ring-[var(--gold)]/40'
                          : 'border border-[var(--line)]'
                      }`}
                      onClick={(e) => {
                        if (hasImage) {
                          handleOpenLightbox(project, e.currentTarget);
                        }
                      }}
                    >
                      {hasImage ? (
                        <img
                          src={project.imageUrl}
                          alt={project.imageAlt || project.title}
                          width={imgWidth}
                          height={imgHeight}
                          loading="lazy"
                          onError={() => handleImageError(project.id)}
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none select-none"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-[var(--card)] border border-[var(--gold)]/30 text-[var(--gold)] p-4 text-center">
                          <ImageIcon className="w-8 h-8 mb-2 opacity-80" />
                          <span className="text-sm font-semibold">Add screenshot here</span>
                        </div>
                      )}
                      
                      {/* Category Tag */}
                      <div className={`absolute top-3 left-3 text-sm tracking-wide px-2 py-0.5 rounded backdrop-blur-sm ${
                        isRankings
                          ? 'bg-black/90 border border-[var(--gold)] text-[var(--gold)] font-medium shadow-sm'
                          : isGbp
                          ? 'bg-[#4285F4]/20 border border-[#4285F4]/50 text-[var(--google-blue)] font-medium'
                          : 'bg-black/80 border border-[var(--line)] text-[var(--gold)] font-medium'
                      }`}>
                        {project.category}
                      </div>

                      {/* Click to enlarge overlay indicator */}
                      {hasImage && (
                        <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 text-[var(--gold)] text-sm font-medium px-2 py-1 rounded border border-[var(--gold)]/40 flex items-center gap-1 backdrop-blur-sm">
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>Enlarge</span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm text-[var(--muted)] font-normal">
                        <span>{project.subtitle}</span>
                        {isRankingResults ? (
                          <span className="text-[var(--success)] font-medium">[Verified Results]</span>
                        ) : (
                          <span className="text-[var(--gold)] font-medium">[Pending Confirmation]</span>
                        )}
                      </div>
                      
                      <h4 className="text-lg font-heading font-medium text-[var(--white)]">
                        {project.title}
                      </h4>
                      
                      {isRankingResults ? (
                        <p className="text-sm text-[var(--white)] leading-relaxed font-normal">
                          Add project name, keywords, and verified results here.
                        </p>
                      ) : (
                        <p className="text-sm text-[var(--muted)] leading-relaxed font-light">
                          {project.caption}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Optional View Full Image Trigger */}
                  {hasImage && (
                    <div className="pt-4 mt-4 border-t border-[var(--line)] flex items-center justify-between">
                      <button
                        type="button"
                        onClick={(e) => handleOpenLightbox(project, e.currentTarget)}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--gold)] hover:text-[var(--gold-hover)] transition-colors cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>View full image</span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Lightbox Modal */}
      <ImageLightboxModal
        isOpen={lightboxState.isOpen}
        onClose={handleCloseLightbox}
        imageUrl={lightboxState.imageUrl}
        imageAlt={lightboxState.imageAlt}
        title={lightboxState.title}
        triggerElement={lightboxState.triggerElement}
      />

      {/* CTA Band */}
      <CtaBand onNavigate={onNavigate} />

    </div>
  );
};
