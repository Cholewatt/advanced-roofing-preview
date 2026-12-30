import React from 'react';
import { ArrowRight, Check, Mail } from 'lucide-react';
import { PageId, PHOTOS, SITE } from '../data/site';
import {
  CounterMetric,
  EnquiryBand,
  Reveal,
  SectionHeading,
  TrustMarquee,
} from '../components/UI';
import { HeroBackdropPhoto, PhotoFrame } from '../components/Photo';

interface HomePageProps {
  onNavigate: (page: PageId, preselectedService?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="page-enter">
      {/* SECTION 01: Hero */}
      <section
        id="home-section-01"
        className="relative bg-[#111820] text-[#FAF9F6] overflow-hidden border-b border-[#2D3C4D]"
      >
        <HeroBackdropPhoto
          src={PHOTOS.rooftops.src}
          alt={PHOTOS.rooftops.alt}
          overlayClass="bg-gradient-to-r from-[#0C1219]/94 via-[#111820]/84 to-[#111820]/48"
        />

        <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-12 pb-14 sm:pt-14 sm:pb-16 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-7 flex flex-col justify-center min-w-0">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] font-mono tracking-wider text-[#E89B7F] mb-4">
                <span>Section 01</span>
                <span aria-hidden="true">·</span>
                <span>{SITE.area}</span>
              </div>

              <h1 className="font-display text-[clamp(1.9rem,6vw,3.65rem)] font-extrabold leading-[1.06] tracking-tight text-[#FAF9F6] break-words">
                Roofing built with direct accountability across Woking and Guildford
              </h1>

              <p className="mt-5 text-base sm:text-[17px] leading-[1.68] text-[#DCE2E8] max-w-[56ch]">
                {SITE.businessName} is run by {SITE.ownerName}, a sole trader
                handling roof repairs, re-roofs, chimneys, leadwork, and free
                drone inspections. Every enquiry goes straight to the person
                carrying out the inspection and the roofing work.
              </p>

              <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('contact', 'Free drone inspection')}
                  className="btn-shine inline-flex items-center justify-center gap-2.5 bg-[#B34E2E] hover:bg-[#9E4125] text-white font-display font-semibold text-[15px] px-6 py-4 transition-colors min-h-[48px] w-full sm:w-auto text-center"
                >
                  <span>Request a Free Drone Inspection</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center justify-center gap-2 text-[15px] font-semibold text-[#FAF9F6] hover:text-[#E89B7F] bg-[#111820]/70 border border-[#46596D] hover:border-[#CC6B49] px-6 py-4 transition-colors min-h-[48px] w-full sm:w-auto"
                >
                  <span>View Services</span>
                </button>
              </div>

              <div className="mt-7 pt-5 border-t border-[#344659]/80 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13px] sm:text-sm text-[#CBD2DA]">
                <span>{SITE.ownerName} · {SITE.structure}</span>
                <span aria-hidden="true" className="hidden sm:inline">·</span>
                <span className="tabular-nums">Checkatrade {SITE.checkatradeRating}/{SITE.checkatradeMax} from {SITE.checkatradeReviews} reviews</span>
                <span aria-hidden="true" className="hidden sm:inline">·</span>
                <span>Since {SITE.checkatradeSince}</span>
              </div>
            </div>

            <div className="lg:col-span-5 hidden lg:block">
              <div className="photo-card relative overflow-hidden bg-[#18222D] border border-[#3B4E62]">
                <div className="aspect-[4/3] overflow-hidden bg-[#18222D]">
                  <img
                    src={PHOTOS.repairs.src}
                    alt={PHOTOS.repairs.alt}
                    loading="eager"
                    referrerPolicy="no-referrer"
                    className="photo-card-img w-full h-full object-cover block"
                  />
                </div>
                <div className="px-4 py-2.5 bg-[#0D1319]/92 border-t border-[#2D3C4D] flex items-center justify-between text-[13px] font-mono text-[#CBD2DA]">
                  <span>{PHOTOS.repairs.caption}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02: Trust strip with verified Checkatrade facts */}
      <section id="home-section-02" className="bg-[#FAF9F6] border-b border-[#D6D5CF]">
        <TrustMarquee dark />

        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
              <SectionHeading
                number="02"
                title="Verified Checkatrade facts"
                subtitle="Every figure below reflects the published Checkatrade profile for Advanced Roofing & Building — nothing estimated, rounded up, or invented."
              />
              <button
                type="button"
                onClick={() => onNavigate('reviews')}
                className="inline-flex items-center gap-2 text-[15px] font-display font-semibold text-[#9E4125] hover:text-[#141B22] transition-colors shrink-0 min-h-[44px]"
              >
                <span>See full reviews summary</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#D6D5CF] bg-white divide-y sm:divide-y-0 sm:divide-x divide-[#D6D5CF]">
            <Reveal delayMs={0} className="p-6 sm:p-7 lg:p-8 min-w-0">
              <p className="text-[13px] font-mono tracking-wider text-[#5F6974]">
                Aggregate Rating
              </p>
              <p className="mt-2 font-display text-4xl lg:text-5xl font-extrabold text-[#141B22] tracking-tight tabular-nums">
                <CounterMetric target={10} suffix="/10" />
              </p>
              <p className="mt-2 text-base text-[#434D58] leading-relaxed">
                Checkatrade rating across published customer feedback.
              </p>
            </Reveal>

