import React from 'react';
import { useReveal, useScrollOffset } from '../hooks/useMotion';

interface PhotoFrameProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  className?: string;
  objectPosition?: string;
  lazy?: boolean;
  parallax?: boolean;
}

/**
 * Reusable editorial photograph frame with scroll-reveal clip animation,
 * dark slate fallback surface, optional gentle scroll parallax, hover zoom,
 * and tasteful caption overlay.
 */
export function PhotoFrame({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[4/3]',
  className = '',
  objectPosition = 'object-center',
  lazy = true,
  parallax = false,
}: PhotoFrameProps) {
  const { ref, visible } = useReveal<HTMLElement>(0.1);
  const offset = useScrollOffset(parallax ? 0.045 : 0);

  return (
    <figure
      ref={ref}
      className={`photo-card ${lazy ? 'photo-reveal' : ''} relative w-full max-w-full min-w-0 overflow-hidden bg-[#18222D] border border-[#2D3C4D] ${
        !lazy || visible ? 'is-visible' : ''
      } ${className}`}
    >
      <div className={`relative w-full overflow-hidden bg-[#18222D] ${aspectClass}`}>
        <div
          className="w-full h-full"
          style={
            parallax
              ? {
                  transform: `translate3d(0, ${Math.min(Math.max(offset - 10, -14), 14)}px, 0) scale(1.08)`,
                  willChange: 'transform',
                }
              : undefined
          }
        >
          <img
            src={src}
            alt={alt}
            loading={lazy ? 'lazy' : 'eager'}
            decoding={lazy ? 'async' : 'sync'}
            referrerPolicy="no-referrer"
            className={`photo-card-img w-full h-full object-cover block ${objectPosition}`}
          />
        </div>
        {/* Tasteful dark bottom gradient scrim for legible captioning */}
        {caption && (
          <div
            className="photo-card-overlay pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D1319]/95 via-[#0D1319]/60 to-transparent pt-14 pb-3 px-4"
            aria-hidden="true"
          />
        )}
      </div>
      {caption && (
        <figcaption className="absolute bottom-2.5 left-3.5 right-3.5 text-[13px] leading-snug font-mono text-[#E5E8EC] pointer-events-none break-words">
          <span>{caption}</span>
        </figcaption>
      )}
    </figure>
  );
}

interface HeroBackdropPhotoProps {
  src: string;
  alt: string;
  overlayClass?: string;
  objectPosition?: string;
}

/**
 * Full-bleed hero background photograph with slow Ken Burns animation,
 * subtle scroll parallax, dark slate fallback, and readable contrast scrim.
 */
export function HeroBackdropPhoto({
  src,
  alt,
  overlayClass = 'bg-gradient-to-r from-[#0E151D]/92 via-[#111820]/82 to-[#111820]/58',
  objectPosition = 'object-center',
}: HeroBackdropPhotoProps) {
  const offset = useScrollOffset(0.11);

  return (
    <div
      className="absolute inset-0 overflow-hidden bg-[#111820] pointer-events-none"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0"
        style={{
          transform: `translate3d(0, ${Math.min(offset, 64)}px, 0)`,
        }}
      >
        <img
          src={src}
          alt={alt}
          loading="eager"
          fetchPriority="high"
          referrerPolicy="no-referrer"
          className={`anim-ken-burns w-full h-full object-cover block ${objectPosition}`}
        />
      </div>
      <div className={`absolute inset-0 ${overlayClass}`} />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#111820] to-transparent" />
    </div>
  );
}
