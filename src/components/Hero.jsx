import { useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { LINKS } from "../site.js";
import Button from "./Button.jsx";
import "./Hero.css";

gsap.registerPlugin(SplitText, useGSAP);

/*
  Splits an element into masked words and slides each word up into view, one
  after another. autoSplit re-splits when the fonts finish loading or the
  width changes; returning the tween from onSplit lets GSAP carry the
  animation's progress over to the new split.
*/
function revealWords(target, { delay = 0, stagger = 0.06 } = {}) {
  return SplitText.create(target, {
    type: "words",
    mask: "words",
    autoSplit: true,
    onSplit(self) {
      gsap.set(target, { visibility: "visible" });
      return gsap.from(self.words, {
        yPercent: 110,
        duration: 0.9,
        ease: "expo.out",
        stagger,
        delay,
      });
    },
  });
}

/*
  Wipes the photo in from top to bottom by animating its clip-path. Waits for
  the image to decode so the wipe never plays over an empty box.
*/
function revealImage(wrap) {
  const img = wrap.querySelector("img");
  const play = () =>
    gsap.fromTo(
      wrap,
      { clipPath: "inset(0% 0% 100% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "expo.inOut" },
    );
  if (img.complete) play();
  else img.decode().then(play, play);
}

export default function Hero() {
  const root = useRef(null);

  useGSAP(
    () => {
      // Reduced motion: no split, no animation; the CSS never hides the text.
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        // The last of the 12 headline words starts at ~0.8s; the tagline and
        // buttons come in while it finishes.
        revealImage(root.current.querySelector(".hero__image"));
        revealWords(".hero__title", { delay: 0.15, stagger: 0.06 });
        revealWords(".hero__tagline", { delay: 0.55, stagger: 0.035 });
        gsap.from(".hero__actions", {
          autoAlpha: 0,
          y: 16,
          duration: 0.9,
          ease: "expo.out",
          delay: 0.65,
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="home" ref={root} className="hero">
      <h1 className="hero__title">
        A premium salon rooted in craft, creativity and community without
        sacrificing care.
      </h1>
      {/* Wiped in top to bottom by revealImage() rather than faded, so the
          page's largest paint is never transparent. */}
      <div className="hero__image">
        <img
          src="/images/hero.webp"
          alt="A hand running a Ten Eleven branded comb through long dark hair"
          width="687"
          height="916"
          fetchPriority="high"
        />
      </div>
      <div className="hero__meta">
        <p className="hero__tagline">
          Specialised in natural hair care, sew-ins, colouring, wigs, braids,
          locs and so much more.
        </p>
        <div className="hero__actions">
          <Button href={LINKS.book} variant="solid" icon>
            Book an appointment
          </Button>
          <Button href={LINKS.whatsapp} whatsapp>
            Message us
          </Button>
        </div>
      </div>
    </section>
  );
}
