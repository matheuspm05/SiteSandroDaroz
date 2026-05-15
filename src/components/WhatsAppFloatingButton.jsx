import { useState } from 'react'
import useDismissibleMenu from '../hooks/useDismissibleMenu'
import assetPath from '../utils/assetPath'
import WhatsAppMenu from './WhatsAppMenu'

function WhatsAppFloatingButton() {
  const [open, setOpen] = useState(false)
  const menuRef = useDismissibleMenu(open, () => setOpen(false))

  return (
    <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
      <div ref={menuRef} className="relative">
        {open && <WhatsAppMenu direction="up" onSelect={() => setOpen(false)} />}
        <button
          aria-expanded={open}
          aria-haspopup="menu"
          className="grid h-16 w-16 place-items-center overflow-hidden rounded-full shadow-2xl shadow-black/20 transition hover:scale-105"
          onClick={() => setOpen((current) => !current)}
          type="button"
        >
          <span className="sr-only">Abrir opções de WhatsApp</span>
          <img
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover"
            src={assetPath('icons/icone zap.png')}
          />
        </button>
      </div>
    </div>
  )
}

export default WhatsAppFloatingButton
