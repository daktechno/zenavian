import { Mail, MessageCircle } from 'lucide-react'
import { EMAIL, WHATSAPP_DISPLAY, buildWhatsAppUrl } from '../../utils/constants'

export default function TopContactBar() {
  return (
    <div className="border-b border-purple-glow bg-purple-midnight text-label-sm text-text-light">
      <div className="container-page flex h-9 items-center justify-between gap-space-md">
        <a
          href={`mailto:${EMAIL}`}
          className="flex h-9 min-w-0 items-center gap-space-xs text-footer-link transition-colors hover:text-purple-lilac active:text-white"
        >
          <Mail aria-hidden="true" size={14} className="shrink-0 text-purple-lilac" />
          <span className="truncate">{EMAIL}</span>
        </a>
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-9 shrink-0 items-center gap-space-xs text-footer-link transition-colors hover:text-purple-lilac active:text-white"
        >
          <MessageCircle aria-hidden="true" size={14} className="shrink-0 text-green-mint" />
          <span>
            WhatsApp<span className="hidden sm:inline">: {WHATSAPP_DISPLAY}</span>
          </span>
        </a>
      </div>
    </div>
  )
}
