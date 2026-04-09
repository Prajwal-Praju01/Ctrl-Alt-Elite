import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { hospitalMeta, navLinks, quickServiceLinks } from '../../data/siteData'
import {
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  ToothIcon,
  YouTubeIcon,
} from '../common/Icons'

export function Footer() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const year = useMemo(() => new Date().getFullYear(), [])

  const subscribe = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

    if (!validEmail) {
      setMessage('Please enter a valid email address to subscribe.')
      return
    }

    setMessage('Subscribed successfully. You will receive dental care tips every month.')
    setEmail('')
  }

  return (
    <footer className="mt-20 bg-slate-950 text-slate-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-2 xl:grid-cols-4">
        <div>
          <Link to="/" className="inline-flex items-center gap-2">
            <span className="rounded-xl bg-brand-blue/20 p-2 text-brand-accent">
              <ToothIcon className="h-7 w-7" />
            </span>
            <span className="text-sm font-semibold text-white">RajaRajeswari Dental Hospital</span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            Your Smile, Our Priority - Expert Dental Care in Bengaluru.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-slate-800 p-2 text-slate-100 transition hover:bg-brand-blue"
              aria-label="Visit our Facebook page"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-slate-800 p-2 text-slate-100 transition hover:bg-brand-blue"
              aria-label="Visit our Instagram profile"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href="https://www.youtube.com"
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-slate-800 p-2 text-slate-100 transition hover:bg-brand-blue"
              aria-label="Visit our YouTube channel"
            >
              <YouTubeIcon className="h-4 w-4" />
            </a>
            <a
              href="https://maps.google.com/?q=Bengaluru,Karnataka"
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-slate-800 p-2 text-slate-100 transition hover:bg-brand-blue"
              aria-label="Open location in Google Maps"
            >
              <MapPinIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white">Quick Links</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {navLinks.map((item) => (
              <li key={item.href}>
                <Link to={item.href} className="transition hover:text-brand-accent">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/appointment" className="transition hover:text-brand-accent">
                Book Appointment
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white">Top Services</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {quickServiceLinks.map((service) => (
              <li key={service}>
                <Link to="/services" className="transition hover:text-brand-accent">
                  {service}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white">Contact & Newsletter</h3>
          <div className="mt-4 space-y-3 text-sm text-slate-300">
            <p className="inline-flex items-center gap-2">
              <PhoneIcon className="h-4 w-4" />
              <a href={`tel:${hospitalMeta.phone.replace(/-/g, '')}`} className="hover:text-brand-accent">
                {hospitalMeta.phone}
              </a>
            </p>
            <p className="inline-flex items-center gap-2">
              <MailIcon className="h-4 w-4" />
              <a href={`mailto:${hospitalMeta.email}`} className="hover:text-brand-accent">
                {hospitalMeta.email}
              </a>
            </p>
            <p className="inline-flex items-start gap-2">
              <MapPinIcon className="mt-0.5 h-4 w-4" />
              <span>{hospitalMeta.address}</span>
            </p>
          </div>
          <form className="mt-5" onSubmit={subscribe} noValidate>
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <div className="flex gap-2">
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter email"
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                aria-label="Newsletter email"
              />
              <button
                type="submit"
                className="rounded-lg bg-brand-blue px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-blueDark"
              >
                Subscribe
              </button>
            </div>
            {message ? <p className="mt-2 text-xs text-brand-accent">{message}</p> : null}
          </form>
        </div>
      </div>

      <div className="border-t border-slate-800 px-4 py-4 text-center text-xs text-slate-400">
        <p>
          © {year} RajaRajeswari Dental Hospital, Bengaluru | Privacy Policy | Terms of Use
        </p>
      </div>
    </footer>
  )
}
