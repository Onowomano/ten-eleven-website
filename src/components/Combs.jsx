import Reveal from './Reveal.jsx'
import './Combs.css'

// A fixed still-life arrangement, so the pieces are placed absolutely using
// the Figma coordinates (see Combs.css).
export default function Combs() {
  return (
    <Reveal as="section" className="combs" aria-label="The Ten Eleven tools">
      <div className="combs__slot combs__slot--wide">
        <img
          src="/comb-2.png"
          alt="Ten Eleven wide-tooth comb"
          width="459"
          height="614"
          loading="lazy"
        />
      </div>
      <div className="combs__slot combs__slot--brush">
        <img src="/comb-3.png" alt="Ten Eleven paddle brush" width="421" height="754" loading="lazy" />
      </div>
      <div className="combs__slot combs__slot--pick">
        <img src="/comb-1.png" alt="Ten Eleven afro pick" width="383" height="686" loading="lazy" />
      </div>
    </Reveal>
  )
}
