import { POPULAR_SERVICES } from '../data/popularServices.js'
import { LINKS } from '../site.js'
import Reveal from './Reveal.jsx'
import ShimmerLink from './ShimmerLink.jsx'
import './Services.css'

export default function Services() {
  return (
    <section id="services" className="services" aria-labelledby="services-title">
      {/* Reveal watches this still wrapper; the image inside slides in from
          off-screen, where it could not trigger its own entrance. */}
      <Reveal className="services__comb">
        <img src="/images/combs/comb-1.webp" alt="" width="383" height="686" loading="lazy" />
      </Reveal>
      <Reveal className="services__content">
        <div className="services__intro">
          <h2 id="services-title" className="services__title">
            Eight ways we <br />
            look after your hair
          </h2>
          {/* Same destination as BOOK: the booking menu lists every service and price. */}
          <ShimmerLink className="services__link" href={LINKS.book}>
            View services &amp; pricing
          </ShimmerLink>
        </div>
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
      </Reveal>
    </section>
  )
}
