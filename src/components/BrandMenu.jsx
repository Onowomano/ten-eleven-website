import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import './BrandMenu.css'

const ITEMS = [
  {
    label: 'Download logo',
    format: 'SVG',
    href: '/images/brand/logo.svg',
    filename: 'ten-eleven-logo.svg',
  },
  {
    label: 'Download wordmark',
    format: 'SVG',
    href: '/images/brand/wordmark.svg',
    filename: 'ten-eleven-wordmark.svg',
  },
  {
    label: 'Download brand assets',
    format: 'ZIP',
    href: '/downloads/ten-eleven-brand-assets.zip',
    filename: 'Ten Eleven Logo Asset.zip',
  },
]

// Minimum distance kept between the menu and the viewport edges.
const EDGE = 8

/**
 * Context menu for the header wordmark. `position` is the viewport point it
 * opens from; `onClose(returnFocus)` is called whenever it should go away.
 */
export default function BrandMenu({ position, onClose }) {
  const menuRef = useRef(null)
  const [placed, setPlaced] = useState(position)

  // Keep the menu on screen: shift left if it would overflow the right edge,
  // flip above the pointer if it would overflow the bottom. Runs before paint.
  useLayoutEffect(() => {
    const menu = menuRef.current
    const { width, height } = menu.getBoundingClientRect()
    const maxX = window.innerWidth - width - EDGE
    const fitsBelow = position.y + height + EDGE <= window.innerHeight
    setPlaced({
      x: Math.max(EDGE, Math.min(position.x, maxX)),
      y: fitsBelow ? position.y : Math.max(EDGE, position.y - height),
    })
    menu.querySelector('[role="menuitem"]')?.focus({ preventScroll: true })
  }, [position])

  useEffect(() => {
    const close = () => onClose(false)
    const onPointerDown = (e) => {
      if (!menuRef.current.contains(e.target)) close()
    }

    document.addEventListener('pointerdown', onPointerDown, true)
    window.addEventListener('scroll', close, true)
    window.addEventListener('resize', close)
    window.addEventListener('blur', close)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown, true)
      window.removeEventListener('scroll', close, true)
      window.removeEventListener('resize', close)
      window.removeEventListener('blur', close)
    }
  }, [onClose])

  const onKeyDown = (e) => {
    const items = [...menuRef.current.querySelectorAll('[role="menuitem"]')]
    const i = items.indexOf(document.activeElement)
    const focusAt = (n) => items[(n + items.length) % items.length].focus()

    switch (e.key) {
      case 'ArrowDown':
        focusAt(i + 1)
        break
      case 'ArrowUp':
        focusAt(i - 1)
        break
      case 'Home':
        focusAt(0)
        break
      case 'End':
        focusAt(items.length - 1)
        break
      case 'Escape':
        onClose(true)
        break
      case 'Tab':
        // Put focus back on the lockup without cancelling the key, so the
        // browser's own Tab / Shift+Tab then moves on from there.
        onClose(true)
        return
      default:
        return
    }
    e.preventDefault()
  }

  return createPortal(
    <div
      ref={menuRef}
      className="brand-menu"
      role="menu"
      aria-label="Brand downloads"
      style={{ left: placed.x, top: placed.y }}
      onKeyDown={onKeyDown}
      onContextMenu={(e) => e.preventDefault()}
    >
      {ITEMS.map((item) => (
        <a
          key={item.href}
          className="brand-menu__item"
          role="menuitem"
          href={item.href}
          download={item.filename}
          // Close after the click has started the download, not before.
          onClick={() => setTimeout(() => onClose(true))}
        >
          <img className="brand-menu__icon" src="/images/icons/download.svg" alt="" width="16" height="16" />
          <span className="brand-menu__label">{item.label}</span>
          <span className="brand-menu__format">{item.format}</span>
        </a>
      ))}
    </div>,
    document.body,
  )
}
