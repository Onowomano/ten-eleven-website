import { LINKS } from '../site.js'
import './WhatsAppButton.css'

// Floating chat button, pinned to the bottom right of the screen.
export default function WhatsAppButton() {
  return (
    <a
      href={LINKS.whatsapp}
      className="whatsapp-button"
      target="_blank"
      rel="noopener"
      aria-label="Message us on WhatsApp"
    >
      <img src="/images/icons/whatsapp.svg" alt="" width="32" height="32" />
    </a>
  )
}
