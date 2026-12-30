import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { PageId, PHOTOS, SITE } from '../data/site';
import { EnquiryBand, Reveal, SectionHeading } from '../components/UI';
import { HeroBackdropPhoto, PhotoFrame } from '../components/Photo';

interface AboutPageProps {
  onNavigate: (page: PageId, preselectedService?: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="page-enter">
      {/* SECTION 01: About hero */}
      <section
        id="about-section-01"
        className="relative bg-[#111820] text-[#FAF9F6] overflow-hidden border-b border-[#2D3C4D]"
      >
        <HeroBackdropPhoto
          src={PHOTOS.repairs.src}
          alt={PHOTOS.repairs.alt}
          overlayClass="bg-gradient-to-r from-[#0C1219]/94 via-[#111820]/86 to-[#111820]/58"
        />

        <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-22">
          <div className="max-w-3xl min-w-0">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] font-mono tracking-wider text-[#E89B7F] mb-4">
              <span>Section 01</span>
              <span aria-hidden="true">·</span>
              <span>About</span>
              <span aria-hidden="true">·</span>
              <span>{SITE.ownerName}</span>
            </div>
            <h1 className="font-display text-[clamp(1.9rem,6vw,3.45rem)] font-extrabold leading-[1.08] tracking-tight break-words">
              Straightforward roofing under one name: Robert Strudwick
            </h1>
            <p className="mt-5 text-base sm:text-[17px] leading-[1.68] text-[#DCE2E8] max-w-[62ch]">
              {SITE.businessName} operates as a sole trader serving {SITE.area}.
              The website states only verifiable facts — no inflated claims, no
              borrowed credentials, and no layers between your enquiry and the
              person inspecting your roof.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 02: Robert Strudwick, sole trader — direct accountability */}
      <section
        id="about-section-02"
        className="bg-[#FAF9F6] py-16 sm:py-20 lg:py-24 border-b border-[#D6D5CF]"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-start">
            <Reveal className="lg:col-span-6 space-y-5">
              <SectionHeading
                number="02"
                title="Sole trader — direct accountability from first email to finish"
                subtitle="Operating as a sole trader means there is no ambiguity about who stands behind every conversation, inspection, and repair."
              />
              <p className="text-base leading-[1.72] text-[#434D58] max-w-[62ch] break-words">
                When a homeowner emails <span className="break-all">{SITE.email}</span>, the message goes straight
                to {SITE.ownerName}. Property notes, photos, and access details
                do not get lost between departments, and the person reviewing
                your roof condition is the same person who explains what needs
                doing.
              </p>
              <p className="text-base leading-[1.72] text-[#434D58] max-w-[62ch]">
                That single line of responsibility suits roofing particularly
                well: small choices at a ridge, chimney stack, or lead abutment
                make a lasting difference to how well a roof handles wet and
                windy weather.
              </p>
            </Reveal>

