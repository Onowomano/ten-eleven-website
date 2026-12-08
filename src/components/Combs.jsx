import Reveal from './Reveal.jsx'
import './Combs.css'

// A fixed still-life arrangement, so the pieces are placed absolutely using
// the Figma coordinates (see Combs.css).
export default function Combs() {
  return (
    <Reveal as="section" className="combs" aria-label="The Ten Eleven tools">
      {/* Outlined logo behind the pieces. The mobile file keeps the stroke at
          2px at its smaller size, rather than thinning the desktop one. */}
      <picture className="combs__logo" aria-hidden="true">
        <source media="(min-width: 900px)" srcSet="/images/brand/logo-outline.svg" />
        <img src="/images/brand/logo-outline-sm.svg" alt="" width="336" height="172" loading="lazy" />
      </picture>
      <div className="combs__slot combs__slot--wide">
        <img
          src="/images/combs/comb-2.webp"
          alt="Ten Eleven wide-tooth comb"
          width="459"
          height="614"
          loading="lazy"
        />
      </div>
      <div className="combs__slot combs__slot--brush">
        <img src="/images/combs/comb-3.webp" alt="Ten Eleven paddle brush" width="421" height="754" loading="lazy" />
      </div>
      <div className="combs__slot combs__slot--pick">
        <img src="/images/combs/comb-1.webp" alt="Ten Eleven afro pick" width="383" height="686" loading="lazy" />
      </div>
    </Reveal>
  )
}
