import { useEffect, useMemo, useState } from 'react'
import { testimonials } from '../../data/siteData'
import { ArrowRightIcon, StarIcon } from '../common/Icons'
import { Reveal } from '../common/Reveal'
import { SectionHeading } from '../common/SectionHeading'

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) {
      return
    }

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length)
    }, 3500)

    return () => window.clearInterval(interval)
  }, [isPaused])

  const activeTestimonial = useMemo(
    () => testimonials[activeIndex] ?? testimonials[0],
    [activeIndex],
  )

  return (
    <section className="bg-slate-50 px-4 py-16 md:py-20" id="testimonials">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Testimonials"
          title="What Our Patients Say"
          description="Stories from patients across Koramangala, Jayanagar, HSR Layout, Indiranagar, Whitefield, and BTM Layout."
        />

        <Reveal className="mt-10">
          <article
            className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg shadow-slate-900/5"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
            tabIndex={0}
            aria-label="Patient testimonials carousel"
          >
            <div className="flex items-center gap-1 text-amber-500" aria-label="5 star rating">
              {Array.from({ length: activeTestimonial.rating }).map((_, index) => (
                <StarIcon key={`${activeTestimonial.name}-star-${index}`} className="h-5 w-5" />
              ))}
            </div>
            <p className="mt-4 text-xl font-medium leading-relaxed text-slate-800 md:text-2xl">
              "{activeTestimonial.quote}"
            </p>
            <p className="mt-4 text-sm font-semibold text-brand-blue">
              {activeTestimonial.name} - {activeTestimonial.treatment}, {activeTestimonial.area}
            </p>

            <div className="mt-6 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2" aria-label="Slide indicators">
                {testimonials.map((item, index) => (
                  <button
                    key={`${item.name}-${item.area}`}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={`h-2.5 rounded-full transition ${
                      activeIndex === index ? 'w-8 bg-brand-blue' : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                    }`}
                    aria-label={`Show testimonial ${index + 1}`}
                  />
                ))}
              </div>
              <a
                href="https://www.google.com/maps"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-blueDark"
              >
                4.9 ★ Rated on Google · Read All Reviews
                <ArrowRightIcon className="h-4 w-4" />
              </a>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
