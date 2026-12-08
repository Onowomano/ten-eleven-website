import { ADDRESS, CONTACT, HOURS_SUMMARY, LINKS } from '../site.js'
import Reveal from './Reveal.jsx'
import './Footer.css'

const YEAR = new Date().getFullYear()

const CONTACT_ROWS = [
  { label: 'WhatsApp', value: CONTACT.phone, href: LINKS.whatsapp },
  { label: 'Instagram', value: CONTACT.instagram, href: LINKS.instagram },
  { label: 'Email', value: CONTACT.email, href: LINKS.email },
]

function Row({ label, children }) {
  return (
    <div className="footer__row">
      <p className="footer__label">{label}</p>
      <div className="footer__value">{children}</div>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="footer">
      <Reveal className="footer__info">
        <div className="footer__group">
          <Row label="Find us">
            <address>
              {ADDRESS.lines[0]}
              <br />
              {ADDRESS.lines[1]}
            </address>
          </Row>
          <Row label="Opening Hours">
            {HOURS_SUMMARY.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </Row>
        </div>
        <address className="footer__group footer__group--contact">
          {CONTACT_ROWS.map(({ label, value, href }) => (
            <Row key={label} label={label}>
              <a
                className="text-link footer__link"
                href={href}
                {...(href.startsWith('http') && { target: '_blank', rel: 'noopener' })}
              >
                {value}
              </a>
            </Row>
          ))}
        </address>
      </Reveal>
      <div className="footer__wordmark" aria-hidden="true">
        <img src="/images/brand/wordmark.svg" alt="" width="135" height="25" loading="lazy" />
      </div>
      {/* The prerendered HTML has the build year; let the browser's year win. */}
      <p className="footer__copyright" suppressHydrationWarning>
        © Ten Eleven Salon {YEAR}
      </p>
    </footer>
  )
}
