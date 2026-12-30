import React from 'react';
import { ArrowRight, Check, Minus } from 'lucide-react';
import { PageId, PHOTOS, SITE } from '../data/site';
import {
  AccordionEntry,
  AccordionList,
  EnquiryBand,
  Reveal,
  SectionHeading,
} from '../components/UI';
import { HeroBackdropPhoto, PhotoFrame } from '../components/Photo';

interface DronePageProps {
  onNavigate: (page: PageId, preselectedService?: string) => void;
}

const WHEN_TO_REQUEST: AccordionEntry[] = [
  {
    id: 'leaks',
    title: 'Active or recurring leaks',
    body: 'Watermarks on ceilings or dampness in a loft rarely sit directly underneath the opening in the roof covering. Overhead imagery traces tiles, valleys, and junctions above the affected room so the probable path is investigated properly.',
    detail: 'Helpful to include: which room or ceiling area is affected and whether water appears during heavy or wind-driven rain.',
  },
  {
    id: 'slipped-tiles',
    title: 'Slipped, cracked, or missing tiles',
    body: 'A single displaced tile spotted in the garden or from the driveway can hide neighbouring tiles that have lifted or shifted higher up the slope. A drone pass covers the full pitch evenly without disturbing fragile tiles underfoot.',
    detail: 'Helpful to include: which elevation faces the area where debris or tiles were noticed.',
  },
  {
    id: 'chimney-lead',
    title: 'Chimney stack and leadwork concerns',
    body: 'Rear faces of chimney stacks, hidden back gutters, lead aprons, and upper ridge lines are some of the hardest parts of a house to inspect from the ground. Aerial views make mortar condition and stepped flashing easier to review.',
    detail: 'Helpful to include: whether the chimney is shared, central on the ridge, or on a gable wall.',
  },
  {
    id: 'buying-selling',
    title: 'Buying or selling a property',
    body: 'If you are preparing to move in or put a home on the market across Woking or Guildford, seeing the actual roofline before committing to work helps remove guesswork around visible roof, chimney, and flashing condition.',
    detail: 'Helpful to include: the town area and any particular sections mentioned or visible from outside.',
  },
  {
    id: 'storm-damage',
    title: 'After high winds or heavy storms',
    body: 'Strong weather can loosen ridge tiles, lift exposed edges, or blow debris into roof valleys without leaving obvious marks on the front elevation. An overhead inspection checks the slopes you cannot normally see from street level.',
    detail: 'Helpful to include: whether anything came loose during the storm or any new noises or drips have started.',
  },
];

