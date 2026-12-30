import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { PageId, PHOTOS, SITE } from '../data/site';
import { useReveal } from '../hooks/useMotion';
import {
  AccordionEntry,
  AccordionList,
  CounterMetric,
  EnquiryBand,
  Reveal,
  SectionHeading,
} from '../components/UI';
import { HeroBackdropPhoto, PhotoFrame } from '../components/Photo';

interface ReviewsPageProps {
  onNavigate: (page: PageId, preselectedService?: string) => void;
}

const CHECK_FAQS: AccordionEntry[] = [
  {
    id: 'why-no-quotes',
    title: 'Why are individual review quotes not reproduced on this page?',
    body: 'Rather than copying snippets out of context or inventing sample quotes, this page displays only the verified aggregate facts: 10/10 from 132 reviews on Checkatrade, with membership since June 2020. Reading reviews directly on Checkatrade lets you see them in full in their original setting.',
  },
  {
    id: 'matching-business',
    title: 'How can I confirm I am viewing the right Checkatrade listing?',
    body: 'Look for the business name Advanced Roofing & Building alongside the owner name Robert Strudwick, operating as a sole trader serving Woking and Guildford, with membership dating from June 2020.',
  },
  {
    id: 'before-emailing',
    title: 'Should I check Checkatrade before sending an enquiry?',
    body: 'Yes. Checking an independent platform before inviting any tradesperson to inspect your roof is sensible practice. Once you are happy with what you find, send your enquiry directly to advancedroofing79@gmail.com.',
  },
];