            <Reveal delayMs={80} className="lg:col-span-6 min-w-0">
              <div className="bg-white border border-[#D6D5CF] p-6 sm:p-8 space-y-5">
                <h3 className="font-display text-lg font-bold text-[#141B22]">
                  What direct sole-trader working means for you
                </h3>
                <ul className="space-y-4">
                  {[
                    {
                      title: 'Direct communication',
                      detail: 'Every question about your roof is answered directly by Robert Strudwick rather than through an office intermediary.',
                    },
                    {
                      title: 'Consistent standards on the roof',
                      detail: 'The same expectation of tidy, methodical workmanship applies whether the job is a slipped tile or a complete re-roof.',
                    },
                    {
                      title: 'Clear scope before starting',
                      detail: 'Free drone inspections allow you to see roof-level concerns clearly so you understand the reasoning behind recommended work.',
                    },
                    {
                      title: 'Transparent public record',
                      detail: 'Checkatrade membership since June 2020 with a 10/10 rating from 132 reviews gives homeowners a clear independent reference.',
                    },
                  ].map((item) => (
                    <li key={item.title} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-[#9E4125] shrink-0 mt-1" aria-hidden="true" />
                      <div>
                        <p className="font-display text-base font-bold text-[#141B22]">
                          {item.title}
                        </p>
                        <p className="mt-1 text-base leading-[1.6] text-[#434D58]">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 03: Woking & Guildford service area */}
      <section
        id="about-section-03"
        className="bg-[#F4F3EF] tile-pattern-light py-16 sm:py-20 lg:py-24 border-b border-[#D6D5CF] overflow-x-clip"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
            <Reveal direction="left" className="lg:col-span-6">
              <PhotoFrame
                src={PHOTOS.rooftops.src}
                alt={PHOTOS.rooftops.alt}
                caption={PHOTOS.rooftops.caption}
                aspectClass="aspect-[4/3]"
                parallax
              />
            </Reveal>

            <Reveal direction="right" className="lg:col-span-6 space-y-5">
              <SectionHeading
                number="03"
                title="Serving Woking and Guildford"
                subtitle="Keeping work centred on Woking and Guildford keeps response practical and focuses day-to-day roofing work close to home."
              />
              <p className="text-base leading-[1.72] text-[#434D58] max-w-[60ch]">
                Whether your property is in Woking or Guildford, all five
                services are available: roof repairs, re-roofs, chimneys,
                leadwork, and free drone inspections. Simply mention your town
                when sending an email enquiry so arrangements can be discussed
                smoothly.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-white border border-[#D6D5CF] p-5">
                  <h3 className="font-display text-base font-bold text-[#141B22]">
                    Woking
                  </h3>
                  <p className="mt-1.5 text-base leading-[1.6] text-[#434D58]">
                    Roof repairs, re-roofs, chimney work, leadwork, and free
                    drone inspections across Woking.
                  </p>
                </div>
                <div className="bg-white border border-[#D6D5CF] p-5">
                  <h3 className="font-display text-base font-bold text-[#141B22]">
                    Guildford
                  </h3>
                  <p className="mt-1.5 text-base leading-[1.6] text-[#434D58]">
                    Roof repairs, re-roofs, chimney work, leadwork, and free
                    drone inspections across Guildford.
                  </p>
                </div>
              </div>
              <p className="text-[13px] text-[#5F6974]">
                Photograph shown is illustrative imagery of typical residential rooflines, not a specific property or address.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 04: Approach to roofing work */}
      <section
        id="about-section-04"
        className="bg-[#18222D] text-[#FAF9F6] tile-pattern-dark py-16 sm:py-20 lg:py-24 border-b border-[#2D3C4D]"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              number="04"
              title="A practical approach to roofing work"
              subtitle="Good roofing decisions start with seeing clearly what is happening on the roof rather than assuming the worst or rushing straight into work."
              dark
            />
          </Reveal>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                num: '01',
                title: 'Observe first',
                body: 'Use clear visual checks — including free drone inspections where helpful — to see ridges, tiles, chimneys, and leadwork accurately.',
              },
              {
                num: '02',
                title: 'Explain plainly',
                body: 'Describe the visible issue in everyday language so you can weigh a targeted repair against broader replacement options.',
              },
              {
                num: '03',
                title: 'Work methodically',
                body: 'Address the actual source of ingress or deterioration carefully, paying attention to laps, mortar joints, and junction detailing.',
              },
              {
                num: '04',
                title: 'Keep things straightforward',
                body: 'Direct email communication, clear next steps, and accountability resting squarely with Robert Strudwick.',
              },
            ].map((item, idx) => (
              <Reveal
                key={item.num}
                delayMs={idx * 70}
                className="bg-[#111820] border border-[#2D3C4D] p-6 sm:p-7 min-w-0"
              >
                <span className="font-mono text-[13px] text-[#CC6B49] tabular-nums">
                  {item.num}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#FAF9F6]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-base leading-[1.7] text-[#CBD2DA]">
                  {item.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05: Verified facts panel */}
      <section
        id="about-section-05"
        className="bg-[#FAF9F6] py-16 sm:py-20 lg:py-24 border-b border-[#D6D5CF]"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
              <SectionHeading
                number="05"
                title="Verified facts panel"
                subtitle="Every factual detail published about Advanced Roofing & Building on this website is listed plainly below."
              />
              <button
                type="button"
                onClick={() => onNavigate('reviews')}
                className="inline-flex items-center gap-2 font-display text-[15px] font-semibold text-[#9E4125] hover:text-[#141B22] transition-colors shrink-0 min-h-[44px]"
              >
                <span>View Reviews page</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <dl className="border border-[#D6D5CF] bg-white divide-y divide-[#E3E2DC]">
              {[
                { label: 'Business name', value: SITE.businessName },
                { label: 'Owner & structure', value: `${SITE.ownerName}, sole trader` },
                { label: 'Service area', value: SITE.area },
                { label: 'Checkatrade rating', value: `${SITE.checkatradeRating}/${SITE.checkatradeMax}` },
                { label: 'Checkatrade reviews', value: `${SITE.checkatradeReviews} reviews` },
                { label: 'Checkatrade member since', value: SITE.checkatradeSince },
                {
                  label: 'Services offered',
                  value: 'Roof repairs, re-roofs, chimneys, leadwork, free drone inspections',
                },
                { label: 'Contact email', value: SITE.email, isEmail: true },
              ].map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-6 px-5 sm:px-6 py-4 sm:py-5 items-baseline"
                >
                  <dt className="sm:col-span-4 text-[13px] sm:text-sm font-mono text-[#5F6974]">
                    {row.label}
                  </dt>
                  <dd className="sm:col-span-8 font-display text-base font-semibold text-[#141B22] tabular-nums min-w-0">
                    {row.isEmail ? (
                      <a
                        href={SITE.mailtoBase}
                        className="inline-flex items-center min-h-[44px] text-[#9E4125] hover:text-[#141B22] underline underline-offset-4 transition-colors break-all"
                      >
                        {row.value}
                      </a>
                    ) : (
                      row.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* SECTION 06: CTA */}
      <EnquiryBand
        sectionNumber="06"
        heading="Get in touch with Robert Strudwick directly"
        copy="Whether you need a roof repair, re-roof, chimney work, leadwork, or a free drone inspection in Woking or Guildford, send an email to start the conversation."
        primaryLabel="Open Contact Form"
        onOpenContact={() => onNavigate('contact')}
        mailtoSubject="Roofing Enquiry — Advanced Roofing & Building"
        bgPhoto={PHOTOS.chimney.src}
        bgAlt={PHOTOS.chimney.alt}
      />
    </div>
  );
}
