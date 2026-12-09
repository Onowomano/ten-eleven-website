import POPULAR_SERVICES from 'virtual:popular-services'
import { LINKS } from '../site.js'
import Button from './Button.jsx'
import Reveal from './Reveal.jsx'
import './Services.css'

export default function Services() {
  return (
    <section id="services" className="services" aria-labelledby="services-title">
      <img
        className="services__comb"
        src="/images/combs/comb-1.webp"
        alt=""
        width="383"
        height="686"
        loading="lazy"
      />
      <Reveal className="services__content">
        <h2 id="services-title" className="services__title">
          Popular <br className="mobile-only" />
          services
        </h2>
        <ol className="services__list">
          {POPULAR_SERVICES.map(({ name, fromPrice }, i) => (
            <li key={name} className="services__row reveal-item" style={{ '--i': i }}>
              <span className="services__num" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="services__name">{name}</span>
              <span className="services__price">From {fromPrice}</span>
            </li>
          ))}
        </ol>
        {/* Same destination as BOOK: the booking menu lists every service and price. */}
        <Button href={LINKS.book} size="lg" icon className="services__cta">
          View services &amp; pricing
        </Button>
      </Reveal>
    </section>
  )
}
