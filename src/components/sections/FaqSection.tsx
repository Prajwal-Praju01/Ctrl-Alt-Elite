import { useMemo, useState } from 'react'
import { faqItems } from '../../data/siteData'
import { ChevronDownIcon } from '../common/Icons'
import { Reveal } from '../common/Reveal'
import { SectionHeading } from '../common/SectionHeading'

export function FaqSection() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeQuestion, setActiveQuestion] = useState<string | null>(null)

  const filteredFaqs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) {
      return faqItems
    }

    return faqItems.filter(
      (faq) =>
        faq.question.toLowerCase().includes(query) || faq.answer.toLowerCase().includes(query),
    )
  }, [searchQuery])

  return (
    <section className="mx-auto max-w-5xl px-4 py-16 md:py-20" id="faq">
      <SectionHeading
        eyebrow="FAQ"
        title="Got Questions? We Have Answers."
        description="Search common patient questions and click any item to view details."
      />

      <Reveal className="mt-8">
        <label htmlFor="faq-search" className="sr-only">
          Search questions
        </label>
        <input
          id="faq-search"
          type="search"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="Search by treatment, cost, insurance, braces, implants..."
          className="w-full rounded-2xl border border-slate-300 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
          aria-label="Search FAQ questions"
        />
      </Reveal>

      <div className="mt-6 space-y-3">
        {filteredFaqs.map((faq) => {
          const isOpen = activeQuestion === faq.question
          return (
            <Reveal key={faq.question}>
              <article className="rounded-2xl border border-slate-200 bg-white shadow-sm">
                <button
                  type="button"
                  onClick={() => setActiveQuestion(isOpen ? null : faq.question)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={isOpen}
                >
                  <h3 className="text-base font-semibold text-slate-900">{faq.question}</h3>
                  <ChevronDownIcon
                    className={`h-5 w-5 shrink-0 text-slate-500 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen ? <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600">{faq.answer}</p> : null}
              </article>
            </Reveal>
          )
        })}
      </div>

      {filteredFaqs.length === 0 ? (
        <p className="mt-6 rounded-xl bg-slate-100 px-4 py-3 text-sm text-slate-600">
          No questions matched your search. Try terms like braces, implants, insurance, or timings.
        </p>
      ) : null}
    </section>
  )
}
