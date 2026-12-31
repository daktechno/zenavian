import { MessageCircle } from 'lucide-react'
import { WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../../utils/constants'

export default function WhatsAppButton() {
  const label = 'Direct Poultry Vet & Business Query'
  return (
    <aside className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6" aria-label="WhatsApp enquiry">
      <a
        href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${label} on WhatsApp`}
        className="group relative flex size-12 items-center justify-center rounded-pill bg-green-emerald text-white shadow-xl transition-all duration-200 hover:scale-105 hover:bg-green-emerald-hover active:bg-green-badge hover:ring-4 hover:ring-green-tint focus-visible:ring-4 focus-visible:ring-green-tint sm:size-14"
      >
        <MessageCircle aria-hidden="true" size={26} className="text-white" />
        <span className="pointer-events-none absolute right-16 hidden whitespace-nowrap rounded-lg border border-purple-glow bg-purple-midnight px-space-md py-space-xs text-label-sm text-text-light opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 md:block">
          {label}
        </span>
      </a>
    </aside>
  )
}
