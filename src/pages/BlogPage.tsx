import { useMemo, useState } from 'react'
import { blogFilters, blogPosts, type BlogCategory } from '../data/siteData'
import { PlaceholderBlock } from '../components/common/PlaceholderBlock'
import { Reveal } from '../components/common/Reveal'
import { Seo } from '../components/common/Seo'
import { SectionHeading } from '../components/common/SectionHeading'

export function BlogPage() {
  const [activeFilter, setActiveFilter] = useState<BlogCategory>('All')

  const filteredPosts = useMemo(() => {
    if (activeFilter === 'All') {
      return blogPosts
    }

    return blogPosts.filter((post) => post.filterCategory === activeFilter)
  }, [activeFilter])

  return (
    <>
      <Seo
        title="Dental Health Tips & News | RajaRajeswari Dental Hospital Bengaluru"
        description="Read dental health tips, treatment guidance, and oral care updates from specialists at RajaRajeswari Dental Hospital."
      />
      <section className="mx-auto max-w-7xl px-4 py-16 md:py-20" id="blog">
        <SectionHeading
          eyebrow="Blog"
          title="Dental Health Tips & News"
          description="Expert guidance from our doctors to help you maintain healthy teeth and gums all year."
        />

        <Reveal className="mt-8 flex flex-wrap justify-center gap-2">
          {blogFilters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                activeFilter === filter
                  ? 'bg-brand-blue text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
              aria-pressed={activeFilter === filter}
            >
              {filter}
            </button>
          ))}
        </Reveal>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredPosts.map((post) => (
            <Reveal key={post.title}>
              <article className="h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <PlaceholderBlock label="Blog Image Placeholder" className="min-h-[160px]" />
                <span className="mt-4 inline-flex rounded-full bg-brand-accent px-3 py-1 text-xs font-semibold text-brand-blue">
                  {post.category}
                </span>
                <h2 className="mt-3 text-xl font-semibold text-slate-900">{post.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>
                <p className="mt-4 text-xs font-medium text-slate-500">
                  {post.author} | {post.date}
                </p>
                <button
                  type="button"
                  className="mt-4 text-sm font-semibold text-brand-blue transition hover:text-brand-blueDark"
                >
                  Read More →
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
