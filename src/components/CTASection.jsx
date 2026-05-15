import { useState } from 'react'
import { ctaContent } from '../data/siteData'
import useDismissibleMenu from '../hooks/useDismissibleMenu'
import WhatsAppMenu from './WhatsAppMenu'

function CTASection() {
  const [whatsAppOpen, setWhatsAppOpen] = useState(false)
  const menuRef = useDismissibleMenu(whatsAppOpen, () => setWhatsAppOpen(false))

  return (
    <section className="px-4 pb-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[1.25rem] border border-[color:var(--line)] bg-[color:var(--mist)] px-6 py-10 sm:px-10 lg:px-14">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--sea)]">
              {ctaContent.eyebrow}
            </p>
            <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-none text-[color:var(--ink)] sm:text-5xl">
              {ctaContent.title}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[color:var(--muted)] sm:text-lg">
              {ctaContent.description}
            </p>
          </div>
          <div ref={menuRef} className="relative">
            <button
              aria-expanded={whatsAppOpen}
              aria-haspopup="menu"
              className="w-full rounded-full bg-[color:var(--sea-deep)] px-6 py-4 font-semibold text-white transition hover:bg-[color:var(--ink)] sm:w-auto"
              onClick={() => setWhatsAppOpen((open) => !open)}
              type="button"
            >
              {ctaContent.buttonLabel}
            </button>
            {whatsAppOpen && (
              <WhatsAppMenu onSelect={() => setWhatsAppOpen(false)} />
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default CTASection
