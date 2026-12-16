import { useCallback, useRef, useState } from "react";
import { LINKS } from "../site.js";
import BrandMenu from "./BrandMenu.jsx";
import Button from "./Button.jsx";
import "./Header.css";

const NAV = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#faq", label: "FAQs" },
];

export default function Header() {
  const lockupRef = useRef(null);
  const [menuAt, setMenuAt] = useState(null);

  const openMenu = (e) => {
    e.preventDefault();
    // Always anchor the menu under the lockup, whether opened by pointer or
    // keyboard, rather than at the click point.
    const rect = lockupRef.current.getBoundingClientRect();
    setMenuAt({ x: rect.left, y: rect.bottom + 14 });
  };

  const closeMenu = useCallback((returnFocus) => {
    setMenuAt(null);
    if (returnFocus) lockupRef.current?.focus();
  }, []);

  return (
    <header className="header">
      {/* Desktop only: the mobile design has just the lockup and BOOK. */}
      <nav className="header__nav" aria-label="Main">
        {NAV.map(({ href, label }) => (
          <a key={href} className="text-link" href={href}>
            {label}
          </a>
        ))}
      </nav>
      <a
        ref={lockupRef}
        href="#home"
        className="header__lockup"
        aria-label="Ten Eleven, home"
        onContextMenu={openMenu}
      >
        <img src="/images/brand/lockup.svg" alt="" width="84" height="64" />
      </a>
      <Button href={LINKS.book} className="header__book">
        Book now
      </Button>
      {menuAt && <BrandMenu position={menuAt} onClose={closeMenu} />}
    </header>
  );
}
