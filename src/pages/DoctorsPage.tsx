import { doctors } from '../data/siteData'
import { Reveal } from '../components/common/Reveal'
import { Seo } from '../components/common/Seo'
import { SectionHeading } from '../components/common/SectionHeading'

export function DoctorsPage() {
  return (
    <>
      <Seo
        title="Our Doctors | RajaRajeswari Dental Hospital Bengaluru"
        description="Meet the expert specialists at RajaRajeswari Dental Hospital, Bengaluru, across orthodontics, implants, cosmetic, pediatric, and surgical dentistry."
      />
      <section className="mx-auto max-w-7xl px-4 py-16 md:py-20" id="doctors">
        <SectionHeading
          eyebrow="Our Team"
          title="Meet Our Expert Specialists"
          description="A dedicated team of specialists with advanced qualifications and years of clinical excellence."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {doctors.map((doctor) => (
            <Reveal key={doctor.name}>
              <article className="group h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
                <div
                  className="mx-auto grid h-24 w-24 place-items-center rounded-full border border-brand-blue/25 bg-brand-accent text-sm font-semibold text-brand-blue"
                  role="img"
                  aria-label={`${doctor.name} profile photo placeholder`}
                >
                  Photo
                </div>
                <h2 className="mt-5 text-center text-xl font-semibold text-slate-900">{doctor.name}</h2>
                <p className="mt-1 text-center text-sm font-medium text-brand-blue">{doctor.specialization}</p>
                <p className="mt-1 text-center text-sm text-slate-600">{doctor.qualification}</p>
                <p className="mx-auto mt-4 w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                  {doctor.experience}
                </p>
                <button
                  type="button"
                  className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-brand-blue px-4 py-2 text-sm font-semibold text-white transition group-hover:bg-brand-blueDark"
                >
                  View Profile
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
