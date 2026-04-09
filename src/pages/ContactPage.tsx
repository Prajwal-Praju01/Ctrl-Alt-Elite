import { useState } from 'react'
import { MailIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from '../components/common/Icons'
import { Reveal } from '../components/common/Reveal'
import { Seo } from '../components/common/Seo'
import { SectionHeading } from '../components/common/SectionHeading'
import { hospitalMeta } from '../data/siteData'

interface ContactFormData {
  name: string
  phone: string
  email: string
  subject: string
  message: string
}

type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>

const initialFormData: ContactFormData = {
  name: '',
  phone: '',
  email: '',
  subject: '',
  message: '',
}

export function ContactPage() {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData)
  const [errors, setErrors] = useState<ContactFormErrors>({})
  const [isSuccess, setIsSuccess] = useState(false)

  const validate = () => {
    const nextErrors: ContactFormErrors = {}

    if (!formData.name.trim()) {
      nextErrors.name = 'Name is required.'
    }

    if (!/^\d{10}$/.test(formData.phone)) {
      nextErrors.phone = 'Enter a valid 10-digit phone number.'
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Enter a valid email address.'
    }

    if (!formData.subject.trim()) {
      nextErrors.subject = 'Subject is required.'
    }

    if (formData.message.trim().length < 10) {
      nextErrors.message = 'Message should be at least 10 characters.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const submitForm = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!validate()) {
      setIsSuccess(false)
      return
    }

    setIsSuccess(true)
    setFormData(initialFormData)
  }

  return (
    <>
      <Seo
        title="Contact Us | RajaRajeswari Dental Hospital Bengaluru"
        description="Contact RajaRajeswari Dental Hospital in Bengaluru for appointments, treatment queries, and dental support."
      />
      <section className="mx-auto max-w-7xl px-4 py-16 md:py-20" id="contact">
        <SectionHeading
          eyebrow="Contact"
          title="Get in Touch With Our Dental Team"
          description="Reach us by phone, WhatsApp, or message and our coordinators will assist you quickly."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <form
              onSubmit={submitForm}
              noValidate
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              aria-label="Contact form"
            >
              <h2 className="text-2xl font-semibold text-slate-900">Contact Us</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-medium text-slate-700" htmlFor="contact-name">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={formData.name}
                    onChange={(event) =>
                      setFormData((prev) => ({ ...prev, name: event.target.value }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                  />
                  {errors.name ? <p className="mt-1 text-xs text-rose-600">{errors.name}</p> : null}
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700" htmlFor="contact-phone">
                    Phone
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    maxLength={10}
                    value={formData.phone}
                    onChange={(event) =>
                      setFormData((prev) => ({ ...prev, phone: event.target.value.replace(/\D/g, '') }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                  />
                  {errors.phone ? <p className="mt-1 text-xs text-rose-600">{errors.phone}</p> : null}
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm font-medium text-slate-700" htmlFor="contact-email">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={formData.email}
                    onChange={(event) =>
                      setFormData((prev) => ({ ...prev, email: event.target.value }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                  />
                  {errors.email ? <p className="mt-1 text-xs text-rose-600">{errors.email}</p> : null}
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm font-medium text-slate-700" htmlFor="contact-subject">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={formData.subject}
                    onChange={(event) =>
                      setFormData((prev) => ({ ...prev, subject: event.target.value }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                  />
                  {errors.subject ? <p className="mt-1 text-xs text-rose-600">{errors.subject}</p> : null}
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm font-medium text-slate-700" htmlFor="contact-message">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={formData.message}
                    onChange={(event) =>
                      setFormData((prev) => ({ ...prev, message: event.target.value }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                  />
                  {errors.message ? <p className="mt-1 text-xs text-rose-600">{errors.message}</p> : null}
                </div>
              </div>
              <button
                type="submit"
                className="mt-6 rounded-full bg-brand-blue px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-blueDark"
              >
                Submit
              </button>
              {isSuccess ? (
                <p className="mt-3 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
                  Thank you! Your message has been received. Our team will contact you shortly.
                </p>
              ) : null}
            </form>
          </Reveal>

          <Reveal>
            <aside className="space-y-5">
              <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-xl font-semibold text-slate-900">Hospital Information</h2>
                <div className="mt-4 space-y-3 text-sm text-slate-700">
                  <p className="inline-flex items-start gap-2">
                    <MapPinIcon className="mt-0.5 h-4 w-4 text-brand-blue" />
                    <span>{hospitalMeta.address}</span>
                  </p>
                  <p className="inline-flex items-center gap-2">
                    <PhoneIcon className="h-4 w-4 text-brand-blue" />
                    <a href={`tel:${hospitalMeta.phone.replace(/-/g, '')}`} className="hover:text-brand-blue">
                      {hospitalMeta.phone}
                    </a>
                  </p>
                  <p className="inline-flex items-center gap-2">
                    <WhatsAppIcon className="h-4 w-4 text-emerald-600" />
                    <a href={hospitalMeta.whatsappLink} target="_blank" rel="noreferrer" className="hover:text-brand-blue">
                      Chat on WhatsApp
                    </a>
                  </p>
                  <p className="inline-flex items-center gap-2">
                    <MailIcon className="h-4 w-4 text-brand-blue" />
                    <a href={`mailto:${hospitalMeta.email}`} className="hover:text-brand-blue">
                      {hospitalMeta.email}
                    </a>
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900">Hours:</span> Mon-Sat 9am-8pm | Sun 10am-2pm
                  </p>
                </div>
              </article>
              <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <iframe
                  title="Google map of Bengaluru, Karnataka"
                  src="https://www.google.com/maps?q=Bengaluru%2C%20Karnataka&output=embed"
                  className="h-72 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </article>
            </aside>
          </Reveal>
        </div>
      </section>
    </>
  )
}
