import { LINKS } from '../site.js'
import Button from './Button.jsx'
import Reveal from './Reveal.jsx'
import ShimmerLink from './ShimmerLink.jsx'
import './Booking.css'

// Each label is set on two lines, as in the design.
const STEPS = [
  ['Pick your', 'service'],
  ['Choose', 'your slot'],
  ['Walk', 'in ready'],
]

export default function Booking() {
  return (
    <section id="booking" className="booking" aria-labelledby="booking-title">
      <Reveal className="booking__card">
        <div className="booking__intro">
          <h2 id="booking-title" className="booking__title">
            Book in three steps, <br />
            zero back-and-forth
          </h2>
          <Button href={LINKS.book} variant="maroon" icon className="booking__button">
            Book an appointment
          </Button>
        </div>
        <ol className="booking__steps">
          {STEPS.map(([first, second], i) => (
            <li key={first} className="booking__step reveal-item" style={{ '--i': i }}>
              <span className="booking__num" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="booking__label">
                {first} <br />
                {second}
              </span>
            </li>
          ))}
        </ol>
      </Reveal>
      <div className="booking__chat">
        <p className="booking__prompt">Prefer to talk first?</p>
        <ShimmerLink href={LINKS.whatsapp}>Message us on WhatsApp</ShimmerLink>
      </div>
    </section>
  )
}
