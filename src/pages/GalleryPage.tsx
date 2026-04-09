import { useMemo, useState } from 'react'
import { PlaceholderBlock } from '../components/common/PlaceholderBlock'
import { Reveal } from '../components/common/Reveal'
import { Seo } from '../components/common/Seo'
import { SectionHeading } from '../components/common/SectionHeading'
import {
  galleryFilters,
  galleryItems,
  type GalleryCategory,
} from '../data/siteData'

interface ComparisonSliderProps {
  label: string
}

function ComparisonSlider({ label }: ComparisonSliderProps) {
  const [position, setPosition] = useState(50)

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-sm font-semibold text-slate-800">{label}</p>
      <div className="relative mt-3 h-56 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
        <div className="absolute inset-0 grid place-items-center bg-brand-accent text-sm font-semibold text-brand-blue">
          BEFORE
        </div>
        <div
          className="absolute inset-y-0 right-0 grid place-items-center bg-brand-blue text-sm font-semibold text-white"
          style={{ width: `${100 - position}%` }}
        >
          AFTER
        </div>
        <div
          className="absolute inset-y-0 w-1 bg-white shadow-lg"
          style={{ left: `calc(${position}% - 2px)` }}
          aria-hidden="true"
        />
      </div>
      <label htmlFor={`comparison-${label}`} className="mt-4 block text-xs text-slate-600">
        Drag to compare
      </label>
      <input
        id={`comparison-${label}`}
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        className="mt-2 w-full accent-brand-blue"
        aria-label={`Before and after comparison slider for ${label}`}
      />
    </article>
  )
}

export function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('All')
  const [lightboxItem, setLightboxItem] = useState<(typeof galleryItems)[number] | null>(null)

  const filteredItems = useMemo(() => {
    if (activeFilter === 'All') {
      return galleryItems
    }

    return galleryItems.filter((item) => item.category === activeFilter)
  }, [activeFilter])

  return (
    <>
      <Seo
        title="Before & After Gallery | RajaRajeswari Dental Hospital Bengaluru"
        description="View before and after dental transformation stories from RajaRajeswari Dental Hospital, Bengaluru."
      />
      <section className="mx-auto max-w-7xl px-4 py-16 md:py-20" id="gallery">
        <SectionHeading
          eyebrow="Gallery"
          title="Real Smiles, Real Stories"
          description="Explore smile makeover, braces, whitening, and implant treatment outcomes from our Bengaluru clinic."
        />

        <Reveal className="mt-8 flex flex-wrap justify-center gap-2">
          {galleryFilters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                activeFilter === filter
                  ? 'bg-brand-blue text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
              aria-pressed={activeFilter === filter}
            >
              {filter}
            </button>
          ))}
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredItems.map((item) => (
            <Reveal key={`${item.title}-${item.category}`}>
              <button
                type="button"
                className="w-full text-left"
                onClick={() => setLightboxItem(item)}
                aria-label={`Open ${item.title} in lightbox`}
              >
                <PlaceholderBlock
                  label={`${item.title} - ${item.category}`}
                  className="min-h-[220px] transition hover:border-brand-blue hover:shadow-lg"
                />
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12">
          <h2 className="text-2xl font-bold text-slate-900">Before and After Comparisons</h2>
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            <ComparisonSlider label="Smile Makeover Case" />
            <ComparisonSlider label="Braces Alignment Case" />
            <ComparisonSlider label="Whitening Result Case" />
          </div>
        </Reveal>
      </section>

      {lightboxItem ? (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-slate-950/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery lightbox"
          onClick={() => setLightboxItem(null)}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              setLightboxItem(null)
            }
          }}
        >
          <div className="w-full max-w-xl" onClick={(event) => event.stopPropagation()}>
            <PlaceholderBlock
              label={`${lightboxItem.title} - ${lightboxItem.category}`}
              className="min-h-[360px] border-white/40 bg-gradient-to-br from-white to-brand-accent"
            />
            <button
              type="button"
              className="mt-4 w-full rounded-full bg-brand-blue px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-blueDark"
              onClick={() => setLightboxItem(null)}
            >
              Close
            </button>
          </div>
        </div>
      ) : null}
    </>
  )
}
