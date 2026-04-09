import { Link } from 'react-router-dom'
import { Seo } from '../components/common/Seo'

export function NotFoundPage() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-4xl flex-col items-center justify-center px-4 py-16 text-center">
      <Seo
        title="Page Not Found | RajaRajeswari Dental Hospital"
        description="The requested page was not found. Return to RajaRajeswari Dental Hospital home page."
      />
      <h1 className="text-4xl font-extrabold text-slate-900">Page Not Found</h1>
      <p className="mt-3 text-slate-600">The page you are looking for does not exist.</p>
      <Link
        to="/"
        className="mt-6 rounded-full bg-brand-blue px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-blueDark"
      >
        Back to Home
      </Link>
    </section>
  )
}
