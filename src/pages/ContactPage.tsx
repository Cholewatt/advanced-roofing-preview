import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Copy, Mail } from 'lucide-react';
import {
  buildMailtoUrl,
  PageId,
  PHOTOS,
  SERVICE_OPTIONS,
  SITE,
} from '../data/site';
import { CopyEmailButton, Reveal, SectionHeading } from '../components/UI';
import { HeroBackdropPhoto, PhotoFrame } from '../components/Photo';

interface ContactPageProps {
  onNavigate: (page: PageId, preselectedService?: string) => void;
  preselectedService?: string;
}

interface FormState {
  name: string;
  email: string;
  area: 'Woking' | 'Guildford' | '';
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  area?: string;
  message?: string;
}

export function ContactPage({ onNavigate, preselectedService }: ContactPageProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    area: '',
    service: preselectedService || SERVICE_OPTIONS[0],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [composed, setComposed] = useState<{
    mailtoUrl: string;
    subject: string;
    body: string;
  } | null>(null);
  const [copiedBody, setCopiedBody] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) {
      next.name = 'Please enter your name.';
    }
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.area) {
      next.area = 'Please choose Woking or Guildford.';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please include a short description of the roof issue or inspection request.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const subject = `${form.service} Enquiry — ${form.area} (${form.name.trim()})`;
    const body = [
      `Hello Robert,`,
      ``,
      `Name: ${form.name.trim()}`,
      `Reply email: ${form.email.trim()}`,
      `Area / town: ${form.area}`,
      `Service needed: ${form.service}`,
      ``,
      `Details:`,
      form.message.trim(),
      ``,
      `(If you have any photos of the roof or access area, please attach them before sending.)`,
    ].join('\n');

    const mailtoUrl = buildMailtoUrl({ subject, body });
    setComposed({ mailtoUrl, subject, body });
    setCopiedBody(false);

    // Open the user's email client directly via mailto (no server submission)
    window.location.href = mailtoUrl;
  };

  const handleCopyDraft = async () => {
    if (!composed) return;
    const text = `To: ${SITE.email}\nSubject: ${composed.subject}\n\n${composed.body}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', 'true');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedBody(true);
    window.setTimeout(() => setCopiedBody(false), 2600);
  };

  return (
    <div className="page-enter">
      {/* SECTION 01: Contact hero */}
      <section
        id="contact-section-01"
        className="relative bg-[#111820] text-[#FAF9F6] overflow-hidden border-b border-[#2D3C4D]"
      >
        <HeroBackdropPhoto
          src={PHOTOS.leadwork.src}
          alt={PHOTOS.leadwork.alt}
          overlayClass="bg-gradient-to-r from-[#0C1219]/95 via-[#111820]/86 to-[#111820]/58"
        />

        <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-22">
          <div className="max-w-3xl min-w-0">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] font-mono tracking-wider text-[#E89B7F] mb-4">
              <span>Section 01</span>
              <span aria-hidden="true">·</span>
              <span>Contact</span>
              <span aria-hidden="true">·</span>
              <span>Email Enquiry</span>
            </div>
            <h1 className="font-display text-[clamp(1.9rem,6vw,3.45rem)] font-extrabold leading-[1.08] tracking-tight break-words">
              Email Robert Strudwick directly about your roof
            </h1>
            <p className="mt-5 text-base sm:text-[17px] leading-[1.68] text-[#DCE2E8] max-w-[62ch]">
              All enquiries for {SITE.businessName} are handled by email so
              property details, roof descriptions, and any photos stay together
              in one clear thread. Use the direct email link below or prepare a
              pre-filled email using the form on this page.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 02: Email contact card with mailto link */}
      <section
        id="contact-section-02"
        className="bg-[#FAF9F6] py-14 sm:py-16 lg:py-20 border-b border-[#D6D5CF]"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex items-center gap-3 mb-3 text-[13px] font-mono tracking-wider tabular-nums text-[#9E4125]">
              <span>Section 02</span>
              <span className="inline-block h-px w-8 sm:w-10 bg-[#9E4125]/50" aria-hidden="true" />
            </div>
            <div className="bg-white border border-[#D6D5CF] p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-7 sm:gap-8 min-w-0">
              <div className="space-y-2.5 min-w-0">
                <p className="text-[13px] font-mono tracking-wider text-[#5F6974]">
                  Direct Email Contact · {SITE.ownerName} ({SITE.structure.toLowerCase()})
                </p>
                <h2 className="font-display text-[clamp(1.25rem,5.2vw,2.25rem)] font-bold text-[#141B22] tracking-tight break-all sm:break-normal leading-tight">
                  {SITE.email}
                </h2>
                <p className="text-base text-[#434D58] max-w-[58ch] leading-relaxed">
                  Click below to open your email app addressed to{' '}
                  {SITE.businessName}, or copy the address if you prefer to
                  paste it into webmail.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0 w-full lg:w-auto">
                <a
                  href={buildMailtoUrl({
                    subject: 'Roofing Enquiry — Woking / Guildford',
                  })}
                  className="btn-shine inline-flex items-center justify-center gap-2.5 bg-[#B34E2E] hover:bg-[#9E4125] text-white font-display font-semibold text-[15px] px-6 py-4 transition-colors min-h-[48px] w-full sm:w-auto lg:min-w-[230px]"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Open Email App</span>
                </a>
                <CopyEmailButton className="w-full sm:w-auto lg:min-w-[230px] justify-center" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 03: What to include in your enquiry */}
      <section
        id="contact-section-03"
        className="bg-[#F4F3EF] tile-pattern-light py-16 sm:py-20 lg:py-24 border-b border-[#D6D5CF]"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              number="03"
              title="What to include in your enquiry"
              subtitle="Adding four short details helps Robert Strudwick understand your roof issue before replying or arranging a free drone inspection."
            />
          </Reveal>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#D6D5CF] border border-[#D6D5CF]">
            {[
              {
                num: '01',
                title: 'Property area',
                body: 'Let us know whether the property is in Woking or Guildford so visits can be planned smoothly.',
              },
              {
                num: '02',
                title: 'The problem',
                body: 'Describe what you have spotted — such as a leak, slipped tile, weathered chimney mortar, damaged leadwork, or a general condition check.',
              },
              {
                num: '03',
                title: 'Photos if available',
                body: 'Once your email app opens, feel free to attach ground-level photos of the roof elevation, chimney, or internal damp mark if you have them.',
              },
              {
                num: '04',
                title: 'Access notes',
                body: 'Mention any rear-garden gates, narrow passages, parking considerations, or extensions that affect sightlines around the building.',
              },
            ].map((item, idx) => (
              <Reveal key={item.num} delayMs={idx * 70} className="bg-white p-6 sm:p-7 lg:p-8 min-w-0">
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

      {/* SECTION 04: Enquiry form composing a pre-filled mailto email */}
      <section
        id="contact-section-04"
        className="bg-[#FAF9F6] py-16 sm:py-20 lg:py-24 border-b border-[#D6D5CF]"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
            <Reveal className="lg:col-span-5 space-y-5 min-w-0">
              <SectionHeading
                number="04"
                title="Prepare a pre-filled email enquiry"
                subtitle="This form does not submit to a remote server. When you click the button, it composes a pre-filled email addressed to advancedroofing79@gmail.com and opens it in your email app so you can review it, attach any photos, and press send."
              />
              <div className="border-t border-[#D6D5CF] pt-5 space-y-2 text-base text-[#434D58]">
                <p className="font-display font-semibold text-[#141B22]">
                  No fake form submissions
                </p>
                <p className="leading-[1.65]">
                  Your message is only sent when you press send inside your own
                  email client. If your browser blocks the automatic hand-off, a
                  direct link and one-click copy option appear immediately after
                  composing.
                </p>
              </div>
              <PhotoFrame
                src={PHOTOS.reroof.src}
                alt={PHOTOS.reroof.alt}
                caption={PHOTOS.reroof.caption}
                aspectClass="aspect-[4/3]"
              />
            </Reveal>

            <Reveal delayMs={80} className="lg:col-span-7 min-w-0">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white border border-[#D6D5CF] p-5 sm:p-8 lg:p-9 space-y-5 w-full max-w-full"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-display font-semibold text-[#141B22] mb-1.5"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      autoComplete="name"
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full px-3.5 py-3 text-base min-h-[48px] bg-[#FAF9F6] border text-[#141B22] transition-colors focus:bg-white ${
                        errors.name ? 'border-[#9E4125]' : 'border-[#C7C5BD] focus:border-[#141B22]'
                      }`}
                      placeholder="Full name"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-[13px] font-medium text-[#9E4125]" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-display font-semibold text-[#141B22] mb-1.5"
                    >
                      Your email address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      autoComplete="email"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full px-3.5 py-3 text-base min-h-[48px] bg-[#FAF9F6] border text-[#141B22] transition-colors focus:bg-white ${
                        errors.email ? 'border-[#9E4125]' : 'border-[#C7C5BD] focus:border-[#141B22]'
                      }`}
                      placeholder="you@example.com"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-[13px] font-medium text-[#9E4125]" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-area"
                      className="block text-sm font-display font-semibold text-[#141B22] mb-1.5"
                    >
                      Area / town
                    </label>
                    <select
                      id="contact-area"
                      value={form.area}
                      onChange={(e) => {
                        setForm((prev) => ({
                          ...prev,
                          area: e.target.value as FormState['area'],
                        }));
                        if (errors.area) setErrors((prev) => ({ ...prev, area: undefined }));
                      }}
                      aria-invalid={Boolean(errors.area)}
                      className={`w-full px-3.5 py-3 text-base bg-[#FAF9F6] border text-[#141B22] transition-colors focus:bg-white min-h-[48px] ${
                        errors.area ? 'border-[#9E4125]' : 'border-[#C7C5BD] focus:border-[#141B22]'
                      }`}
                    >
                      <option value="">Select town</option>
                      <option value="Woking">Woking</option>
                      <option value="Guildford">Guildford</option>
                    </select>
                    {errors.area && (
                      <p className="mt-1.5 text-[13px] font-medium text-[#9E4125]" role="alert">
                        {errors.area}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-sm font-display font-semibold text-[#141B22] mb-1.5"
                    >
                      Service needed
                    </label>
                    <select
                      id="contact-service"
                      value={form.service}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, service: e.target.value }))
                      }
                      className="w-full px-3.5 py-3 text-base bg-[#FAF9F6] border border-[#C7C5BD] focus:border-[#141B22] text-[#141B22] transition-colors focus:bg-white min-h-[48px]"
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-display font-semibold text-[#141B22] mb-1.5"
                  >
                    Message &amp; access notes
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full px-3.5 py-3 text-base bg-[#FAF9F6] border text-[#141B22] transition-colors focus:bg-white resize-y ${
                      errors.message ? 'border-[#9E4125]' : 'border-[#C7C5BD] focus:border-[#141B22]'
                    }`}
                    placeholder="Describe the roof issue (leak, slipped tiles, chimney, leadwork, or drone inspection) and any helpful access notes..."
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-[13px] font-medium text-[#9E4125]" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="btn-shine inline-flex items-center justify-center gap-2.5 bg-[#B34E2E] hover:bg-[#9E4125] text-white font-display font-semibold text-[15px] px-6 py-4 transition-colors min-h-[48px] w-full sm:w-auto"
                  >
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Compose Pre-Filled Email</span>
                  </button>
                  <p className="text-[13px] text-[#5F6974] break-all">
                    Recipient: <span className="font-mono">{SITE.email}</span>
                  </p>
                </div>

                {composed && (
                  <div
                    className="mt-6 border border-[#9E4125]/40 bg-[#FAF6F4] p-4 sm:p-5 space-y-4 min-w-0 max-w-full"
                    role="status"
                    aria-live="polite"
                  >
                    <div className="space-y-1">
                      <p className="font-display text-base font-bold text-[#141B22]">
                        Email draft prepared — review and send in your email app
                      </p>
                      <p className="text-base text-[#434D58]">
                        Nothing has been submitted to a server. If your email
                        app did not open automatically, use the button below or
                        copy the message text.
                      </p>
                    </div>
                    <pre className="text-[13px] font-mono bg-white border border-[#E3D8D3] p-3.5 whitespace-pre-wrap break-words text-[#28323D] overflow-x-auto max-h-56 max-w-full">
{`To: ${SITE.email}
Subject: ${composed.subject}

${composed.body}`}
                    </pre>
                    <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                      <a
                        href={composed.mailtoUrl}
                        className="inline-flex items-center justify-center gap-2 bg-[#141B22] hover:bg-[#233140] text-white font-display text-sm font-semibold px-5 py-3 min-h-[44px]"
                      >
                        <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Launch mailto link</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyDraft}
                        className="inline-flex items-center justify-center gap-2 border border-[#C7C5BD] hover:border-[#9E4125] bg-white text-[#141B22] font-medium text-sm px-5 py-3 min-h-[44px]"
                      >
                        {copiedBody ? (
                          <>
                            <Check className="w-4 h-4 text-[#9E4125] shrink-0" aria-hidden="true" />
                            <span>Draft copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>Copy draft text</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 05: Service-area and services reminder */}
      <section
        id="contact-section-05"
        className="bg-[#18222D] text-[#FAF9F6] tile-pattern-dark py-16 sm:py-18 lg:py-22 border-b border-[#2D3C4D]"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              number="05"
              title="Service area and services reminder"
              subtitle={`A quick confirmation of what ${SITE.businessName} covers across ${SITE.area}.`}
              dark
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <Reveal className="bg-[#111820] border border-[#2D3C4D] overflow-hidden flex flex-col min-w-0">
              <PhotoFrame
                src={PHOTOS.rooftops.src}
                alt={PHOTOS.rooftops.alt}
                caption={PHOTOS.rooftops.caption}
                aspectClass="aspect-[4/3] sm:aspect-[16/9]"
                className="border-0 border-b border-[#2D3C4D]"
              />
              <div className="p-6 sm:p-7 lg:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <p className="font-mono text-[13px] text-[#CC6B49] mb-2">
                    Service area
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#FAF9F6]">
                    {SITE.area}
                  </h3>
                  <p className="mt-3 text-base leading-[1.68] text-[#CBD2DA]">
                    All roofing enquiries and free drone inspections are focused on
                    properties in Woking and Guildford, handled directly by{' '}
                    {SITE.ownerName}, sole trader.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="mt-5 inline-flex items-center gap-2 font-display text-[15px] font-semibold text-[#E89B7F] hover:text-white transition-colors min-h-[44px]"
                >
                  <span>About the business</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </Reveal>

            <Reveal delayMs={80} className="bg-[#111820] border border-[#2D3C4D] overflow-hidden flex flex-col min-w-0">
              <PhotoFrame
                src={PHOTOS.drone.src}
                alt={PHOTOS.drone.alt}
                caption={PHOTOS.drone.caption}
                aspectClass="aspect-[4/3] sm:aspect-[16/9]"
                className="border-0 border-b border-[#2D3C4D]"
              />
              <div className="p-6 sm:p-7 lg:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <p className="font-mono text-[13px] text-[#CC6B49] mb-2">
                    Services covered
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4 mt-3 text-base text-[#E5E8EC]">
                    {[
                      'Roof repairs',
                      'Re-roofs',
                      'Chimneys',
                      'Leadwork',
                      'Free drone inspections',
                    ].map((service) => (
                      <li key={service} className="flex items-center gap-2.5">
                        <Check className="w-4 h-4 text-[#CC6B49] shrink-0" aria-hidden="true" />
                        <span>{service}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="mt-6 inline-flex items-center gap-2 font-display text-[15px] font-semibold text-[#E89B7F] hover:text-white transition-colors min-h-[44px]"
                >
                  <span>View full Services page</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 06: Final CTA / reassurance strip */}
      <section
        id="contact-section-06"
        className="relative bg-[#111820] text-[#FAF9F6] overflow-hidden py-14 sm:py-16 lg:py-20"
      >
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <img
            src={PHOTOS.rooftops.src}
            alt={PHOTOS.rooftops.alt}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-20 block"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0C1219]/96 via-[#111820]/90 to-[#111820]/84" />
        </div>
        <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-7 border border-[#344659] bg-[#141D26]/85 p-6 sm:p-10 min-w-0">
              <div className="space-y-3 min-w-0">
                <div className="flex items-center gap-3 text-[13px] font-mono tracking-wider tabular-nums text-[#E89B7F]">
                  <span>Section 06</span>
                  <span className="inline-block h-px w-8 sm:w-10 bg-[#CC6B49]/60" aria-hidden="true" />
                </div>
                <h2 className="font-display text-[clamp(1.5rem,5vw,2rem)] font-bold tracking-tight break-words">
                  Direct contact, verified Checkatrade profile
                </h2>
                <p className="text-base text-[#DCE2E8] max-w-[60ch] leading-relaxed">
                  {SITE.ownerName}, sole trader · {SITE.area} · Checkatrade{' '}
                  {SITE.checkatradeRating}/{SITE.checkatradeMax} from{' '}
                  {SITE.checkatradeReviews} reviews · Member since{' '}
                  {SITE.checkatradeSince}.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 shrink-0 w-full lg:w-auto">
                <a
                  href={SITE.mailtoBase}
                  className="btn-shine inline-flex items-center justify-center gap-2 bg-[#B34E2E] hover:bg-[#9E4125] text-white font-display font-semibold text-sm sm:text-[15px] px-5 py-3.5 transition-colors min-h-[48px] w-full sm:w-auto max-w-full text-center break-all sm:break-normal"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{SITE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('reviews')}
                  className="inline-flex items-center justify-center gap-2 border border-[#46596D] hover:border-[#CC6B49] text-[#FAF9F6] font-display font-semibold text-[15px] px-6 py-3.5 transition-colors min-h-[48px] w-full sm:w-auto"
                >
                  <span>Reviews Summary</span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
