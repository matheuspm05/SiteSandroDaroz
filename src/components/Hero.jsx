import { useState } from 'react'
import { dentist, heroStats } from '../data/siteData'
import useDismissibleMenu from '../hooks/useDismissibleMenu'
import WhatsAppMenu from './WhatsAppMenu'

function Hero() {
  const [whatsAppOpen, setWhatsAppOpen] = useState(false)
  const menuRef = useDismissibleMenu(whatsAppOpen, () => setWhatsAppOpen(false))

  return (
    <section
      id="inicio"
      className="relative isolate scroll-mt-28 overflow-hidden bg-[#0e302e] text-white"
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_15%,rgba(120,211,198,0.34),transparent_34%),linear-gradient(90deg,#0e302e_0%,#123936_42%,rgba(18,57,54,0.82)_68%,rgba(18,57,54,0.46)_100%)]" />
        <img
          alt=""
          aria-hidden="true"
          className="absolute bottom-0 right-[-4rem] h-full w-auto max-w-none object-contain object-bottom opacity-35 sm:right-0 sm:opacity-50 lg:opacity-80"
          src={dentist.portrait}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,48,46,0.06),rgba(14,48,46,0.18)_55%,rgba(9,30,29,0.76))]" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100vh-105px)] max-w-7xl flex-col justify-between gap-12 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="max-w-3xl">
          <div className="max-w-2xl">
            <p className="whitespace-pre-line text-sm font-semibold uppercase tracking-[0.2em] text-[#9fd7cf]">
              {dentist.heroEyebrow}
            </p>
            <h1 className="mt-6 text-5xl font-semibold leading-[0.88] text-white sm:text-6xl lg:text-7xl">
              {dentist.heroTitle}
            </h1>
            <p className="mt-5 max-w-xl text-2xl leading-tight text-white">
              {dentist.heroStatement}
            </p>
            <p className="mt-5 max-w-xl leading-8 text-white/72">
              {dentist.heroDescription}
            </p>
          </div>
        </div>

        <div className="max-w-3xl">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div ref={menuRef} className="relative">
              <button
                aria-expanded={whatsAppOpen}
                aria-haspopup="menu"
                className="w-full rounded-full bg-[#9fd7cf] px-6 py-4 text-center font-semibold text-[#10211e] transition hover:bg-white sm:w-auto"
                onClick={() => setWhatsAppOpen((open) => !open)}
                type="button"
              >
                Agendar pelo WhatsApp
              </button>
              {whatsAppOpen && (
                <WhatsAppMenu onSelect={() => setWhatsAppOpen(false)} />
              )}
            </div>
            <a
              className="rounded-full border border-white/35 px-6 py-4 text-center font-semibold text-white transition hover:border-white hover:bg-white/10"
              href="#tratamentos"
            >
              Conhecer tratamentos
            </a>
          </div>

          <div className="mt-10 grid gap-4 border-t border-white/20 pt-6 sm:grid-cols-3">
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <strong className="block text-3xl font-semibold text-white">
                  {stat.value}
                </strong>
                <span className="mt-1 block text-sm text-white/65">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
