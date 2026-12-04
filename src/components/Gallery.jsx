import Reveal from './Reveal.jsx'
import './Gallery.css'

const PHOTOS = [
  { src: '/images/gallery/shop-1.webp', alt: 'Gold reception desk and balloons beneath the ten eleven sign' },
  { src: '/images/gallery/shop-2.webp', alt: 'Cream bow-shaped balloons in front of the ten eleven sign' },
  { src: '/images/gallery/shop-3.webp', alt: 'Wigs displayed on mannequin heads against a peach wall' },
  { src: '/images/gallery/shop-4.webp', alt: 'A velvet bow tied across the salon’s glass door' },
]

// Desktop: an endless, slowly drifting row (the set is rendered twice so the
// loop is seamless). Mobile: the photos simply stack.
export default function Gallery() {
  return (
    <Reveal as="section" className="gallery" aria-label="Inside the salon">
      <div className="gallery__track">
        {[0, 1].map((copy) =>
          PHOTOS.map(({ src, alt }) => (
            <figure
              key={`${copy}-${src}`}
              className={`gallery__item ${copy ? 'gallery__item--clone' : ''}`}
              aria-hidden={copy ? 'true' : undefined}
            >
              <img src={src} alt={copy ? '' : alt} width="462" height="616" loading="lazy" />
            </figure>
          )),
        )}
      </div>
    </Reveal>
  )
}
