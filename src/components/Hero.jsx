import { useRef } from 'react'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'
import Reveal from './Reveal.jsx'
import './Hero.css'

gsap.registerPlugin(SplitText, useGSAP)

/*
  Splits an element into masked words and slides each word up into view, one
  after another. autoSplit re-splits when the fonts finish loading or the
  width changes; returning the tween from onSplit lets GSAP carry the
  animation's progress over to the new split.
*/
function revealWords(target, { delay = 0, stagger = 0.06 } = {}) {
  return SplitText.create(target, {
    type: 'words',
    mask: 'words',
    autoSplit: true,
    onSplit(self) {
      gsap.set(target, { visibility: 'visible' })
      return gsap.from(self.words, {
        yPercent: 110,
        duration: 0.9,
        ease: 'expo.out',
        stagger,
        delay,
      })
    },
  })
}

export default function Hero() {
  const root = useRef(null)

  useGSAP(
    () => {
      // Reduced motion: no split, no animation; the CSS never hides the text.
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        // The last of the 12 headline words starts at ~0.8s; the tagline picks up there.
        revealWords('.hero__title', { delay: 0.15, stagger: 0.06 })
        revealWords('.hero__tagline', { delay: 0.8, stagger: 0.035 })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className="hero frame">
      <h1 className="hero__title">
        A premium salon rooted in craft, creativity and community without sacrificing care.
      </h1>
      <Reveal className="hero__image">
        <img
          src="/images/hero.webp"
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
