import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { hospitalMeta, navLinks } from '../../data/siteData'
import {
  ClockIcon,
  CloseIcon,
  MenuIcon,
  PhoneIcon,
  ToothIcon,
  WhatsAppIcon,
} from '../common/Icons'

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isDrawerOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isDrawerOpen])

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-slate-950 text-slate-50">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:text-sm">
          <a
            href={`tel:${hospitalMeta.phone.replace(/-/g, '')}`}
            className="inline-flex items-center gap-2 text-slate-100 transition hover:text-white"
            aria-label="Call hospital"
          >
            <PhoneIcon className="h-4 w-4" />
            <span>{hospitalMeta.phone}</span>
          </a>
          <p className="inline-flex items-center gap-2 text-slate-200">
            <ClockIcon className="h-4 w-4" />
            <span>Mon-Sat 9am-8pm, Sun 10am-2pm</span>
          </p>
          <a
            href={hospitalMeta.whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-3 py-1 font-semibold text-white transition hover:bg-emerald-600"
            aria-label="Chat on WhatsApp"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>

      <nav
        className={`border-b border-slate-200 bg-white/95 backdrop-blur transition-shadow ${
          isScrolled ? 'shadow-lg shadow-slate-900/10' : 'shadow-none'
        }`}
        aria-label="Main navigation"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:py-4">
          <Link to="/" className="inline-flex items-center gap-2">
            <span className="rounded-xl bg-brand-accent p-2 text-brand-blue">
              <ToothIcon className="h-7 w-7" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-brand-blue md:text-base">
                RajaRajeswari Dental Hospital
              </span>
              <span className="block text-xs text-slate-500 md:text-sm">Bengaluru, Karnataka</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <NavLink
                  to={link.href}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2 text-sm font-medium transition ${
                      isActive
                        ? 'bg-brand-accent text-brand-blue'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-brand-blue'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Link
              to="/appointment"
              className="hidden rounded-full bg-brand-blue px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-blueDark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 md:inline-flex"
            >
              Book Appointment
            </Link>
            <button
              type="button"
              className="rounded-lg border border-slate-200 p-2 text-slate-700 transition hover:bg-slate-100 lg:hidden"
              aria-label="Open navigation menu"
              onClick={() => setIsDrawerOpen(true)}
            >
              <MenuIcon className="h-6 w-6" />
            </button>
          </div>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-50 bg-slate-900/40 transition-opacity duration-300 lg:hidden ${
          isDrawerOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={() => setIsDrawerOpen(false)}
        aria-hidden="true"
      />
      <aside
        className={`fixed right-0 top-0 z-50 h-full w-72 bg-white p-6 shadow-2xl transition-transform duration-300 lg:hidden ${
          isDrawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-label="Mobile navigation drawer"
      >
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm font-semibold text-slate-900">Menu</p>
          <button
            type="button"
            onClick={() => setIsDrawerOpen(false)}
            className="rounded-md p-2 text-slate-700 transition hover:bg-slate-100"
            aria-label="Close navigation menu"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>
        <ul className="space-y-2">
          {navLinks.map((link) => (
            <li key={link.href}>
              <NavLink
                to={link.href}
                onClick={() => setIsDrawerOpen(false)}
                className={({ isActive }) =>
                  `block rounded-lg px-3 py-2 text-sm font-medium ${
                    isActive ? 'bg-brand-accent text-brand-blue' : 'text-slate-700 hover:bg-slate-100'
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <Link
          to="/appointment"
          onClick={() => setIsDrawerOpen(false)}
          className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-brand-blue px-4 py-2 font-semibold text-white transition hover:bg-brand-blueDark"
        >
          Book Appointment
        </Link>
      </aside>
    </header>
  )
}
