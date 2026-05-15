import { clinics, dentist, footerContent, socialLinks } from '../data/siteData'

function Footer() {
  return (
    <footer
      id="contato"
      className="scroll-mt-28 border-t border-[color:var(--line)] bg-[color:var(--paper)] py-12"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--sea)]">
            {footerContent.eyebrow}
          </p>
          <h2 className="mt-4 text-4xl font-semibold text-[color:var(--ink)]">
            {dentist.name}
          </h2>
          <p className="mt-2 text-[color:var(--muted)]">{dentist.cro}</p>
          <p className="mt-5 max-w-xl leading-8 text-[color:var(--muted)]">
            {footerContent.description}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[color:var(--ink)]">
              WhatsApp
            </h3>
            <ul className="mt-3 space-y-3 text-[color:var(--muted)]">
              {clinics.map((clinic) => (
                <li key={clinic.id}>
                  <span className="block text-sm text-[color:var(--ink)]">
                    {clinic.city}
                  </span>
                  <a
                    className="transition hover:text-[color:var(--sea-deep)]"
                    href={`https://wa.me/${clinic.whatsapp}`}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {clinic.whatsappDisplay}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[color:var(--ink)]">
              Redes
            </h3>
            <a
              className="mt-3 inline-flex items-center gap-3 rounded-full border border-[color:var(--line)] px-4 py-3 font-semibold text-[color:var(--ink)] transition hover:border-[color:var(--clay)] hover:text-[color:var(--sea-deep)]"
              href={socialLinks.instagram}
              rel="noreferrer"
              target="_blank"
            >
              <svg
                aria-hidden="true"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
              >
                <rect height="18" rx="5" width="18" x="3" y="3" />
                <circle cx="12" cy="12" r="4.5" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
              <span>Instagram do Dr. Sandro</span>
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-[color:var(--line)] px-4 pt-6 text-sm text-[color:var(--muted)] sm:px-6 lg:px-8">
        {footerContent.disclaimer}
      </div>
    </footer>
  )
}

export default Footer
