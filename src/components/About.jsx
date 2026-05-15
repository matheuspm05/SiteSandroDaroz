import { aboutContent, dentist, highlights } from '../data/siteData'

function About() {
  return (
    <section id="sobre" className="scroll-mt-28 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--sea)]">
              {aboutContent.eyebrow}
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-none text-[color:var(--ink)] sm:text-5xl">
              {aboutContent.title}
            </h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1fr_0.7fr]">
            <p className="max-w-2xl text-lg leading-8 text-[color:var(--muted)]">
              {dentist.description}
            </p>

            <div className="grid gap-3">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="border-l-2 border-[color:var(--clay)] py-2 pl-4"
                >
                  <span className="font-semibold text-[color:var(--ink)]">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
