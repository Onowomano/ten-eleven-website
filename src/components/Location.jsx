import { HOURS_TABLE, LINKS, MAP_EMBED } from '../site.js'
import Button from './Button.jsx'
import Reveal from './Reveal.jsx'
import './Location.css'

export default function Location() {
  return (
    <section id="location" className="location" aria-labelledby="location-title">
      <Reveal className="location__content">
        <div className="location__info">
          <h2 id="location-title" className="location__title">
            Find us at <br />
            Eko Court Drive, VI
          </h2>
          <dl className="location__hours">
            {HOURS_TABLE.map(({ days, time }, i) => (
              <div key={days} className="location__row reveal-item" style={{ '--i': i }}>
                <dt>{days}</dt>
                <dd>{time}</dd>
              </div>
            ))}
          </dl>
          <Button href={LINKS.book} variant="solid" icon className="location__button">
            Book an appointment
          </Button>
        </div>
        <div className="location__visual">
          <img
            className="location__photo"
            src="/images/location/salon.webp"
            alt="Inside the salon: the Ten Eleven sign on a softly lit curtain, with gold balloons in front"
            width="1322"
            height="1322"
            loading="lazy"
          />
          <iframe
            className="location__map"
            src={MAP_EMBED}
            title="Map showing Ten Eleven Salon"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </Reveal>
    </section>
  )
}
