import { certificationBadges, stats, whyChooseUs } from '../../data/siteData'
import { PlaceholderBlock } from '../common/PlaceholderBlock'
import { Reveal } from '../common/Reveal'
import { SectionHeading } from '../common/SectionHeading'

export function AboutSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:py-20" id="about">
      <SectionHeading
        eyebrow="About Us"
        title="Two Decades of Trusted Dental Care in Bengaluru"
        description="Established in 2003, RajaRajeswari Dental Hospital has been a trusted name in dental care across Bengaluru for over two decades."
      />

      <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <PlaceholderBlock
            label="Hospital Team and Clinic Space Placeholder"
            className="min-h-[420px] bg-gradient-to-br from-brand-blue/20 via-white to-brand-accent"
          />
        </Reveal>

        <Reveal>
          <h3 className="text-2xl font-bold text-slate-900">Our Mission</h3>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            To deliver world-class dental care with compassion, precision, and the latest technology.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {stats.map((item) => (
              <article
                key={item.label}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <p className="text-2xl font-extrabold text-brand-blue">{item.value}</p>
                <p className="mt-1 text-sm text-slate-600">{item.label}</p>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {certificationBadges.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-brand-blue/25 bg-brand-accent px-4 py-2 text-sm font-semibold text-brand-blue"
              >
                {badge}
              </span>
            ))}
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-12">
        <h3 className="text-2xl font-bold text-slate-900">Why Choose Us</h3>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {whyChooseUs.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <h4 className="text-lg font-semibold text-slate-900">{item.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
