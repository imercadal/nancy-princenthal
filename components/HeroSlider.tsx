'use client'

import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Image from 'next/image'

export type Slide =
  | { type: 'image'; src: string; alt: string }
  | {
      type: 'quote'
      quote: string
      attribution: string
      ctaLabel?: string
      ctaHref?: string
    }

export default function HeroSlider({ slides }: { slides: Slide[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true })
  const [selectedIndex, setSelectedIndex] = useState(0)

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setSelectedIndex(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    emblaApi.on('select', onSelect)
    onSelect()
  }, [emblaApi, onSelect])

  // Auto-advance every 4 seconds
  useEffect(() => {
    if (!emblaApi) return
    const interval = setInterval(() => {
      emblaApi.scrollNext()
    }, 4000)
    return () => clearInterval(interval)
  }, [emblaApi])

  function scrollTo(index: number) {
    emblaApi?.scrollTo(index)
  }

  return (
    <div className="hero-slider-wrapper">
      <div className="embla" ref={emblaRef}>
        <div className="embla__container">
          {slides.map((slide, i) => (
            <div className="embla__slide" key={i}>
              {slide.type === 'image' ? (
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  width={332}
                  height={499}
                  style={{ objectFit: 'contain', height: '499px', width: 'auto' }}
                  priority={i === 0}
                />
              ) : (
                <div className="slide-quote">
                  <blockquote>&ldquo;{slide.quote}&rdquo;</blockquote>
                  <cite>— {slide.attribution}</cite>
                  {slide.ctaLabel && slide.ctaHref && (
                    <a
                      href={slide.ctaHref}
                      className="btn"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {slide.ctaLabel}
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="embla-dots" aria-label="Slider navigation">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`embla-dot${selectedIndex === i ? ' is-selected' : ''}`}
            onClick={() => scrollTo(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
