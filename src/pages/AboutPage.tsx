import { Link } from 'react-router-dom'
import { Seo } from '../components/common/Seo'
import { AboutSection } from '../components/sections/AboutSection'

export function AboutPage() {
  return (
    <>
      <Seo
        title="About Us | RajaRajeswari Dental Hospital Bengaluru"
        description="Learn about RajaRajeswari Dental Hospital, established in 2003, with a mission to deliver world-class dental care in Bengaluru."
      />
      <AboutSection />
      <section className="mx-auto max-w-5xl px-4 pb-16 text-center md:pb-20">
        <div className="rounded-3xl bg-brand-blue px-6 py-10 text-white">
          <h1 className="text-3xl font-bold md:text-4xl">Your Smile, Our Priority</h1>
          <p className="mt-3 text-base text-blue-100">
            Our experts are ready to guide your treatment journey with clarity and care.
          </p>
          <Link
            to="/appointment"
            className="mt-6 inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-blue transition hover:bg-brand-accent"
          >
            Book Appointment
          </Link>
        </div>
      </section>
    </>
  )
}
