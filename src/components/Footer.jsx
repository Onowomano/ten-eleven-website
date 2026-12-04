import { ADDRESS, HOURS_SUMMARY, LINKS } from '../site.js'
import Reveal from './Reveal.jsx'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <Reveal className="footer__info frame">
        <address className="footer__col">
          <p>
            {ADDRESS[0]}
            <br />
            {ADDRESS[1]}
          </p>
          {HOURS_SUMMARY.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </address>
        <nav className="footer__col" aria-label="Contact">
          <a className="text-link" href={LINKS.book} target="_blank" rel="noopener">
            Book now
          </a>
          <a className="text-link" href={LINKS.whatsapp} target="_blank" rel="noopener">
            WhatsApp
          </a>
          <a className="text-link" href={LINKS.instagram} target="_blank" rel="noopener">
            Instagram
          </a>
        </nav>
      </Reveal>
      <div className="footer__wordmark frame" aria-hidden="true">
        <img src="/images/brand/wordmark.svg" alt="" width="135" height="25" loading="lazy" />
      </div>
    </footer>
  )
}