function AggregateRatingGauge() {
  const { ref, visible } = useReveal<HTMLDivElement>(0.2);
  const radius = 92;
  const circumference = 2 * Math.PI * radius;

  return (
    <div
      ref={ref}
      className="flex flex-col items-center justify-center bg-[#18222D] border border-[#2D3C4D] p-6 sm:p-10 w-full max-w-full"
    >
      <div className="relative w-[204px] h-[204px] sm:w-[228px] sm:h-[228px] flex items-center justify-center">
        <svg viewBox="0 0 220 220" className="w-full h-full -rotate-90" aria-hidden="true">
          <circle
            cx="110"
            cy="110"
            r={radius}
            fill="none"
            stroke="#2D3C4D"
            strokeWidth="12"
          />
          <circle
            cx="110"
            cy="110"
            r={radius}
            fill="none"
            stroke="#CC6B49"
            strokeWidth="12"
            strokeLinecap="butt"
            strokeDasharray={circumference}
            strokeDashoffset={visible ? 0 : circumference}
            style={{
              transition: 'stroke-dashoffset 1.35s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="font-display text-5xl font-extrabold text-[#FAF9F6] tabular-nums tracking-tight">
            10/10
          </span>
          <span className="mt-1 text-[13px] font-mono tracking-wider text-[#CBD2DA] tabular-nums">
            132 reviews
          </span>
        </div>
      </div>
      <div className="mt-6 text-center space-y-1">
        <p className="font-display text-base font-semibold text-[#FAF9F6]">
          Checkatrade Aggregate Rating
        </p>
        <p className="text-sm text-[#AEB8C3]">
          Member since June 2020
        </p>
      </div>
    </div>
  );
}

function AggregateBar() {
  const { ref, visible } = useReveal<HTMLDivElement>(0.2);

  return (
    <div ref={ref} className="space-y-6">
      <div>
        <div className="flex items-baseline justify-between gap-4 mb-2">
          <span className="font-display text-sm font-semibold text-[#141B22]">
            Overall Checkatrade Rating (Aggregate)
          </span>
          <span className="font-mono text-sm font-semibold text-[#9E4125] tabular-nums">
            10 / 10
          </span>
        </div>
        <div className="h-4 w-full bg-[#E6E4DD] border border-[#D6D5CF] overflow-hidden">
          <div
            className={`h-full bg-[#B34E2E] bar-fill ${visible ? 'is-visible' : ''}`}
          />
        </div>
        <p className="mt-2 text-[13px] text-[#5F6974] tabular-nums">
          Based on the published aggregate of {SITE.checkatradeReviews} Checkatrade reviews · No category sub-scores fabricated or estimated.
        </p>
      </div>

      <div>
        <div className="flex items-baseline justify-between gap-4 mb-2">
          <span className="font-display text-sm font-semibold text-[#141B22]">
            Review Volume Recorded
          </span>
          <span className="font-mono text-sm font-semibold text-[#141B22] tabular-nums">
            {SITE.checkatradeReviews} reviews
          </span>
        </div>
        <div className="grid grid-cols-12 gap-1.5" aria-hidden="true">
          {Array.from({ length: 12 }).map((_, idx) => (
            <div
              key={idx}
              className="h-3 bg-[#18222D] bar-fill"
              style={{
                transitionDelay: `${idx * 45}ms`,
                transform: visible ? 'scaleX(1)' : 'scaleX(0)',
              }}
            />
          ))}
        </div>
        <p className="mt-2 text-[13px] text-[#5F6974]">
          Published across Checkatrade membership beginning {SITE.checkatradeSince}.
        </p>
      </div>
    </div>
  );
}

export function ReviewsPage({ onNavigate }: ReviewsPageProps) {
  return (
    <div className="page-enter">
      {/* SECTION 01: Reviews hero with 10/10 and 132 reviews */}
      <section
        id="reviews-section-01"
        className="relative bg-[#111820] text-[#FAF9F6] overflow-hidden border-b border-[#2D3C4D]"
      >
        <HeroBackdropPhoto
          src={PHOTOS.chimney.src}
          alt={PHOTOS.chimney.alt}
          overlayClass="bg-gradient-to-r from-[#0C1219]/94 via-[#111820]/86 to-[#111820]/62"
        />

        <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
            <div className="lg:col-span-7 min-w-0">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] font-mono tracking-wider text-[#E89B7F] mb-4">
                <span>Section 01</span>
                <span aria-hidden="true">·</span>
                <span>Reviews</span>
                <span aria-hidden="true">·</span>
                <span>Checkatrade</span>
              </div>
              <h1 className="font-display text-[clamp(1.9rem,6vw,3.45rem)] font-extrabold leading-[1.08] tracking-tight break-words">
                Rated 10/10 on Checkatrade from 132 reviews
              </h1>
              <p className="mt-5 text-base sm:text-[17px] leading-[1.68] text-[#DCE2E8] max-w-[60ch]">
                This page summarises only the verified aggregate Checkatrade
                record for {SITE.businessName} ({SITE.ownerName}, sole trader).
                No individual testimonials, reviewer names, dates, or sample
                quotes are invented or reproduced here.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 border border-[#344659] bg-[#141D26]/90 divide-x divide-[#344659] min-w-0">
              <div className="p-4 sm:p-7 min-w-0">
                <p className="text-[13px] font-mono text-[#CBD2DA]">Rating</p>
                <p className="mt-2 font-display text-[clamp(2rem,8vw,3rem)] font-extrabold text-[#E89B7F] tabular-nums leading-none">
                  <CounterMetric target={10} suffix="/10" />
                </p>
              </div>
              <div className="p-4 sm:p-7 min-w-0">
                <p className="text-[13px] font-mono text-[#CBD2DA]">Reviews</p>
                <p className="mt-2 font-display text-[clamp(2rem,8vw,3rem)] font-extrabold text-[#FAF9F6] tabular-nums leading-none">
                  <CounterMetric target={132} />
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02: Rating summary visual (aggregate only) */}
      <section
        id="reviews-section-02"
        className="bg-[#FAF9F6] py-16 sm:py-20 lg:py-24 border-b border-[#D6D5CF] overflow-x-clip"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
            <Reveal direction="left" className="lg:col-span-5 min-w-0">
              <AggregateRatingGauge />
            </Reveal>

            <Reveal direction="right" className="lg:col-span-7 space-y-8 min-w-0">
              <SectionHeading
                number="02"
                title="Aggregate rating summary"
                subtitle="A visual representation of the single published aggregate rating: 10/10 across 132 reviews on Checkatrade. Rather than inventing unverified category splits or star histograms, only the real headline figures are displayed."
              />

              <div className="bg-white border border-[#D6D5CF] p-5 sm:p-7 lg:p-8">
                <AggregateBar />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-[15px]">
                <div className="border-t border-[#D6D5CF] pt-3">
                  <p className="font-mono text-[13px] text-[#5F6974]">Score</p>
                  <p className="mt-1 font-display font-bold text-[#141B22] tabular-nums">
                    10 out of 10
                  </p>
                </div>
                <div className="border-t border-[#D6D5CF] pt-3">
                  <p className="font-mono text-[13px] text-[#5F6974]">Review count</p>
                  <p className="mt-1 font-display font-bold text-[#141B22] tabular-nums">
                    132 reviews
                  </p>
                </div>
                <div className="border-t border-[#D6D5CF] pt-3">
                  <p className="font-mono text-[13px] text-[#5F6974]">Member since</p>
                  <p className="mt-1 font-display font-bold text-[#141B22]">
                    {SITE.checkatradeSince}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 03: Checkatrade membership since June 2020 explained */}
      <section
        id="reviews-section-03"
        className="bg-[#F4F3EF] tile-pattern-light py-16 sm:py-20 lg:py-24 border-b border-[#D6D5CF]"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
            <Reveal className="lg:col-span-6 space-y-6 min-w-0">
              <SectionHeading
                number="03"
                title="Checkatrade member since June 2020"
                subtitle="A single short-lived burst of feedback tells you very little. Maintaining a 10/10 rating across 132 reviews since June 2020 shows a consistent, public record built steadily over time."
              />
              <p className="text-base leading-[1.72] text-[#434D58] max-w-[60ch]">
                For homeowners in {SITE.area}, an established Checkatrade
                listing offers a straightforward place to look at feedback in
                one independent location before emailing about roof repairs,
                re-roofs, chimneys, leadwork, or a free drone inspection.
              </p>
              <PhotoFrame
                src={PHOTOS.rooftops.src}
                alt={PHOTOS.rooftops.alt}
                caption={PHOTOS.rooftops.caption}
                aspectClass="aspect-[16/10]"
              />
            </Reveal>

            <Reveal delayMs={80} className="lg:col-span-6">
              <div className="bg-white border border-[#D6D5CF] p-6 sm:p-8 space-y-6">
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E3E2DC]">
                  <div>
                    <p className="font-mono text-[13px] text-[#9E4125]">June 2020</p>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#141B22]">
                      Checkatrade membership begins
                    </h3>
                    <p className="mt-1.5 text-base text-[#434D58] leading-relaxed">
                      Public Checkatrade profile established for {SITE.businessName} ({SITE.ownerName}, sole trader).
                    </p>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E3E2DC]">
                  <div>
                    <p className="font-mono text-[13px] text-[#9E4125]">Ongoing record</p>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#141B22]">
                      132 published reviews accumulated
                    </h3>
                    <p className="mt-1.5 text-base text-[#434D58] leading-relaxed">
                      Feedback gathered across roofing projects carried out for customers rather than hand-picked marketing quotes.
                    </p>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[13px] text-[#9E4125]">Aggregate score</p>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#141B22]">
                      10/10 overall rating
                    </h3>
                    <p className="mt-1.5 text-base text-[#434D58] leading-relaxed">
                      Consistent standard reflecting direct sole-trader oversight on every enquiry and job.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 04: What the rating reflects (general themes, NO invented quotes) */}
      <section
        id="reviews-section-04"
        className="bg-[#18222D] text-[#FAF9F6] tile-pattern-dark py-16 sm:py-20 lg:py-24 border-b border-[#2D3C4D]"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              number="04"
              title="What an aggregate 10/10 rating reflects"
              subtitle="Without quoting individual customers or inventing comments, consistent high ratings on a public trade directory typically depend on three everyday standards working together."
              dark
            />
          </Reveal>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {[
              {
                num: '01',
                title: 'Workmanship',
                body: 'Finishing tiles, ridges, mortar joints, and lead flashings properly so the roofline performs as intended and looks tidy from both the garden and the street.',
                points: [
                  'Attention to water-shedding details and junctions',
                  'Addressing underlying causes rather than masking symptoms',
                  'Consistent standard across small repairs and full re-roofs',
                ],
              },
              {
                num: '02',
                title: 'Reliability',
                body: 'Following through on what is discussed directly with the sole trader responsible for the job — keeping appointments, respecting the property, and working methodically.',
                points: [
                  'Direct involvement from Robert Strudwick',
                  'No hand-off to unfamiliar sales reps or call centres',
                  'Local focus across Woking and Guildford',
                ],
              },
              {
                num: '03',
                title: 'Communication',
                body: 'Explaining what is visible on the roof in plain language, supported by free drone inspections where overhead clarity helps remove confusion.',
                points: [
                  'Clear email replies to advancedroofing79@gmail.com',
                  'Honest discussion of what can be seen from above',
                  'Straightforward expectations before work begins',
                ],
              },
            ].map((theme, idx) => (
              <Reveal
                key={theme.num}
                delayMs={idx * 80}
                className="bg-[#111820] border border-[#2D3C4D] p-6 sm:p-8 flex flex-col justify-between min-w-0"
              >
                <div>
                  <span className="font-mono text-[13px] text-[#CC6B49] tabular-nums">
                    Theme {theme.num}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-[#FAF9F6]">
                    {theme.title}
                  </h3>
                  <p className="mt-3 text-base leading-[1.7] text-[#CBD2DA]">
                    {theme.body}
                  </p>
                </div>
                <ul className="mt-6 pt-5 border-t border-[#263545] space-y-2.5 text-[15px] text-[#DCE2E8] break-words">
                  {theme.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#CC6B49] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05: How to check reviews on Checkatrade before enquiring */}
      <section
        id="reviews-section-05"
        className="bg-[#FAF9F6] py-16 sm:py-20 lg:py-24 border-b border-[#D6D5CF]"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
            <Reveal className="lg:col-span-6 space-y-6 min-w-0">
              <SectionHeading
                number="05"
                title="How to verify reviews on Checkatrade before enquiring"
                subtitle="Take a moment to look up the independent listing directly so you can read customer feedback in full before getting in touch."
              />

              <ol className="space-y-4 border border-[#D6D5CF] bg-white p-5 sm:p-7 divide-y divide-[#E7E5DE]">
                {[
                  {
                    step: '01',
                    text: 'Visit Checkatrade and search for Advanced Roofing & Building.',
                  },
                  {
                    step: '02',
                    text: 'Confirm the profile shows Robert Strudwick (sole trader) serving Woking and Guildford.',
                  },
                  {
                    step: '03',
                    text: 'Verify the member-since date reads June 2020 alongside the 10/10 rating and 132 reviews.',
                  },
                  {
                    step: '04',
                    text: 'Browse reviews relevant to your enquiry — whether roof repairs, re-roofs, chimneys, or leadwork — then email your details.',
                  },
                ].map((row) => (
                  <li key={row.step} className="pt-4 first:pt-0 flex items-start gap-4">
                    <span className="font-mono text-[13px] font-semibold text-[#9E4125] tabular-nums mt-1">
                      {row.step}
                    </span>
                    <span className="text-base leading-[1.65] text-[#222C37]">
                      {row.text}
                    </span>
                  </li>
                ))}
              </ol>

              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 font-display text-sm font-semibold text-[#9E4125] hover:text-[#141B22] transition-colors min-h-[44px]"
              >
                <span>Read more about the business</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </Reveal>

            <Reveal delayMs={80} className="lg:col-span-6">
              <p className="text-[13px] font-mono tracking-wider text-[#5F6974] mb-3">
                Frequently asked questions about reviews
              </p>
              <AccordionList items={CHECK_FAQS} defaultOpenId="why-no-quotes" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 06: CTA */}
      <EnquiryBand
        sectionNumber="06"
        heading="Ready to speak directly with Robert Strudwick?"
        copy="Send an email describing your roof issue, town area (Woking or Guildford), and whether you would like to request a free drone inspection."
        primaryLabel="Go to Contact Form"
        onOpenContact={() => onNavigate('contact')}
        mailtoSubject="Roofing Enquiry"
        bgPhoto={PHOTOS.leadwork.src}
        bgAlt={PHOTOS.leadwork.alt}
      />
    </div>
  );
}
