import { useMemo, useState } from 'react'
import { doctors, hospitalMeta, services } from '../data/siteData'
import { MailIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from '../components/common/Icons'
import { Reveal } from '../components/common/Reveal'
import { Seo } from '../components/common/Seo'
import { SectionHeading } from '../components/common/SectionHeading'

interface AppointmentFormData {
  fullName: string
  mobileNumber: string
  email: string
  age: string
  treatment: string
  doctor: string
  date: string
  timeSlot: string
  notes: string
}

type AppointmentErrors = Partial<Record<keyof AppointmentFormData, string>>

const initialForm: AppointmentFormData = {
  fullName: '',
  mobileNumber: '',
  email: '',
  age: '',
  treatment: '',
  doctor: '',
  date: '',
  timeSlot: '',
  notes: '',
}

export function AppointmentPage() {
  const [formData, setFormData] = useState<AppointmentFormData>(initialForm)
  const [errors, setErrors] = useState<AppointmentErrors>({})
  const [isSuccess, setIsSuccess] = useState(false)

  const minDate = useMemo(() => {
    const now = new Date()
    const month = `${now.getMonth() + 1}`.padStart(2, '0')
    const day = `${now.getDate()}`.padStart(2, '0')
    return `${now.getFullYear()}-${month}-${day}`
  }, [])

  const validate = () => {
    const nextErrors: AppointmentErrors = {}

    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Full Name is required.'
    }

    if (!/^\d{10}$/.test(formData.mobileNumber)) {
      nextErrors.mobileNumber = 'Enter a valid 10-digit mobile number.'
    }

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Enter a valid email address.'
    }

    if (formData.age) {
      const ageNumber = Number(formData.age)
      if (Number.isNaN(ageNumber) || ageNumber < 1 || ageNumber > 120) {
        nextErrors.age = 'Age should be between 1 and 120.'
      }
    }

    if (!formData.treatment) {
      nextErrors.treatment = 'Select a treatment.'
    }

    if (!formData.date) {
      nextErrors.date = 'Select a preferred date.'
    }

    if (formData.date && formData.date < minDate) {
      nextErrors.date = 'Past dates are not allowed.'
    }

    if (!formData.timeSlot) {
      nextErrors.timeSlot = 'Select a time slot.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!validate()) {
      setIsSuccess(false)
      return
    }

    setIsSuccess(true)
    setFormData(initialForm)
  }

  return (
    <>
      <Seo
        title="Book Appointment | RajaRajeswari Dental Hospital Bengaluru"
        description="Book your dental appointment online with RajaRajeswari Dental Hospital, Bengaluru, and get confirmation from our team within 2 hours."
      />
      <section className="mx-auto max-w-7xl px-4 py-16 md:py-20" id="appointment">
        <SectionHeading
          eyebrow="Appointments"
          title="Book Your Appointment"
          description="Share your treatment preference and our coordinators will help you confirm the right specialist and time slot."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              aria-label="Appointment booking form"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="full-name" className="text-sm font-medium text-slate-700">
                    Full Name *
                  </label>
                  <input
                    id="full-name"
                    type="text"
                    value={formData.fullName}
                    onChange={(event) =>
                      setFormData((prev) => ({ ...prev, fullName: event.target.value }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                  />
                  {errors.fullName ? <p className="mt-1 text-xs text-rose-600">{errors.fullName}</p> : null}
                </div>

                <div>
                  <label htmlFor="mobile-number" className="text-sm font-medium text-slate-700">
                    Mobile Number *
                  </label>
                  <input
                    id="mobile-number"
                    type="tel"
                    maxLength={10}
                    value={formData.mobileNumber}
                    onChange={(event) =>
                      setFormData((prev) => ({
                        ...prev,
                        mobileNumber: event.target.value.replace(/\D/g, ''),
                      }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                  />
                  {errors.mobileNumber ? (
                    <p className="mt-1 text-xs text-rose-600">{errors.mobileNumber}</p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="email" className="text-sm font-medium text-slate-700">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(event) =>
                      setFormData((prev) => ({ ...prev, email: event.target.value }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                  />
                  {errors.email ? <p className="mt-1 text-xs text-rose-600">{errors.email}</p> : null}
                </div>

                <div>
                  <label htmlFor="age" className="text-sm font-medium text-slate-700">
                    Age
                  </label>
                  <input
                    id="age"
                    type="number"
                    value={formData.age}
                    onChange={(event) =>
                      setFormData((prev) => ({ ...prev, age: event.target.value }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                  />
                  {errors.age ? <p className="mt-1 text-xs text-rose-600">{errors.age}</p> : null}
                </div>

                <div>
                  <label htmlFor="treatment" className="text-sm font-medium text-slate-700">
                    Select Treatment *
                  </label>
                  <select
                    id="treatment"
                    value={formData.treatment}
                    onChange={(event) =>
                      setFormData((prev) => ({ ...prev, treatment: event.target.value }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                  >
                    <option value="">Choose treatment</option>
                    {services.map((service) => (
                      <option key={service.name} value={service.name}>
                        {service.name}
                      </option>
                    ))}
                  </select>
                  {errors.treatment ? <p className="mt-1 text-xs text-rose-600">{errors.treatment}</p> : null}
                </div>

                <div>
                  <label htmlFor="doctor" className="text-sm font-medium text-slate-700">
                    Preferred Doctor
                  </label>
                  <select
                    id="doctor"
                    value={formData.doctor}
                    onChange={(event) =>
                      setFormData((prev) => ({ ...prev, doctor: event.target.value }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                  >
                    <option value="">Any available specialist</option>
                    {doctors.map((doctor) => (
                      <option key={doctor.name} value={doctor.name}>
                        {doctor.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="preferred-date" className="text-sm font-medium text-slate-700">
                    Preferred Date *
                  </label>
                  <input
                    id="preferred-date"
                    type="date"
                    min={minDate}
                    value={formData.date}
                    onChange={(event) =>
                      setFormData((prev) => ({ ...prev, date: event.target.value }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                  />
                  {errors.date ? <p className="mt-1 text-xs text-rose-600">{errors.date}</p> : null}
                </div>

                <div>
                  <label htmlFor="time-slot" className="text-sm font-medium text-slate-700">
                    Time Slot *
                  </label>
                  <select
                    id="time-slot"
                    value={formData.timeSlot}
                    onChange={(event) =>
                      setFormData((prev) => ({ ...prev, timeSlot: event.target.value }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                  >
                    <option value="">Choose time slot</option>
                    <option value="Morning 9-12">Morning 9-12</option>
                    <option value="Afternoon 12-4">Afternoon 12-4</option>
                    <option value="Evening 4-8">Evening 4-8</option>
                  </select>
                  {errors.timeSlot ? <p className="mt-1 text-xs text-rose-600">{errors.timeSlot}</p> : null}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="notes" className="text-sm font-medium text-slate-700">
                    Notes / Message
                  </label>
                  <textarea
                    id="notes"
                    rows={4}
                    value={formData.notes}
                    onChange={(event) =>
                      setFormData((prev) => ({ ...prev, notes: event.target.value }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 rounded-full bg-brand-blue px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-blueDark"
              >
                Confirm Appointment
              </button>

              {isSuccess ? (
                <article className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
                  Thank you! Your appointment request is received. Our team will call you within 2 hours to confirm.
                </article>
              ) : null}
            </form>
          </Reveal>

          <Reveal>
            <aside className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900">Contact Support</h2>
              <p className="mt-2 text-sm text-slate-600">
                Need urgent guidance? Contact our front desk directly.
              </p>

              <div className="mt-5 space-y-3 text-sm text-slate-700">
                <p className="inline-flex items-center gap-2">
                  <PhoneIcon className="h-4 w-4 text-brand-blue" />
                  <a href={`tel:${hospitalMeta.phone.replace(/-/g, '')}`} className="hover:text-brand-blue">
                    {hospitalMeta.phone}
                  </a>
                </p>
                <p className="inline-flex items-center gap-2">
                  <WhatsAppIcon className="h-4 w-4 text-emerald-600" />
                  <a href={hospitalMeta.whatsappLink} target="_blank" rel="noreferrer" className="hover:text-brand-blue">
                    Start WhatsApp Chat
                  </a>
                </p>
                <p className="inline-flex items-start gap-2">
                  <MapPinIcon className="mt-0.5 h-4 w-4 text-brand-blue" />
                  <span>{hospitalMeta.address}</span>
                </p>
                <p className="inline-flex items-center gap-2">
                  <MailIcon className="h-4 w-4 text-brand-blue" />
                  <a href={`mailto:${hospitalMeta.email}`} className="hover:text-brand-blue">
                    {hospitalMeta.email}
                  </a>
                </p>
                <p>
                  <span className="font-semibold text-slate-900">Working Hours:</span> Mon-Sat 9am-8pm | Sun 10am-2pm
                </p>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>
    </>
  )
}
