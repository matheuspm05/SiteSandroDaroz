import { useState } from 'react'
import { dentist, navItems } from '../data/siteData'
import useDismissibleMenu from '../hooks/useDismissibleMenu'
import assetPath from '../utils/assetPath'
import WhatsAppMenu from './WhatsAppMenu'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [whatsAppOpen, setWhatsAppOpen] = useState(false)
  const whatsAppRef = useDismissibleMenu(whatsAppOpen, () => setWhatsAppOpen(false))

  return (
    <header className="sticky top-0 z-40 border-b border-[color:var(--line)] bg-[color:var(--paper)]/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-5 sm:px-6 lg:px-8">
        <a className="flex items-center gap-4" href="#inicio">
          <span className="relative block h-16 w-44 overflow-hidden">
            <img
              alt="Logo Dr. Sandro Daroz"
              className="absolute left-1/2 top-1/2 w-[120%] max-w-none -translate-x-1/2 -translate-y-1/2"
              src={assetPath('images/logo.png')}
            />
          </span>
          <span className="hidden border-l border-[color:var(--line)] pl-4 text-sm leading-5 text-[color:var(--muted)] sm:block">
            <strong className="block font-semibold text-[color:var(--ink)]">
              {dentist.specialty}
            </strong>
            {dentist.cro}
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Principal">
          {navItems.map((item) => (
            <a
              key={item.href}
              className="text-base font-medium text-[color:var(--muted)] transition hover:text-[color:var(--sea-deep)]"
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <div ref={whatsAppRef} className="relative">
            <button
              aria-expanded={whatsAppOpen}
              aria-haspopup="menu"
              className="rounded-full bg-[color:var(--ink)] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[color:var(--sea-deep)]"
              onClick={() => setWhatsAppOpen((open) => !open)}
              type="button"
            >
              Agendar consulta
            </button>
            {whatsAppOpen && (
              <WhatsAppMenu onSelect={() => setWhatsAppOpen(false)} />
            )}
          </div>
        </div>

        <button
          aria-expanded={menuOpen}
          aria-label="Abrir menu"
          className="grid h-11 w-11 place-items-center rounded-full border border-[color:var(--line)] text-[color:var(--ink)] lg:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          <span className="sr-only">Abrir menu</span>
          <span className="space-y-1.5">
            <span className="block h-0.5 w-5 bg-current" />
            <span className="block h-0.5 w-5 bg-current" />
            <span className="block h-0.5 w-5 bg-current" />
          </span>
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-[color:var(--line)] bg-[color:var(--paper)] px-4 py-4 lg:hidden">
          <nav className="grid gap-2" aria-label="Mobile">
            {navItems.map((item) => (
              <a
                key={item.href}
                className="rounded-2xl px-3 py-3 text-sm font-medium text-[color:var(--muted)] hover:bg-white"
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div ref={whatsAppRef} className="relative mt-3">
            <button
              aria-expanded={whatsAppOpen}
              aria-haspopup="menu"
              className="w-full rounded-full bg-[color:var(--ink)] px-5 py-3 text-sm font-semibold text-white"
              onClick={() => setWhatsAppOpen((open) => !open)}
              type="button"
            >
              Agendar consulta
            </button>
            {whatsAppOpen && (
              <WhatsAppMenu align="left" onSelect={() => setWhatsAppOpen(false)} />
            )}
          </div>
        </div>
      )}
    </header>
  )
}

export default Header
