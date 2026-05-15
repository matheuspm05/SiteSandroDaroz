import { treatments, treatmentsIntro } from '../data/siteData'
import Icon from './Icon'

function Treatments() {
  const featuredTreatment = treatments.find((treatment) => treatment.role === 'featured')
  const entryTreatment = treatments.find((treatment) => treatment.role === 'entry')
  const supportingTreatments = treatments.filter((treatment) => !treatment.role)

  return (
    <section id="tratamentos" className="scroll-mt-28 bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--sea)]">
              {treatmentsIntro.eyebrow}
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-none text-[color:var(--ink)] sm:text-5xl">
              {treatmentsIntro.title}
            </h2>
          </div>
          <p className="max-w-2xl leading-8 text-[color:var(--muted)]">
            {treatmentsIntro.description}
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.08fr_0.92fr]">
          {featuredTreatment && (
            <article className="rounded-[1.25rem] border border-[color:var(--line)] bg-[color:var(--mist)] p-7">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <span className="inline-flex rounded-full bg-[color:var(--sea-deep)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-white">
                    Principal
                  </span>
                  <Icon
                    className="mt-7 h-9 w-9 text-[color:var(--sea-deep)]"
                    name={featuredTreatment.icon}
                  />
                  <h3 className="mt-5 text-4xl font-semibold text-[color:var(--ink)]">
                    {featuredTreatment.title}
                  </h3>
                </div>
                <p className="max-w-md leading-8 text-[color:var(--muted)] sm:pt-12">
                  {featuredTreatment.description}
                </p>
              </div>
              <p className="mt-8 border-t border-[color:var(--line)] pt-5 text-sm text-[color:var(--muted)]">
                Reabilitação com planejamento individualizado e acompanhamento
                profissional.
              </p>
            </article>
          )}

          {entryTreatment && (
            <article className="rounded-[1.25rem] border border-[color:var(--line)] p-7">
              <span className="inline-flex rounded-full border border-[color:var(--line)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[color:var(--muted)]">
                Primeiro passo
              </span>
              <Icon
                className="mt-7 h-8 w-8 text-[color:var(--sea)]"
                name={entryTreatment.icon}
              />
              <h3 className="mt-5 text-3xl font-semibold text-[color:var(--ink)]">
                {entryTreatment.title}
              </h3>
              <p className="mt-3 leading-7 text-[color:var(--muted)]">
                {entryTreatment.description}
              </p>
            </article>
          )}
        </div>

        <div className="mt-5 grid gap-x-6 gap-y-0 border-y border-[color:var(--line)] md:grid-cols-2 xl:grid-cols-5">
          {supportingTreatments.map((treatment) => (
            <article
              key={treatment.id}
              className="border-b border-[color:var(--line)] py-6 last:border-b-0 md:[&:nth-last-child(-n+2)]:border-b-0 xl:border-b-0"
            >
              <h3 className="text-2xl font-semibold leading-tight text-[color:var(--ink)]">
                {treatment.title}
              </h3>
              <p className="mt-3 leading-7 text-[color:var(--muted)]">
                {treatment.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Treatments
