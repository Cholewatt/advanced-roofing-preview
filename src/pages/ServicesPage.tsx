import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { PageId, PHOTOS, SITE } from '../data/site';
import { Reveal, SectionHeading } from '../components/UI';
import { HeroBackdropPhoto, PhotoFrame } from '../components/Photo';

interface ServicesPageProps {
  onNavigate: (page: PageId, preselectedService?: string) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="page-enter">
      {/* SECTION 01: Services hero/intro */}
      <section
        id="services-section-01"
        className="relative bg-[#111820] text-[#FAF9F6] overflow-hidden border-b border-[#2D3C4D]"
      >
        <HeroBackdropPhoto
          src={PHOTOS.reroof.src}
          alt={PHOTOS.reroof.alt}
          overlayClass="bg-gradient-to-r from-[#0C1219]/95 via-[#111820]/86 to-[#111820]/65"
        />

        <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
            <div className="lg:col-span-8 min-w-0">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] font-mono tracking-wider text-[#E89B7F] mb-4">
                <span>Section 01</span>
                <span aria-hidden="true">·</span>
                <span>Services</span>
                <span aria-hidden="true">·</span>
                <span>{SITE.area}</span>
              </div>
              <h1 className="font-display text-[clamp(1.9rem,6vw,3.4rem)] font-extrabold leading-[1.08] tracking-tight break-words">
                Focused roofing services built around clear inspection first
              </h1>
              <p className="mt-5 text-base sm:text-[17px] leading-[1.68] text-[#DCE2E8] max-w-[64ch]">
                {SITE.businessName} covers four core areas of hands-on roofing
                work across {SITE.area}: roof repairs, re-roofs, chimneys, and
                leadwork — supported by free drone inspections so you can see
                the condition of your roof before agreeing what needs doing.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-2.5 bg-[#0D1319]/65 border border-[#324457] p-5 sm:p-6">
              <p className="text-[13px] font-mono tracking-wider text-[#CBD2DA] mb-1">
                Jump to a service
              </p>
              {[
                { label: '02. Roof repairs', id: 'services-section-02' },
                { label: '03. Re-roofs', id: 'services-section-03' },
                { label: '04. Chimneys', id: 'services-section-04' },
                { label: '05. Leadwork', id: 'services-section-05' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpTo(item.id)}
                  className="text-left text-[15px] font-display font-semibold text-[#FAF9F6] hover:text-[#E89B7F] transition-colors py-2 min-h-[44px] flex items-center justify-between gap-3"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-4 h-4 text-[#CC6B49] shrink-0" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02: Roof repairs */}
      <section
        id="services-section-02"
        className="bg-[#FAF9F6] py-16 sm:py-20 lg:py-24 border-b border-[#D6D5CF] overflow-x-clip"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
            <Reveal direction="left" className="lg:col-span-6 space-y-5">
              <SectionHeading
                number="02"
                title="Roof repairs"
                subtitle="Small defects rarely stay small once rain and wind work underneath a covering. Repairs focus on finding the genuine entry point, correcting the affected tiles or ridge detail, and matching the surrounding slope cleanly."
              />
              <p className="text-base leading-[1.72] text-[#434D58] max-w-[62ch]">
                Whether you have spotted a damp mark on a ceiling, heard a loose
                tile after windy weather, or noticed debris resting in a gutter
                from above, an accurate look at the affected section helps avoid
                unnecessary upheaval across sound areas of the roof.
              </p>
              <ul className="space-y-3 pt-1">
                {[
                  'Slipped, cracked, broken, or missing roof tiles and slates',
                  'Disturbed ridge tiles and deteriorating mortar bedding',
                  'Localised leaks around roof slopes, eaves, and transitions',
                  'Post-storm visual checks and targeted reinstatement',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base text-[#222C37]">
                    <Check className="w-4 h-4 text-[#9E4125] shrink-0 mt-1" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => onNavigate('contact', 'Roof repairs')}
                  className="inline-flex items-center gap-2 font-display text-sm font-semibold text-[#9E4125] hover:text-[#141B22] transition-colors min-h-[44px]"
                >
                  <span>Enquire about roof repairs</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </Reveal>

            <Reveal direction="right" className="lg:col-span-6">
              <PhotoFrame
                src={PHOTOS.repairs.src}
                alt={PHOTOS.repairs.alt}
                caption={PHOTOS.repairs.caption}
                aspectClass="aspect-[4/3]"
                parallax
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 03: Re-roofs */}
      <section
        id="services-section-03"
        className="bg-[#F4F3EF] tile-pattern-light py-16 sm:py-20 lg:py-24 border-b border-[#D6D5CF] overflow-x-clip"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
            <Reveal direction="left" className="lg:col-span-6 order-2 lg:order-1">
              <PhotoFrame
                src={PHOTOS.reroof.src}
                alt={PHOTOS.reroof.alt}
                caption={PHOTOS.reroof.caption}
                aspectClass="aspect-[4/3]"
                parallax
              />
            </Reveal>

            <Reveal direction="right" className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <SectionHeading
                number="03"
                title="Re-roofs"
                subtitle="When underlay, timber battens, or widespread tile courses have deteriorated together, patching single tiles stops solving the underlying problem. A full re-roof renews the roof covering as one coherent weatherproof system."
              />
              <p className="text-base leading-[1.72] text-[#434D58] max-w-[62ch]">
                Before recommending a re-roof, {SITE.ownerName} looks closely at
                what is visible across the entire roofline — including through
                a free drone inspection where helpful — so you understand why
                replacement makes more sense than another isolated repair.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                {[
                  {
                    heading: 'Covering renewal',
                    text: 'Systematic stripping of worn coverings and re-laying of consistent tile or slate courses.',
                  },
                  {
                    heading: 'Underlay & battens',
                    text: 'Checking beneath the outer tiles so supporting battens and membrane layers work together.',
                  },
                  {
                    heading: 'Ridge & eaves finish',
                    text: 'Clean alignment across ridges, hips, verges, and lower eaves edges.',
                  },
                  {
                    heading: 'Integrated junctions',
                    text: 'Coordinating chimney and lead flashing details alongside the new roof covering.',
                  },
                ].map((block) => (
                  <div
                    key={block.heading}
                    className="bg-white border border-[#D6D5CF] p-5"
                  >
                    <h3 className="font-display text-base font-bold text-[#141B22]">
                      {block.heading}
                    </h3>
                    <p className="mt-1.5 text-base leading-[1.6] text-[#434D58]">
                      {block.text}
                    </p>
                  </div>
                ))}
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact', 'Re-roofs')}
                  className="inline-flex items-center gap-2 font-display text-sm font-semibold text-[#9E4125] hover:text-[#141B22] transition-colors min-h-[44px]"
                >
                  <span>Enquire about a re-roof</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 04: Chimneys */}
      <section
        id="services-section-04"
        className="bg-[#FAF9F6] py-16 sm:py-20 lg:py-24 border-b border-[#D6D5CF] overflow-x-clip"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
            <Reveal direction="left" className="lg:col-span-6 space-y-5">
              <SectionHeading
                number="04"
                title="Chimneys"
                subtitle="Chimney stacks sit at the highest, most exposed point of the property. Frost, driving rain, and wind wear away mortar joints and crown flaunching long before defects are easy to notice from street level."
              />
              <p className="text-base leading-[1.72] text-[#434D58] max-w-[62ch]">
                Because chimneys meet the roof slope at four separate sides,
                water staining inside an upstairs room or loft often originates
                at the stack or its base flashing. Clear inspection shows
                whether repointing, pot work, flaunching, or flashing attention
                is required.
              </p>
              <ul className="space-y-3 pt-1">
                {[
                  'Brickwork and mortar joint condition checks across every face',
                  'Repointing weathered joints where rainwater can track inside',
                  'Chimney pot stability and crown flaunching attention',
                  'Inspection of base junctions where the stack meets the roof',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base text-[#222C37]">
                    <Check className="w-4 h-4 text-[#9E4125] shrink-0 mt-1" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => onNavigate('contact', 'Chimneys')}
                  className="inline-flex items-center gap-2 font-display text-sm font-semibold text-[#9E4125] hover:text-[#141B22] transition-colors min-h-[44px]"
                >
                  <span>Enquire about chimney work</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </Reveal>

            <Reveal direction="right" className="lg:col-span-6">
              <PhotoFrame
                src={PHOTOS.chimney.src}
                alt={PHOTOS.chimney.alt}
                caption={PHOTOS.chimney.caption}
                aspectClass="aspect-[4/3]"
                parallax
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 05: Leadwork */}
      <section
        id="services-section-05"
        className="bg-[#18222D] text-[#FAF9F6] tile-pattern-dark py-16 sm:py-20 lg:py-24 border-b border-[#2D3C4D] overflow-x-clip"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
            <Reveal direction="left" className="lg:col-span-6 order-2 lg:order-1">
              <PhotoFrame
                src={PHOTOS.leadwork.src}
                alt={PHOTOS.leadwork.alt}
                caption={PHOTOS.leadwork.caption}
                aspectClass="aspect-[4/3]"
                parallax
              />
            </Reveal>

            <Reveal direction="right" className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <SectionHeading
                number="05"
                title="Leadwork"
                subtitle="Most roof leaks occur where two materials meet: brick walls meeting pitched tiles, extensions joining main elevations, dormer cheeks, and internal roof valleys. Sound leadwork keeps those junctions shedding rainwater reliably."
                dark
              />
              <p className="text-base leading-[1.72] text-[#CBD2DA] max-w-[62ch]">
                Cracked, lifted, or poorly dressed lead flashing often lets
                moisture creep behind adjacent plasterwork even when nearby
                tiles look completely intact. Careful formation, chase sealing,
                and neat overlaps matter at every angle of the roofline.
              </p>
              <ul className="space-y-3 pt-1">
                {[
                  'Stepped flashings where sloping roofs meet brickwork or gables',
                  'Front and rear apron flashings around chimneys and abutments',
                  'Valley channels guiding water where two pitched slopes intersect',
                  'Targeted replacement of split, slipped, or pulled lead sections',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base text-[#E5E8EC]">
                    <Check className="w-4 h-4 text-[#CC6B49] shrink-0 mt-1" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => onNavigate('contact', 'Leadwork')}
                  className="inline-flex items-center gap-2 font-display text-sm font-semibold text-[#E89B7F] hover:text-white transition-colors min-h-[44px]"
                >
                  <span>Enquire about leadwork</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('drone')}
                  className="inline-flex items-center gap-2 font-display text-sm font-medium text-[#CBD2DA] hover:text-white transition-colors min-h-[44px]"
                >
                  <span>Check with a free drone inspection</span>
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 06: How an enquiry works + CTA */}
      <section
        id="services-section-06"
        className="bg-[#FAF9F6] py-16 sm:py-20 lg:py-24 border-b border-[#D6D5CF]"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              number="06"
              title="How an enquiry works"
              subtitle="Every job follows a direct, predictable sequence with Robert Strudwick — starting with a straightforward email."
            />
          </Reveal>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#D6D5CF] bg-white divide-y sm:divide-y-0 sm:divide-x divide-[#D6D5CF]">
            {[
              {
                step: '01',
                title: 'Send your details',
                body: 'Email with whether your property is in Woking or Guildford, what you have noticed, and any helpful photos or access notes.',
              },
              {
                step: '02',
                title: 'Inspect clearly',
                body: 'Where roof height or angles restrict ground visibility, a free drone inspection gives an unobstructed view of the issue.',
              },
              {
                step: '03',
                title: 'Plain explanation',
                body: 'Findings are talked through clearly — whether that points to a localised repair, chimney attention, leadwork, or a re-roof.',
              },
              {
                step: '04',
                title: 'Agreed next step',
                body: 'Once the scope is clear, work is planned directly with Robert Strudwick so you always know who is attending your property.',
              },
            ].map((item, idx) => (
              <Reveal key={item.step} delayMs={idx * 70} className="p-6 sm:p-7 min-w-0">
                <span className="font-mono text-[13px] text-[#9E4125] tabular-nums">
                  Step {item.step}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#141B22]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-base leading-[1.65] text-[#434D58]">
                  {item.body}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="relative mt-10 sm:mt-12 overflow-hidden bg-[#111820] text-[#FAF9F6] border border-[#2D3C4D] p-6 sm:p-10 lg:p-12">
            <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
              <img
                src={PHOTOS.rooftops.src}
                alt={PHOTOS.rooftops.alt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-22 block"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0E151D]/95 via-[#111820]/88 to-[#111820]/82" />
            </div>
            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 items-center">
              <div className="lg:col-span-7 min-w-0">
                <h3 className="font-display text-[clamp(1.45rem,4.5vw,2rem)] font-bold tracking-tight break-words">
                  Need a repair, chimney check, leadwork, or re-roof assessment?
                </h3>
                <p className="mt-3 text-base leading-[1.68] text-[#CBD2DA] max-w-[58ch]">
                  Send your details directly to {SITE.ownerName} by email.
                  Mention if you would also like a free drone inspection to get
                  a clear view of the affected area.
                </p>
              </div>
              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3.5 min-w-0 w-full">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="btn-shine inline-flex items-center justify-center gap-2.5 bg-[#B34E2E] hover:bg-[#9E4125] text-white font-display font-semibold text-[15px] px-6 py-4 transition-colors min-h-[48px] w-full sm:w-auto lg:min-w-[250px]"
                >
                  <span>Open Contact Form</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
                <a
                  href={`${SITE.mailtoBase}?subject=${encodeURIComponent('Roofing Service Enquiry')}`}
                  className="inline-flex items-center justify-center border border-[#3E5064] hover:border-[#CC6B49] bg-[#18222D]/90 text-[#FAF9F6] font-medium text-sm sm:text-[15px] px-5 py-3.5 transition-colors min-h-[48px] w-full sm:w-auto lg:min-w-[250px] max-w-full text-center break-all sm:break-normal"
                >
                  <span>{SITE.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
