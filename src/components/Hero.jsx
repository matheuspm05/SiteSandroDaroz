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
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_14%,rgba(160,226,217,0.24),transparent_28%),radial-gradient(circle_at_78%_34%,rgba(199,238,233,0.18),transparent_25%),linear-gradient(135deg,#0b2826_0%,#113b38_45%,#0d302e_100%)]" />
        <div className="absolute -right-20 bottom-[-18rem] h-[42rem] w-[42rem] rounded-full border border-white/10 bg-white/[0.035]" />
        <div className="absolute right-[10%] top-16 hidden h-[34rem] w-[34rem] rounded-full border border-white/10 lg:block" />
        <img
          alt=""
          aria-hidden="true"
          className="absolute bottom-0 right-[-4rem] hidden h-full w-auto max-w-none object-contain object-bottom opacity-35 drop-shadow-[-2rem_1rem_2.5rem_rgba(4,18,17,0.32)] sm:block sm:right-0 sm:opacity-50 lg:opacity-90"
          src={dentist.portrait}
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,40,38,0.98)_0%,rgba(11,40,38,0.9)_42%,rgba(11,40,38,0.42)_68%,rgba(11,40,38,0.04)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-[linear-gradient(180deg,transparent,rgba(5,21,20,0.72))]" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col justify-start gap-10 px-4 pb-0 pt-12 sm:min-h-[calc(100vh-105px)] sm:justify-between sm:gap-12 sm:px-6 sm:pb-12 lg:px-8 lg:py-16">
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

        <div className="relative mt-2 min-h-[23rem] overflow-hidden sm:hidden">
          <div className="absolute inset-x-[-2rem] bottom-[-8rem] h-72 rounded-full bg-white/[0.045]" />
          <img
            alt="Retrato do Dr. Sandro Daroz"
            className="absolute bottom-0 left-1/2 h-[22rem] w-auto max-w-none -translate-x-1/2 object-contain object-bottom drop-shadow-[0_1rem_2rem_rgba(4,18,17,0.34)]"
            src={dentist.portrait}
          />
        </div>
      </div>
    </section>
  )
}

export default Hero
