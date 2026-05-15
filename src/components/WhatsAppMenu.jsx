import { clinics } from '../data/siteData'

function WhatsAppMenu({ align = 'right', direction = 'down', onSelect }) {
  const alignment = align === 'left' ? 'left-0' : 'right-0'
  const placement =
    direction === 'up' ? 'bottom-[calc(100%+0.75rem)]' : 'top-[calc(100%+0.75rem)]'

  return (
    <div
      role="menu"
      className={`absolute z-30 w-[min(18rem,calc(100vw-2rem))] rounded-[1.25rem] border border-[color:var(--line)] bg-[color:var(--paper)] p-2 shadow-2xl shadow-black/10 ${placement} ${alignment}`}
    >
      {clinics.map((clinic) => (
        <a
          key={clinic.id}
          className="block rounded-2xl px-4 py-3 text-left transition hover:bg-white"
          href={`https://wa.me/${clinic.whatsapp}`}
          onClick={onSelect}
          rel="noreferrer"
          role="menuitem"
          target="_blank"
        >
          <span className="block text-sm font-semibold text-[color:var(--ink)]">
            Agendar em {clinic.city.replace(' - ES', '')}
          </span>
          <span className="mt-1 block text-sm text-[color:var(--muted)]">
            Atendimento via WhatsApp
          </span>
        </a>
      ))}
    </div>
  )
}

export default WhatsAppMenu
