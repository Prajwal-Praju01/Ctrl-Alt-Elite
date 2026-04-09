import { Link } from 'react-router-dom'
import { trustBadges } from '../../data/siteData'
import { ArrowRightIcon } from '../common/Icons'
import { Reveal } from '../common/Reveal'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-brand-accent/60">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(26,111,191,0.2),transparent_45%),radial-gradient(circle_at_90%_10%,rgba(26,111,191,0.18),transparent_38%),linear-gradient(135deg,#dcebff_0%,#eef6ff_55%,#ffffff_100%)]" />
      <div className="absolute inset-0 bg-brand-blue/10" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 md:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-blue">
            RajaRajeswari Dental Hospital
          </p>
          <h1 className="mt-4 max-w-2xl text-4xl font-extrabold leading-tight text-slate-900 md:text-5xl lg:text-6xl">
            Expert Dental Care in the Heart of Bengaluru
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-700">
            Trusted by 10,000+ patients since 2003 - advanced treatments, compassionate care.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/appointment"
              className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-blueDark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2"
            >
              Book an Appointment
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full border border-brand-blue px-6 py-3 text-sm font-semibold text-brand-blue transition hover:bg-brand-blue hover:text-white"
            >
              Explore Our Services
            </Link>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {trustBadges.map((badge) => (
              <p
                key={badge}
                className="rounded-xl border border-brand-blue/20 bg-white/80 px-4 py-3 text-center text-sm font-semibold text-slate-800"
              >
                {badge}
              </p>
            ))}
          </div>
        </Reveal>

        <Reveal className="h-full">
          <div
            className="relative min-h-[360px] rounded-3xl border border-brand-blue/20 bg-gradient-to-br from-brand-blue/25 via-brand-accent to-white p-6 shadow-xl shadow-brand-blue/10"
            role="img"
            aria-label="Dental hospital interior hero placeholder"
          >
            <div className="absolute right-5 top-5 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-brand-blue">
              Modern Clinic Interior Placeholder
            </div>
            <div className="absolute bottom-6 left-6 max-w-xs rounded-2xl bg-white/90 p-4 shadow-lg">
              <p className="text-sm font-semibold text-slate-900">Compassionate Care, Advanced Precision</p>
              <p className="mt-2 text-sm text-slate-600">
                Digital diagnostics, specialized teams, and patient-first treatment plans.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
