import Reveal from './Reveal.jsx'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero frame">
      <h1 className="hero__title">
        A premium salon rooted in craft, creativity and community without sacrificing care.
      </h1>
      <Reveal className="hero__image">
        <img
          src="/hero-image.png"
          alt="A hand running a Ten Eleven branded comb through long dark hair"
          width="687"
          height="916"
          fetchPriority="high"
        />
      </Reveal>
      <p className="hero__tagline">
        Specialising in natural hair care, sew-ins, colouring, wigs, braids, locs and so much more.
      </p>
    </section>
  )
}
