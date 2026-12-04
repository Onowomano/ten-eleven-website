import { useCallback, useRef, useState } from 'react'
import { LINKS } from '../site.js'
import BrandMenu from './BrandMenu.jsx'
import './Header.css'

export default function Header() {
  const wordmarkRef = useRef(null)
  const [menuAt, setMenuAt] = useState(null)

  const openMenu = (e) => {
    e.preventDefault()
    // A keyboard-triggered context menu (Shift+F10 / Menu key) reports 0,0:
    // open it under the wordmark instead of in the corner.
    if (e.clientX === 0 && e.clientY === 0) {
      const rect = wordmarkRef.current.getBoundingClientRect()
      setMenuAt({ x: rect.left, y: rect.bottom + 8 })
    } else {
      setMenuAt({ x: e.clientX, y: e.clientY })
    }
  }

  const closeMenu = useCallback((returnFocus) => {
    setMenuAt(null)
    if (returnFocus) wordmarkRef.current?.focus()
  }, [])

  return (
    <header className="header frame">
      <a
        ref={wordmarkRef}
        href="/"
        className="header__wordmark"
        aria-label="Ten Eleven, home"
        onContextMenu={openMenu}
      >
        <img src="/images/brand/wordmark.svg" alt="" width="135" height="25" />
      </a>
      <a href="/" className="header__logo" aria-label="Ten Eleven, home">
        <img src="/images/brand/logo.svg" alt="" width="100" height="52" />
      </a>
      <a className="header__book" href={LINKS.book} target="_blank" rel="noopener">
        Book
      </a>
      {menuAt && <BrandMenu position={menuAt} onClose={closeMenu} />}
    </header>
  )
}
