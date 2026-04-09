import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Reveal } from '../components/common/Reveal'
import { Seo } from '../components/common/Seo'
import { SectionHeading } from '../components/common/SectionHeading'
import {
  serviceFilters,
  services,
  type ServiceCategory,
} from '../data/siteData'

function ServiceIcon({ name }: { name: string }) {
  if (name.includes('Orthodontics')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
        <rect x="4" y="8" width="16" height="8" rx="2" />
        <path d="M8 8V16M12 8V16M16 8V16" />
      </svg>
    )
  }

  if (name.includes('Implants')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
        <path d="M12 3V8" />
        <path d="M9 8H15" />
        <path d="M10 11H14" />
        <path d="M9 14H15" />
        <path d="M10 17H14" />
        <path d="M12 8V21" />
      </svg>
    )
  }

  if (name.includes('Root Canal')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
        <path d="M7 4C5 5.5 5 8.5 6.5 10.5C8.2 12.6 8.2 14.7 7.2 20" />
        <path d="M17 4C19 5.5 19 8.5 17.5 10.5C15.8 12.6 15.8 14.7 16.8 20" />
        <path d="M9.5 7H14.5" />
      </svg>
    )
  }

  if (name.includes('Whitening')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
        <path d="M12 4V8" />
        <path d="M12 16V20" />
        <path d="M4 12H8" />
        <path d="M16 12H20" />
        <path d="M6.5 6.5L9 9" />
        <path d="M15 15L17.5 17.5" />
        <path d="M17.5 6.5L15 9" />
        <path d="M9 15L6.5 17.5" />
      </svg>
    )
  }

  if (name.includes('Smile Makeover')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
        <path d="M5 11C7 15 10 17 12 17C14 17 17 15 19 11" />
        <path d="M6 10C7.5 8.5 10 7.5 12 7.5C14 7.5 16.5 8.5 18 10" />
      </svg>
    )
  }

  if (name.includes('Pediatric')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
        <circle cx="12" cy="12" r="5" />
        <circle cx="10" cy="11" r="0.5" fill="currentColor" />
        <circle cx="14" cy="11" r="0.5" fill="currentColor" />
        <path d="M10 14C10.6 14.5 11.2 14.8 12 14.8C12.8 14.8 13.4 14.5 14 14" />
        <circle cx="8" cy="8" r="1.5" />
        <circle cx="16" cy="8" r="1.5" />
      </svg>
    )
  }

  if (name.includes('Gum')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
        <path d="M4 12C5.5 9 8 8 12 8C16 8 18.5 9 20 12" />
        <path d="M6 13C7 15.5 9 18 12 18C15 18 17 15.5 18 13" />
      </svg>
    )
  }

  if (name.includes('Crowns')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
        <path d="M5 8L8 12L12 7L16 12L19 8L18 18H6L5 8Z" />
      </svg>
    )
  }

  if (name.includes('Wisdom')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
        <path d="M8 5V11C8 12.5 9 13.5 10.5 13.5H13.5C15 13.5 16 12.5 16 11V5" />
        <path d="M10 13.5V19" />
        <path d="M14 13.5V19" />
      </svg>
    )
  }

  if (name.includes('Dentures')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
        <path d="M5 11C6 15 8.5 17 12 17C15.5 17 18 15 19 11" />
        <path d="M6 9H18" />
      </svg>
    )
  }

  if (name.includes('X-Ray')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
        <rect x="5" y="4" width="14" height="16" rx="2" />
        <path d="M9 10L15 14" />
        <path d="M15 10L9 14" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
      <path d="M12 4C8 4 5 6 5 10C5 15 8 20 12 20C16 20 19 15 19 10C19 6 16 4 12 4Z" />
      <path d="M9 11H15" />
      <path d="M12 8V14" />
    </svg>
  )
}

export function ServicesPage() {
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>('All')

  const filteredServices = useMemo(() => {
    if (activeFilter === 'All') {
      return services
    }

    return services.filter((service) => service.category === activeFilter)
  }, [activeFilter])

  return (
    <>
      <Seo
        title="Dental Services | RajaRajeswari Dental Hospital Bengaluru"
        description="Explore cosmetic, restorative, preventive, and surgical dental treatments at RajaRajeswari Dental Hospital in Bengaluru."
      />
      <section className="mx-auto max-w-7xl px-4 py-16 md:py-20" id="services">
        <SectionHeading
          eyebrow="Services"
          title="Advanced Treatments for Every Smile"
          description="Choose from specialized dental services delivered by experienced clinicians with modern technology."
        />

        <Reveal className="mt-8 flex flex-wrap justify-center gap-2">
          {serviceFilters.map((filter) => (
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

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredServices.map((service) => (
            <Reveal key={service.name}>
              <article className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <span className="inline-flex rounded-xl bg-brand-accent p-3 text-brand-blue">
                  <ServiceIcon name={service.name} />
                </span>
                <h2 className="mt-4 text-xl font-semibold text-slate-900">{service.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.description}</p>
                <Link
                  to="/appointment"
                  className="mt-4 inline-flex text-sm font-semibold text-brand-blue transition hover:text-brand-blueDark"
                >
                  Learn More
                </Link>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <div className="rounded-3xl bg-brand-blue px-6 py-8 text-center text-white md:px-10 md:py-10">
            <p className="text-xl font-semibold md:text-2xl">
              Not sure which treatment you need? Book a Free Consultation →
            </p>
            <Link
              to="/appointment"
              className="mt-5 inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-blue transition hover:bg-brand-accent"
            >
              Book Free Consultation
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  )
}
