import { clinics, clinicsContent } from '../data/siteData'

function Clinics() {
  return (
    <section id="consultorios" className="scroll-mt-28 bg-[color:var(--mist)] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--sea)]">
              {clinicsContent.eyebrow}
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-none text-[color:var(--ink)] sm:text-5xl">
              {clinicsContent.title}
            </h2>
          </div>
          <p className="max-w-2xl leading-8 text-[color:var(--muted)]">
            {clinicsContent.description}
          </p>
        </div>

        <div className="mt-10 grid gap-6">
          {clinics.map((clinic, index) => (
            <article
              key={clinic.id}
              className="grid overflow-hidden rounded-[1.25rem] border border-[color:var(--line)] bg-[color:var(--paper)] lg:grid-cols-[0.88fr_1.12fr]"
            >
              <div className="flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <span className="text-sm font-semibold text-[color:var(--clay)]">
                    0{index + 1}
                  </span>
                  <h3 className="mt-3 text-3xl font-semibold text-[color:var(--ink)]">
                    {clinic.city}
                  </h3>
                  <p className="mt-3 leading-7 text-[color:var(--muted)]">
                    {clinic.note}
                  </p>

                  <dl className="mt-6 space-y-4 text-[color:var(--muted)]">
                    <div>
                      <dt className="text-sm font-semibold text-[color:var(--ink)]">
                        Endereço
                      </dt>
                      <dd className="mt-1">{clinic.address}</dd>
                    </div>
                    {clinic.reference && (
                      <div>
                        <dt className="text-sm font-semibold text-[color:var(--ink)]">
                          Referência
                        </dt>
                        <dd className="mt-1">{clinic.reference}</dd>
                      </div>
                    )}
                    <div>
                      <dt className="text-sm font-semibold text-[color:var(--ink)]">
                        WhatsApp
                      </dt>
                      <dd className="mt-1">
                        <a
                          className="transition hover:text-[color:var(--sea-deep)]"
                          href={`https://wa.me/${clinic.whatsapp}`}
                          rel="noreferrer"
                          target="_blank"
                        >
                          {clinic.whatsappDisplay}
                        </a>
                      </dd>
                    </div>
                    <div>
                      <dt className="text-sm font-semibold text-[color:var(--ink)]">
                        Horário
                      </dt>
                      <dd className="mt-1">{clinic.schedule}</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a
                    className="rounded-full bg-[color:var(--sea-deep)] px-5 py-3 text-center font-semibold text-white transition hover:bg-[color:var(--ink)]"
                    href={`https://wa.me/${clinic.whatsapp}`}
                    rel="noreferrer"
                    target="_blank"
                  >
                    Agendar neste consultório
                  </a>
                  <a
                    className="rounded-full border border-[color:var(--line)] px-5 py-3 text-center font-semibold text-[color:var(--ink)] transition hover:border-[color:var(--clay)]"
                    href={clinic.mapsUrl}
                    rel="noreferrer"
                    target="_blank"
                  >
                    Abrir no Maps
                  </a>
                </div>
              </div>

              <div className="min-h-80 border-t border-[color:var(--line)] lg:border-l lg:border-t-0">
                <iframe
                  className="h-full min-h-80 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src={clinic.mapsEmbedUrl}
                  title={`Mapa do consultório em ${clinic.city}`}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Clinics
