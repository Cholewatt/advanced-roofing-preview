import React, { useState } from 'react';
import { ChevronDown, Check, Copy, Mail, ArrowRight } from 'lucide-react';
import { MARQUEE_FACTS, SITE } from '../data/site';
import { useCounter, useReveal } from '../hooks/useMotion';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: 'up' | 'left' | 'right';
  delayMs?: number;
}

export function Reveal({
  children,
  className = '',
  direction = 'up',
  delayMs = 0,
}: RevealProps) {
  const { ref, visible } = useReveal<HTMLDivElement>(0.12);
  const baseClass =
    direction === 'left'
      ? 'reveal-left'
      : direction === 'right'
        ? 'reveal-right'
        : 'reveal';

  return (
    <div
      ref={ref}
      className={`${baseClass} ${visible ? 'is-visible' : ''} ${className}`}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
}

interface SectionHeadingProps {
  number: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  number,
  title,
  subtitle,
  dark = false,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  return (
    <div
      className={`min-w-0 max-w-full ${align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'} ${className}`}
    >
      <div
        className={`flex items-center gap-3 mb-3 text-[13px] font-mono tracking-wider tabular-nums ${
          align === 'center' ? 'justify-center' : ''
        } ${dark ? 'text-[#CC6B49]' : 'text-[#9E4125]'}`}
      >
        <span>Section {number}</span>
        <span
          className={`inline-block h-px w-8 sm:w-10 ${dark ? 'bg-[#CC6B49]/60' : 'bg-[#9E4125]/50'}`}
          aria-hidden="true"
        />
      </div>
      <h2
        className={`font-display text-[clamp(1.6rem,5.2vw,2.65rem)] font-bold leading-[1.12] tracking-tight break-words ${
          dark ? 'text-[#FAF9F6]' : 'text-[#141B22]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base leading-[1.68] max-w-[65ch] break-words ${
            align === 'center' ? 'mx-auto' : ''
          } ${dark ? 'text-[#CBD2DA]' : 'text-[#434D58]'}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function CounterMetric({
  target,
  suffix = '',
  prefix = '',
  className = '',
}: {
  target: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}) {
  const { ref, visible } = useReveal<HTMLSpanElement>(0.2);
  const current = useCounter(target, visible, 1150);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {current}
      {suffix}
    </span>
  );
}

export function TrustMarquee({ dark = true }: { dark?: boolean }) {
  const items = [...MARQUEE_FACTS, ...MARQUEE_FACTS];

  return (
    <div
      className={`marquee-wrap w-full max-w-full overflow-hidden border-y ${
        dark
          ? 'border-[#2D3C4D] bg-[#18222D] text-[#E5E8EC]'
          : 'border-[#D6D5CF] bg-[#FAF9F6] text-[#28323D]'
      }`}
      aria-label="Verified Checkatrade and business summary"
    >
      <div className="marquee-track py-3.5 items-center gap-8 sm:gap-10">
        {items.map((fact, idx) => (
          <div
            key={`${fact}-${idx}`}
            className="flex items-center gap-8 sm:gap-10 whitespace-nowrap shrink-0 text-[13px] sm:text-sm font-medium tracking-wide"
          >
            <span>{fact}</span>
            <span
              className="inline-block w-1.5 h-1.5 rotate-45 bg-[#CC6B49]"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export interface AccordionEntry {
  id: string;
  title: string;
  body: string;
  detail?: string;
}

export function AccordionList({
  items,
  dark = false,
  defaultOpenId,
}: {
  items: AccordionEntry[];
  dark?: boolean;
  defaultOpenId?: string;
}) {
  const [openId, setOpenId] = useState<string | null>(
    defaultOpenId ?? items[0]?.id ?? null
  );

  return (
    <div
      className={`divide-y border-y ${
        dark ? 'divide-[#2D3C4D] border-[#2D3C4D]' : 'divide-[#D6D5CF] border-[#D6D5CF]'
      }`}
    >
      {items.map((item, idx) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              id={`acc-btn-${item.id}`}
              aria-expanded={isOpen}
              aria-controls={`acc-panel-${item.id}`}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className={`w-full flex items-center justify-between gap-3 py-5 text-left transition-colors min-h-[52px] ${
                dark
                  ? 'text-[#FAF9F6] hover:text-[#E89B7F]'
                  : 'text-[#141B22] hover:text-[#9E4125]'
              }`}
            >
              <span className="flex items-baseline gap-3 sm:gap-4 min-w-0">
                <span
                  className={`font-mono text-[13px] tabular-nums shrink-0 ${
                    dark ? 'text-[#CC6B49]' : 'text-[#9E4125]'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="font-display text-[17px] sm:text-lg font-semibold leading-snug break-words min-w-0">
                  {item.title}
                </span>
              </span>
              <ChevronDown
                className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                  isOpen ? 'rotate-180' : ''
                } ${dark ? 'text-[#CC6B49]' : 'text-[#9E4125]'}`}
                aria-hidden="true"
              />
            </button>
            <div
              id={`acc-panel-${item.id}`}
              role="region"
              aria-labelledby={`acc-btn-${item.id}`}
              className="accordion-content"
              data-open={isOpen}
            >
              <div className="accordion-inner">
                <div className="pb-6 pl-0 sm:pl-9 pr-1 sm:pr-4 space-y-2.5">
                  <p
                    className={`text-base leading-[1.68] max-w-[68ch] ${
                      dark ? 'text-[#CBD2DA]' : 'text-[#434D58]'
                    }`}
                  >
                    {item.body}
                  </p>
                  {item.detail && (
                    <p
                      className={`text-sm leading-[1.62] ${
                        dark ? 'text-[#9EAAB7]' : 'text-[#5F6974]'
                      }`}
                    >
                      {item.detail}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function CopyEmailButton({
  className = '',
  dark = false,
}: {
  className?: string;
  dark?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = SITE.email;
      textarea.setAttribute('readonly', 'true');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center justify-center gap-2 px-5 py-3 text-[15px] font-medium border transition-colors max-w-full min-h-[48px] ${
        dark
          ? 'border-[#3E5064] text-[#FAF9F6] hover:border-[#CC6B49] hover:text-[#FAF9F6] bg-[#18222D]'
          : 'border-[#C7C5BD] text-[#141B22] hover:border-[#9E4125] hover:text-[#9E4125] bg-[#FAF9F6]'
      } ${className}`}
      aria-label={`Copy email address ${SITE.email}`}
    >
      {copied ? (
        <>
          <Check className="w-4 h-4 text-[#CC6B49]" aria-hidden="true" />
          <span>Email copied</span>
        </>
      ) : (
        <>
          <Copy className="w-4 h-4" aria-hidden="true" />
          <span>Copy address</span>
        </>
      )}
    </button>
  );
}

export function EnquiryBand({
  sectionNumber,
  heading,
  copy,
  primaryLabel = 'Go to Contact Form',
  onOpenContact,
  mailtoSubject,
  mailtoBody,
  bgPhoto,
  bgAlt = '',
}: {
  sectionNumber: string;
  heading: string;
  copy: string;
  primaryLabel?: string;
  onOpenContact: () => void;
  mailtoSubject?: string;
  mailtoBody?: string;
  bgPhoto?: string;
  bgAlt?: string;
}) {
  const href = mailtoSubject || mailtoBody
    ? `${SITE.mailtoBase}?subject=${encodeURIComponent(mailtoSubject ?? 'Roofing Enquiry')}&body=${encodeURIComponent(mailtoBody ?? '')}`
    : SITE.mailtoBase;

  return (
    <section
      id={`section-${sectionNumber}`}
      className="relative bg-[#111820] text-[#FAF9F6] overflow-hidden border-t border-[#2D3C4D]"
    >
      {bgPhoto && (
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <img
            src={bgPhoto}
            alt={bgAlt}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-22 block"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0E151D]/95 via-[#111820]/88 to-[#111820]/82" />
        </div>
      )}
      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-7 min-w-0">
              <div className="flex items-center gap-3 mb-3 text-[13px] font-mono tracking-wider tabular-nums text-[#CC6B49]">
                <span>Section {sectionNumber}</span>
                <span className="inline-block h-px w-8 sm:w-10 bg-[#CC6B49]/60" aria-hidden="true" />
              </div>
              <h2 className="font-display text-[clamp(1.65rem,5.2vw,2.75rem)] font-bold leading-[1.12] tracking-tight text-[#FAF9F6] break-words">
                {heading}
              </h2>
              <p className="mt-4 text-base leading-[1.68] text-[#CBD2DA] max-w-[60ch]">
                {copy}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-[#BAC3CE]">
                <span>{SITE.ownerName} · {SITE.structure}</span>
                <span aria-hidden="true" className="hidden sm:inline">·</span>
                <span>{SITE.area}</span>
                <span aria-hidden="true" className="hidden sm:inline">·</span>
                <span className="tabular-nums">Checkatrade {SITE.checkatradeRating}/{SITE.checkatradeMax} ({SITE.checkatradeReviews} reviews)</span>
              </div>
            </div>
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3.5 min-w-0 w-full">
              <button
                type="button"
                onClick={onOpenContact}
                className="btn-shine inline-flex items-center justify-center gap-2.5 bg-[#B34E2E] hover:bg-[#9E4125] text-white font-display font-semibold text-[15px] px-6 py-4 transition-colors min-h-[48px] w-full sm:w-auto lg:min-w-[260px] text-center"
              >
                <span>{primaryLabel}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
              <a
                href={href}
                className="inline-flex items-center justify-center gap-2 border border-[#3E5064] hover:border-[#CC6B49] bg-[#18222D] text-[#FAF9F6] font-medium text-sm sm:text-[15px] px-5 py-3.5 transition-colors min-h-[48px] w-full sm:w-auto lg:min-w-[260px] max-w-full text-center"
              >
                <Mail className="w-4 h-4 text-[#CC6B49] shrink-0" aria-hidden="true" />
                <span className="break-all sm:break-normal">{SITE.email}</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