            <Reveal delayMs={80} className="p-6 sm:p-7 lg:p-8 min-w-0">
              <p className="text-[13px] font-mono tracking-wider text-[#5F6974]">
                Published Feedback
              </p>
              <p className="mt-2 font-display text-4xl lg:text-5xl font-extrabold text-[#141B22] tracking-tight tabular-nums">
                <CounterMetric target={132} />
              </p>
              <p className="mt-2 text-base text-[#434D58] leading-relaxed">
                Reviews recorded on Checkatrade for this business.
              </p>
            </Reveal>

            <Reveal delayMs={160} className="p-6 sm:p-7 lg:p-8 min-w-0">
              <p className="text-[13px] font-mono tracking-wider text-[#5F6974]">
                Member Since
              </p>
              <p className="mt-2 font-display text-3xl lg:text-[2.15rem] font-extrabold text-[#141B22] tracking-tight leading-tight">
                {SITE.checkatradeSince}
              </p>
              <p className="mt-2 text-base text-[#434D58] leading-relaxed">
                Continuous Checkatrade profile starting June 2020.
              </p>
            </Reveal>

            <Reveal delayMs={240} className="p-6 sm:p-7 lg:p-8 min-w-0">
              <p className="text-[13px] font-mono tracking-wider text-[#5F6974]">
                Business Structure
              </p>
              <p className="mt-2 font-display text-2xl lg:text-[1.7rem] font-extrabold text-[#9E4125] tracking-tight leading-tight">
                {SITE.structure}
              </p>
              <p className="mt-2 text-base text-[#434D58] leading-relaxed">
                {SITE.ownerName}, working directly across {SITE.area}.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 03: Services overview photographic cards */}
      <section
        id="home-section-03"
        className="bg-[#F4F3EF] tile-pattern-light py-16 sm:py-20 lg:py-24 border-b border-[#D6D5CF]"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10 sm:mb-12">
              <SectionHeading
                number="03"
                title="Core roofing and inspection services"
                subtitle="Five focused services covering urgent issues, planned roof replacements, masonry stacks, weatherproofing lead junctions, and roof-level aerial visibility."
              />
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-2 text-[15px] font-display font-semibold text-[#141B22] hover:text-[#9E4125] transition-colors shrink-0 min-h-[44px]"
              >
                <span>Explore all services</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
            {/* Primary wide card: Roof Repairs */}
            <Reveal delayMs={0} className="lg:col-span-7">
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="photo-card group relative w-full h-full text-left bg-[#18222D] text-[#FAF9F6] border border-[#2D3C4D] overflow-hidden flex flex-col justify-end min-h-[300px]"
              >
                <img
                  src={PHOTOS.repairs.src}
                  alt={PHOTOS.repairs.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="photo-card-img absolute inset-0 w-full h-full object-cover block"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1319]/96 via-[#111820]/72 to-[#111820]/25" />
                <div className="relative p-6 sm:p-8 lg:p-10">
                  <span className="font-mono text-[13px] text-[#E89B7F] tabular-nums">
                    01 · Pitched &amp; tiled roofs
                  </span>
                  <h3 className="mt-2 font-display text-2xl lg:text-3xl font-bold tracking-tight">
                    Roof repairs
                  </h3>
                  <p className="mt-2.5 text-base leading-[1.68] text-[#E5E8EC] max-w-[54ch]">
                    Targeted attention for slipped, cracked, or missing slates
                    and tiles, ridge issues, storm disturbance, and persistent
                    leaks. Each repair begins by confirming the actual source of
                    water ingress.
                  </p>
                  <div className="mt-5 inline-flex items-center gap-2 text-sm font-display font-semibold text-[#E89B7F] group-hover:text-white transition-colors">
                    <span>Read roof repair details</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </div>
                </div>
              </button>
            </Reveal>

            {/* Re-roofs */}
            <Reveal delayMs={80} className="lg:col-span-5">
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="photo-card group relative w-full h-full text-left bg-[#18222D] text-[#FAF9F6] border border-[#2D3C4D] overflow-hidden flex flex-col justify-end min-h-[300px]"
              >
                <img
                  src={PHOTOS.reroof.src}
                  alt={PHOTOS.reroof.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="photo-card-img absolute inset-0 w-full h-full object-cover block"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1319]/96 via-[#111820]/74 to-[#111820]/25" />
                <div className="relative p-6 sm:p-8">
                  <span className="font-mono text-[13px] text-[#E89B7F] tabular-nums">
                    02 · Full roof replacement
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight">
                    Re-roofs
                  </h3>
                  <p className="mt-2.5 text-base leading-[1.68] text-[#E5E8EC]">
                    Complete replacement of worn coverings, underlay, and timber
                    battens cleanly from ridge to eaves.
                  </p>
                  <div className="mt-5 inline-flex items-center gap-2 text-sm font-display font-semibold text-[#E89B7F] group-hover:text-white transition-colors">
                    <span>Read re-roof details</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </div>
                </div>
              </button>
            </Reveal>

            {/* Chimneys */}
            <Reveal delayMs={120} className="lg:col-span-4">
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="photo-card group relative w-full h-full text-left bg-[#18222D] text-[#FAF9F6] border border-[#2D3C4D] overflow-hidden flex flex-col justify-end min-h-[265px]"
              >
                <img
                  src={PHOTOS.chimney.src}
                  alt={PHOTOS.chimney.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="photo-card-img absolute inset-0 w-full h-full object-cover block"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1319]/96 via-[#111820]/74 to-[#111820]/22" />
                <div className="relative p-6 sm:p-7">
                  <span className="font-mono text-[13px] text-[#E89B7F] tabular-nums">
                    03 · Masonry &amp; pots
                  </span>
                  <h3 className="mt-2 font-display text-xl lg:text-2xl font-bold tracking-tight">
                    Chimneys
                  </h3>
                  <p className="mt-2 text-base leading-[1.65] text-[#E5E8EC]">
                    Stacks, mortar joints, pots, flaunching, and surrounding
                    roof junctions where exposure is highest.
                  </p>
                  <div className="mt-4 inline-flex items-center gap-2 text-sm font-display font-semibold text-[#E89B7F] group-hover:text-white transition-colors">
                    <span>Chimney work</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </div>
                </div>
              </button>
            </Reveal>

            {/* Leadwork */}
            <Reveal delayMs={180} className="lg:col-span-4">
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="photo-card group relative w-full h-full text-left bg-[#18222D] text-[#FAF9F6] border border-[#2D3C4D] overflow-hidden flex flex-col justify-end min-h-[265px]"
              >
                <img
                  src={PHOTOS.leadwork.src}
                  alt={PHOTOS.leadwork.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="photo-card-img absolute inset-0 w-full h-full object-cover block"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1319]/96 via-[#111820]/74 to-[#111820]/22" />
                <div className="relative p-6 sm:p-7">
                  <span className="font-mono text-[13px] text-[#E89B7F] tabular-nums">
                    04 · Flashing &amp; valleys
                  </span>
                  <h3 className="mt-2 font-display text-xl lg:text-2xl font-bold tracking-tight">
                    Leadwork
                  </h3>
                  <p className="mt-2 text-base leading-[1.65] text-[#E5E8EC]">
                    Stepped flashings, aprons, valleys, and wall abutments
                    formed to shed rainwater safely.
                  </p>
                  <div className="mt-4 inline-flex items-center gap-2 text-sm font-display font-semibold text-[#E89B7F] group-hover:text-white transition-colors">
                    <span>Leadwork details</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </div>
                </div>
              </button>
            </Reveal>

            {/* Free drone inspections */}
            <Reveal delayMs={240} className="lg:col-span-4">
              <button
                type="button"
                onClick={() => onNavigate('drone')}
                className="photo-card group relative w-full h-full text-left bg-[#18222D] text-white border border-[#9E4125] overflow-hidden flex flex-col justify-end min-h-[265px]"
              >
                <img
                  src={PHOTOS.drone.src}
                  alt={PHOTOS.drone.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="photo-card-img absolute inset-0 w-full h-full object-cover block"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#6E2A15]/96 via-[#9E4125]/76 to-[#111820]/30" />
                <div className="relative p-6 sm:p-7">
                  <span className="font-mono text-[13px] text-[#F3E4DE] tabular-nums">
                    05 · Aerial visibility
                  </span>
                  <h3 className="mt-2 font-display text-xl lg:text-2xl font-bold tracking-tight">
                    Free drone inspections
                  </h3>
                  <p className="mt-2 text-base leading-[1.65] text-[#FAF1EE]">
                    Clear overhead views of awkward pitches, ridges, chimneys,
                    and lead valleys before deciding on work.
                  </p>
                  <div className="mt-4 inline-flex items-center gap-2 text-sm font-display font-semibold text-white">
                    <span>See how it works</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </div>
                </div>
              </button>
            </Reveal>
          </div>
          <p className="mt-5 text-[13px] text-[#5F6974]">
            Photographs above are illustrative roofing imagery showing typical work types, not specific customer properties.
          </p>
        </div>
      </section>

      {/* SECTION 04: Free drone inspection feature */}
      <section
        id="home-section-04"
        className="bg-[#18222D] text-[#FAF9F6] tile-pattern-dark py-16 sm:py-20 lg:py-24 border-b border-[#2D3C4D] overflow-x-clip"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
            <Reveal direction="left" className="lg:col-span-6 min-w-0">
              <PhotoFrame
                src={PHOTOS.drone.src}
                alt={PHOTOS.drone.alt}
                caption={PHOTOS.drone.caption}
                aspectClass="aspect-[4/3] sm:aspect-[16/10]"
                parallax
              />
            </Reveal>

            <Reveal direction="right" className="lg:col-span-6 space-y-6 min-w-0">
              <SectionHeading
                number="04"
                title="See the roof clearly before deciding on any work"
                subtitle="From ground level, much of a pitched roof is hidden behind eaves, extensions, or neighbouring rooflines. A free drone inspection brings ridges, valleys, chimney stacks, and flashing lines into clear view before a ladder is lifted."
                dark
              />

              <ul className="space-y-3.5 text-base text-[#DCE2E8]">
                {[
                  'Highlights slipped, cracked, or displaced tiles and ridge sections',
                  'Shows mortar condition on chimney stacks, pots, and flaunching',
                  'Checks lead flashings, valley channels, and wall junctions',
                  'Provides practical visibility when buying, selling, or checking after storms',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <Check
                      className="w-4 h-4 text-[#CC6B49] shrink-0 mt-1.5"
                      aria-hidden="true"
                    />
                    <span className="leading-[1.6]">{point}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('drone')}
                  className="btn-shine inline-flex items-center justify-center gap-2.5 bg-[#B34E2E] hover:bg-[#9E4125] text-white font-display font-semibold text-[15px] px-6 py-3.5 transition-colors min-h-[48px] w-full sm:w-auto"
                >
                  <span>Drone Inspection Page</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
                <a
                  href={`${SITE.mailtoBase}?subject=${encodeURIComponent('Free Drone Inspection Enquiry')}`}
                  className="inline-flex items-center justify-center sm:justify-start gap-2 text-[15px] font-medium text-[#E5E8EC] hover:text-[#E89B7F] transition-colors min-h-[44px] w-full sm:w-auto"
                >
                  <Mail className="w-4 h-4 text-[#CC6B49] shrink-0" aria-hidden="true" />
                  <span>Email directly</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 05: Why choose Robert Strudwick / sole-trader accountability */}
      <section
        id="home-section-05"
        className="bg-[#FAF9F6] py-16 sm:py-20 lg:py-24 hatch-pattern-light"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-start">
            <Reveal className="lg:col-span-5 space-y-6 min-w-0">
              <SectionHeading
                number="05"
                title="Direct accountability with a sole trader"
                subtitle="When you contact Advanced Roofing & Building, you are not routed through a call centre or handed between different sales representatives. You deal directly with Robert Strudwick from the first email through to the finished roofline."
              />
              <PhotoFrame
                src={PHOTOS.chimney.src}
                alt={PHOTOS.chimney.alt}
                caption={PHOTOS.chimney.caption}
                aspectClass="aspect-[4/3]"
              />
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 font-display text-sm font-semibold text-[#9E4125] hover:text-[#141B22] transition-colors min-h-[44px]"
                >
                  <span>About Robert Strudwick</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </Reveal>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-px bg-[#D6D5CF] border border-[#D6D5CF]">
              {[
                {
                  index: '01',
                  title: 'One point of contact',
                  body: 'Your email is read and answered by Robert Strudwick, so property details, roof symptoms, and photos stay with the person attending.',
                },
                {
                  index: '02',
                  title: 'Straightforward assessment',
                  body: 'Findings are explained plainly alongside what can be seen from ground level or aerial drone imagery, without unnecessary technical jargon.',
                },
                {
                  index: '03',
                  title: 'Local Woking & Guildford focus',
                  body: 'Work is concentrated across Woking and Guildford rather than spread across distant regions, keeping communication simple and practical.',
                },
                {
                  index: '04',
                  title: 'Public Checkatrade track record',
                  body: 'A 10/10 rating from 132 reviews and membership since June 2020 give you an independent place to look before sending an enquiry.',
                },
              ].map((item, idx) => (
                <Reveal
                  key={item.index}
                  delayMs={idx * 70}
                  className="bg-white p-6 sm:p-7 lg:p-8 min-w-0"
                >
                  <span className="font-mono text-[13px] text-[#9E4125] tabular-nums">
                    {item.index}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#141B22]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-base leading-[1.68] text-[#434D58]">
                    {item.body}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06: Enquiry call-to-action */}
      <EnquiryBand
        sectionNumber="06"
        heading="Ready to describe your roof issue or request a drone inspection?"
        copy="Send your town (Woking or Guildford), the problem you have noticed, and any helpful access notes or photos. Use the structured form to prepare a pre-filled email, or email Robert Strudwick directly."
        primaryLabel="Prepare Email Enquiry"
        onOpenContact={() => onNavigate('contact')}
        mailtoSubject="Roofing Enquiry — Woking / Guildford"
        bgPhoto={PHOTOS.rooftops.src}
        bgAlt={PHOTOS.rooftops.alt}
      />
    </div>
  );
}
