import { hospitalMeta } from '../../data/siteData'
import { WhatsAppIcon } from '../common/Icons'

export function FloatingWhatsApp() {
  return (
    <a
      href={hospitalMeta.whatsappLink}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-emerald-900/25 transition hover:-translate-y-0.5 hover:bg-emerald-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
      aria-label="Open WhatsApp chat"
    >
      <WhatsAppIcon className="h-6 w-6" />
      <span className="hidden sm:inline">Chat Now</span>
    </a>
  )
}