export function DronePage({ onNavigate }: DronePageProps) {
  return (
    <div className="page-enter">
      {/* SECTION 01: Hero on free drone inspections */}
      <section
        id="drone-section-01"
        className="relative bg-[#111820] text-[#FAF9F6] overflow-hidden border-b border-[#2D3C4D]"
      >
        <HeroBackdropPhoto
          src={PHOTOS.drone.src}
          alt={PHOTOS.drone.alt}
          objectPosition="object-[50%_46%]"
          overlayClass="bg-gradient-to-r from-[#0C1219]/92 via-[#0C1219]/70 via-48% to-[#111820]/22"
        />

        <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 min-w-0">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] font-mono tracking-wider text-[#E89B7F] mb-4">
                <span>Section 01</span>
                <span aria-hidden="true">·</span>
                <span>Free Drone Inspections</span>
                <span aria-hidden="true">·</span>
                <span>{SITE.area}</span>
              </div>
              <h1 className="font-display text-[clamp(1.9rem,6vw,3.45rem)] font-extrabold leading-[1.08] tracking-tight break-words">
                Free drone inspections for clear roof-level evidence
              </h1>
              <p className="mt-5 text-base sm:text-[17px] leading-[1.68] text-[#DCE2E8] max-w-[56ch]">
                Most roofing problems sit out of plain sight — behind gables,
                above extensions, or along rear slopes facing away from the
                street. {SITE.businessName} offers free drone inspections across{' '}
                {SITE.area} so you can see the roof condition before deciding on
                repairs or further work.
              </p>
              <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('contact', 'Free drone inspection')}
                  className="btn-shine inline-flex items-center justify-center gap-2.5 bg-[#B34E2E] hover:bg-[#9E4125] text-white font-display font-semibold text-[15px] px-6 py-4 transition-colors min-h-[48px] w-full sm:w-auto text-center"
                >
                  <span>Request a Free Inspection</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
                <a
                  href={`${SITE.mailtoBase}?subject=${encodeURIComponent('Free Drone Inspection Request')}`}
                  className="inline-flex items-center justify-center bg-[#111820]/80 border border-[#46596D] hover:border-[#CC6B49] text-[#FAF9F6] font-medium text-sm sm:text-[15px] px-5 py-4 transition-colors min-h-[48px] w-full sm:w-auto max-w-full text-center break-all sm:break-normal"
                >
                  <span>{SITE.email}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 min-w-0">
              <PhotoFrame
                src={PHOTOS.drone.src}
                alt={PHOTOS.drone.alt}
                caption={PHOTOS.drone.caption}
                aspectClass="aspect-[4/3] sm:aspect-[16/10]"
                objectPosition="object-[50%_50%]"
                className="border-[#4A5E73] shadow-2xl"
                lazy={false}
                parallax
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02: What a drone inspection can show */}
      <section
        id="drone-section-02"
        className="bg-[#FAF9F6] py-16 sm:py-20 lg:py-24 border-b border-[#D6D5CF]"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              number="02"
              title="What a drone inspection can show"
              subtitle="An overhead pass captures angles that are simply invisible from the pavement, garden, or loft hatch — focusing on the key areas where weatherwear typically starts."
            />
          </Reveal>

          {/* Supporting photographic strip */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
            <PhotoFrame
              src={PHOTOS.drone.src}
              alt={PHOTOS.drone.alt}
              caption={PHOTOS.drone.caption}
              aspectClass="aspect-[4/3]"
            />
            <PhotoFrame
              src={PHOTOS.chimney.src}
              alt={PHOTOS.chimney.alt}
              caption="Illustrative photo · Chimney stack and mortar joints"
              aspectClass="aspect-[4/3]"
            />
            <PhotoFrame
              src={PHOTOS.leadwork.src}
              alt={PHOTOS.leadwork.alt}
              caption="Illustrative photo · Lead flashing and valley channel"
              aspectClass="aspect-[4/3]"
            />
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#D6D5CF] border border-[#D6D5CF]">
            {[
              {
                num: '01',
                title: 'Slipped, cracked & missing tiles',
                body: 'Spot displaced tiles or slates across full slopes, including upper courses above conservatories, porches, or narrow side passages.',
              },
              {
                num: '02',
                title: 'Ridge, hip & verge lines',
                body: 'View the highest junctions along the roofline where wind uplift and weathered mortar bedding commonly appear first.',
              },
              {
                num: '03',
                title: 'Chimney stacks & flaunching',
                body: 'Inspect the rear and upper faces of brick stacks, mortar joints, pots, and crown surfaces that cannot be viewed clearly from below.',
              },
              {
                num: '04',
                title: 'Lead flashings & aprons',
                body: 'Check stepped flashings along gable walls, chimney bases, and flat-to-pitched junctions for lifted, split, or open edges.',
              },
              {
                num: '05',
                title: 'Roof valleys & channels',
                body: 'See debris buildup, blocked channels, or worn junctions inside internal valleys where rainwater concentrates during heavy downpours.',
              },
              {
                num: '06',
                title: 'Hard-to-reach rear elevations',
                body: 'Gain clear overhead sightlines on steep pitches, tall elevations, and awkward extensions without setting up heavy access first.',
              },
            ].map((item, idx) => (
              <Reveal key={item.num} delayMs={idx * 60} className="bg-white p-6 sm:p-7 lg:p-8 min-w-0">
                <span className="font-mono text-[13px] text-[#9E4125] tabular-nums">
                  {item.num}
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
      </section>

      {/* SECTION 03: Benefits vs guesswork from the ground */}
      <section
        id="drone-section-03"
        className="bg-[#F4F3EF] tile-pattern-light py-16 sm:py-20 lg:py-24 border-b border-[#D6D5CF]"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              number="03"
              title="Aerial clarity compared with guesswork from the ground"
              subtitle="Looking up from a driveway only tells part of the story. Comparing the two approaches shows why starting with clear visual evidence helps you make better-informed decisions."
            />
          </Reveal>

          {(() => {
            const rows = [
              {
                factor: 'Upper slopes & ridges',
                drone: 'Direct overhead angles across the entire ridge and upper tile courses.',
                ground: 'Severely foreshortened angle; ridges and back faces are often hidden.',
              },
              {
                factor: 'Chimneys & rear faces',
                drone: 'Shows mortar joints, pots, flaunching, and rear aprons clearly.',
                ground: 'Only the lower front edge may be visible from street level.',
              },
              {
                factor: 'Lead valleys & extensions',
                drone: 'Looks straight down into valleys and flat-to-pitched junctions.',
                ground: 'Valleys and junctions sit behind parapets, eaves, or adjacent walls.',
              },
              {
                factor: 'Tile disturbance',
                drone: 'Non-invasive visual pass with no foot traffic across older tiles.',
                ground: 'No disturbance, but relies on assumptions about unseen areas.',
              },
              {
                factor: 'Informed decision making',
                drone: 'You can discuss concrete observations before committing to work.',
                ground: 'Higher risk of missing the real cause or guessing the extent of repair.',
              },
            ];

            return (
              <Reveal delayMs={80} className="mt-10">
                {/* Mobile stacked comparison cards (no sideways scroll) */}
                <div className="md:hidden space-y-4">
                  {rows.map((row) => (
                    <article
                      key={row.factor}
                      className="bg-white border border-[#D6D5CF] overflow-hidden"
                    >
                      <div className="bg-[#18222D] text-[#FAF9F6] px-5 py-3.5 border-b border-[#2D3C4D]">
                        <h3 className="font-display text-base font-bold">
                          {row.factor}
                        </h3>
                      </div>
                      <div className="divide-y divide-[#E3E2DC]">
                        <div className="p-5">
                          <p className="text-[13px] font-mono font-semibold text-[#9E4125] mb-1.5">
                            Free drone inspection
                          </p>
                          <p className="text-base leading-[1.6] text-[#1E2731] flex items-start gap-2.5">
                            <Check className="w-4 h-4 text-[#9E4125] shrink-0 mt-1.5" aria-hidden="true" />
                            <span>{row.drone}</span>
                          </p>
                        </div>
                        <div className="p-5 bg-[#FAF9F6]">
                          <p className="text-[13px] font-mono font-medium text-[#5F6974] mb-1.5">
                            Ground-level view only
                          </p>
                          <p className="text-base leading-[1.6] text-[#434D58] flex items-start gap-2.5">
                            <Minus className="w-4 h-4 text-[#8A939E] shrink-0 mt-1.5" aria-hidden="true" />
                            <span>{row.ground}</span>
                          </p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Tablet / desktop 3-column comparison table */}
                <div className="hidden md:block overflow-x-auto border border-[#D6D5CF] bg-white">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#18222D] text-[#FAF9F6] border-b border-[#2D3C4D]">
                        <th className="py-4 px-6 font-display text-sm font-semibold w-[28%]">
                          Inspection factor
                        </th>
                        <th className="py-4 px-6 font-display text-sm font-semibold w-[36%] text-[#E89B7F]">
                          Free drone inspection
                        </th>
                        <th className="py-4 px-6 font-display text-sm font-semibold w-[36%] text-[#CBD2DA]">
                          Ground-level view only
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E3E2DC] text-base">
                      {rows.map((row) => (
                        <tr key={row.factor} className="align-top hover:bg-[#FAF9F6] transition-colors">
                          <td className="py-4 px-6 font-display font-semibold text-[#141B22]">
                            {row.factor}
                          </td>
                          <td className="py-4 px-6 text-[#1E2731]">
                            <span className="inline-flex items-start gap-2.5">
                              <Check className="w-4 h-4 text-[#9E4125] shrink-0 mt-1.5" aria-hidden="true" />
                              <span>{row.drone}</span>
                            </span>
                          </td>
                          <td className="py-4 px-6 text-[#5F6974]">
                            <span className="inline-flex items-start gap-2.5">
                              <Minus className="w-4 h-4 text-[#8A939E] shrink-0 mt-1.5" aria-hidden="true" />
                              <span>{row.ground}</span>
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Reveal>
            );
          })()}
        </div>
      </section>

      {/* SECTION 04: Step-by-step process */}
      <section
        id="drone-section-04"
        className="bg-[#18222D] text-[#FAF9F6] tile-pattern-dark py-16 sm:py-20 lg:py-24 border-b border-[#2D3C4D]"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              number="04"
              title="Step-by-step drone inspection process"
              subtitle="Simple, straightforward, and handled directly by Robert Strudwick from first email through to discussing what the inspection shows."
              dark
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {[
              {
                step: '01',
                title: 'Email your enquiry',
                body: 'Get in touch via advancedroofing79@gmail.com with whether the property is in Woking or Guildford, the symptom you have noticed, and any access notes.',
              },
              {
                step: '02',
                title: 'Arrange the visit',
                body: 'Agree a convenient time directly with Robert Strudwick, taking weather and safe flying conditions into account.',
              },
              {
                step: '03',
                title: 'Carry out the aerial pass',
                body: 'Observe key elevations, ridges, chimneys, valleys, and lead junctions systematically without disturbing fragile roof coverings.',
              },
              {
                step: '04',
                title: 'Review clear findings',
                body: 'Talk plainly through what was seen on the roofline so you understand whether action is needed and which service fits best.',
              },
            ].map((item, idx) => (
              <Reveal
                key={item.step}
                delayMs={idx * 80}
                className="relative bg-[#111820] border border-[#2D3C4D] p-6 sm:p-7 flex flex-col justify-between min-w-0"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-[13px] text-[#CC6B49] tabular-nums shrink-0">
                      Step {item.step}
                    </span>
                    <span className="h-px flex-1 ml-4 bg-[#2D3C4D]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#FAF9F6]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-base leading-[1.68] text-[#CBD2DA] break-words">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05: When to request one (interactive accordion) */}
      <section
        id="drone-section-05"
        className="bg-[#FAF9F6] py-16 sm:py-20 lg:py-24 border-b border-[#D6D5CF]"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
            <Reveal className="lg:col-span-5 min-w-0">
              <SectionHeading
                number="05"
                title="When to request a free drone inspection"
                subtitle="Five common situations where seeing the roof clearly from above helps take the guesswork out of your next step."
              />
              <p className="mt-5 text-[15px] leading-[1.68] text-[#5F6974] max-w-[46ch]">
                Select any scenario to see what an overhead inspection looks for
                and what details are helpful to include when you email.
              </p>
            </Reveal>

            <Reveal delayMs={80} className="lg:col-span-7 min-w-0">
              <AccordionList items={WHEN_TO_REQUEST} defaultOpenId="leaks" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 06: Request CTA */}
      <EnquiryBand
        sectionNumber="06"
        heading="Request your free drone inspection in Woking or Guildford"
        copy="Send your property town, what has prompted the check, and any access notes using the contact form or direct email link below."
        primaryLabel="Request via Contact Form"
        onOpenContact={() => onNavigate('contact', 'Free drone inspection')}
        mailtoSubject="Free Drone Inspection Request"
        bgPhoto={PHOTOS.drone.src}
        bgAlt={PHOTOS.drone.alt}
      />
    </div>
  );
}
