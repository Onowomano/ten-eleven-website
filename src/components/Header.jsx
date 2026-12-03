import { LINKS } from '../site.js'
import './Header.css'

export default function Header() {
  return (
    <header className="header frame">
      <a href="/" className="header__wordmark" aria-label="Ten Eleven, home">
        <img src="/brand-wordmark.svg" alt="" width="135" height="25" />
      </a>
      <a href="/" className="header__logo" aria-label="Ten Eleven, home">
        <img src="/brand-logo.svg" alt="" width="100" height="52" />
      </a>
      <a className="header__book" href={LINKS.book} target="_blank" rel="noopener">
        Book
      </a>
    </header>
  )
}
