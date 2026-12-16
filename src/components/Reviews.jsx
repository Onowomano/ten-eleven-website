import ALL_REVIEWS from '../data/reviews.json'
import Reveal from './Reveal.jsx'
import Shimmer from './Shimmer.jsx'
import './Reviews.css'

// Only reviews with a truncated_review in reviews.json get a card.
const REVIEWS = ALL_REVIEWS.filter((r) => r.truncated_review?.trim())

// The title's rating is the average across every review, card or not.
const AVERAGE = ALL_REVIEWS.reduce((sum, r) => sum + r.star_rating, 0) / ALL_REVIEWS.length

// Desktop: the row is two identical halves, drifting by one half per loop. The
// reviews repeat until a half has 8+ cards, enough to span a very wide screen.
const HALF = Math.ceil(8 / REVIEWS.length) * REVIEWS.length
const CARDS = Array.from({ length: HALF * 2 }, (_, i) => REVIEWS[i % REVIEWS.length])

function Rating({ value }) {
  return (
    <>
      <span className="reviews__star" />
      {value.toFixed(1)}
    </>
  )
}

// Desktop: an endless, slowly drifting row that pauses on hover. Mobile: the
// cards simply stack, without the repeats.
export default function Reviews() {
  if (REVIEWS.length === 0) return null

  return (
    <section id="reviews" className="reviews" aria-labelledby="reviews-title">
      <Reveal className="reviews__intro">
        <p className="reviews__rated">
          Rated{' '}
          <Shimmer className="reviews__rating">
            <Rating value={AVERAGE} />
          </Shimmer>{' '}
          by our clients
        </p>
        <h2 id="reviews-title" className="reviews__title">
          Clients come once, <br />
          then they come back
        </h2>
      </Reveal>
      <Reveal className="reviews__row">
        <div className="reviews__track" style={{ '--cards': HALF }}>
          {CARDS.map(({ name, star_rating, truncated_review }, i) => {
            const clone = i >= REVIEWS.length
            return (
              <figure
                key={i}
                className={`reviews__card ${clone ? 'reviews__card--clone' : ''}`}
                aria-hidden={clone ? 'true' : undefined}
              >
                <div
                  className="reviews__rating"
                  role="img"
                  aria-label={`${star_rating} out of 5 stars`}
                >
                  <Rating value={star_rating} />
                </div>
                <blockquote className="reviews__quote">{truncated_review}</blockquote>
                <figcaption className="reviews__name">{name}</figcaption>
              </figure>
            )
          })}
        </div>
      </Reveal>
    </section>
  )
}
