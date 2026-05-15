import { trustContent, trustReasons } from '../data/siteData'

function TrustSection() {
  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl border-y border-[color:var(--line)] py-10">
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--sea)]">
              {trustContent.eyebrow}
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-none text-[color:var(--ink)] sm:text-5xl">
              {trustContent.title}
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {trustReasons.map((reason, index) => (
              <article key={reason.title} className="relative pt-6">
                <span className="absolute left-0 top-0 h-px w-16 bg-[color:var(--clay)]" />
                <span className="text-sm font-semibold text-[color:var(--clay)]">
                  0{index + 1}
                </span>
                <h3 className="mt-4 text-2xl font-semibold text-[color:var(--ink)]">
                  {reason.title}
                </h3>
                <p className="mt-3 leading-7 text-[color:var(--muted)]">
                  {reason.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default TrustSection
