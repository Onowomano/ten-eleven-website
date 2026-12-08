import { useEffect, useId, useRef, useState } from 'react'
/*
  Each entry is { question, answer }, the same shape a Google Sheet with
  "question" and "answer" columns would give. Answers are plain text with:
    {hours}, {address}   filled in from site.js, so they never drift
    [text](book)         a link; the name in brackets is a key of LINKS
*/
import FAQS from '../data/faqs.json'
import { ADDRESS, HOURS_SENTENCE, LINKS } from '../site.js'
import Reveal from './Reveal.jsx'
import './Faq.css'

// A quick blur that peaks halfway through the plus/minus morph and clears by
// the end, matching the 300ms fold of the vertical stroke.
const MORPH_BLUR = [{ filter: 'blur(0)' }, { filter: 'blur(1.5px)' }, { filter: 'blur(0)' }]

const FIELDS = { hours: HOURS_SENTENCE, address: ADDRESS.full }
const LINK = /\[([^\]]+)\]\((\w+)\)/g

function Answer({ text }) {
  const filled = text.replace(/\{(\w+)\}/g, (match, key) => FIELDS[key] ?? match)
  // split() with capture groups gives [text, label, key, text, label, key, …].
  const parts = filled.split(LINK)
  const out = []
  for (let i = 0; i < parts.length; i += 3) {
    if (parts[i]) out.push(parts[i])
    const [label, key] = [parts[i + 1], parts[i + 2]]
    if (label === undefined) continue
    const href = LINKS[key]
    out.push(
      href ? (
        <a key={i} className="faq__link" href={href} target="_blank" rel="noopener">
          {label}
        </a>
      ) : (
        label
      ),
    )
  }
  return <p>{out}</p>
}

function Icon({ open }) {
  const ref = useRef(null)
  const prevOpen = useRef(open)

  // Only when `open` actually changes, so icons don't blur on page load.
  useEffect(() => {
    if (prevOpen.current === open) return
    prevOpen.current = open
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    ref.current?.animate(MORPH_BLUR, { duration: 300, easing: 'ease' })
  }, [open])

  // lucide/plus; the vertical stroke folds away to leave lucide/minus.
  return (
    <svg
      ref={ref}
      className="faq__icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path className={`faq__icon-v ${open ? 'is-open' : ''}`} d="M12 5v14" />
    </svg>
  )
}

export default function Faq() {
  const id = useId()
  // One answer open at a time; the first starts open, as in the design.
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="faq" aria-labelledby={`${id}-title`}>
      <Reveal className="faq__content">
        <h2 id={`${id}-title`} className="faq__title">
          Got questions?
        </h2>
        <div className="faq__list">
          {FAQS.map(({ question, answer }, i) => {
            const open = i === openIndex
            return (
              <div key={question} className={`faq__item ${open ? 'is-open' : ''}`}>
                <h3 className="faq__heading">
                  <button
                    type="button"
                    className="faq__question"
                    aria-expanded={open}
                    aria-controls={`${id}-a${i}`}
                    onClick={() => setOpenIndex(open ? -1 : i)}
                  >
                    <Icon open={open} />
                    <span>{question}</span>
                  </button>
                </h3>
                <div id={`${id}-a${i}`} className="faq__answer" inert={!open}>
                  <div className="faq__answer-inner">
                    <Answer text={answer} />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </Reveal>
      <p className="faq__more">
        <span className="desktop-only">Got more questions?</span>
        <span className="mobile-only">Still have questions?</span>
        <br />
        <a className="faq__link" href={LINKS.whatsapp} target="_blank" rel="noopener">
          <span className="desktop-only">Send a WhatsApp message</span>
          <span className="mobile-only">Chat with us on WhatsApp</span>
        </a>
      </p>
    </section>
  )
}
