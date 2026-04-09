import { Link } from 'react-router-dom'
import { Seo } from '../components/common/Seo'
import { SectionHeading } from '../components/common/SectionHeading'
import { HeroSection } from '../components/sections/HeroSection'
import { AboutSection } from '../components/sections/AboutSection'
import { FaqSection } from '../components/sections/FaqSection'
import { TestimonialsSection } from '../components/sections/TestimonialsSection'
import { services } from '../data/siteData'

export function HomePage() {
  return (
    <>
      <Seo
        title="RajaRajeswari Dental Hospital | Expert Dental Care in Bengaluru"
        description="RajaRajeswari Dental Hospital in Bengaluru provides advanced and compassionate dental care, trusted by 10,000+ patients since 2003."
      />
      <HeroSection />
      <AboutSection />

      <section className="mx-auto max-w-7xl px-4 py-16 md:py-20" id="services-preview">
        <SectionHeading
          eyebrow="Treatments"
          title="Comprehensive Dental Services"
          description="From preventive checkups to full smile rehabilitation, get complete dental support under one roof."
        />
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {services.slice(0, 6).map((service) => (
            <article key={service.name} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">{service.name}</h3>
              <p className="mt-2 text-sm text-slate-600">{service.description}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link
            to="/services"
            className="inline-flex rounded-full bg-brand-blue px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-blueDark"
          >
            View All Services
          </Link>
        </div>
      </section>

      <TestimonialsSection />
      <FaqSection />
    </>
  )
}
