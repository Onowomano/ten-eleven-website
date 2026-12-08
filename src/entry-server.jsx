/*
  Build-time only (see scripts/prerender.js): renders the page to HTML so
  search engines and link previews get real content, and builds the
  schema.org description of the salon. Never shipped to the browser.
*/
import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import SERVICES from './data/services.json'
import { ADDRESS, CONTACT, HOURS, LINKS } from './site.js'

export function render() {
  return renderToString(<App />)
}

// '5:00PM' → '17:00'
function to24h(time) {
  const [, h, m, ampm] = time.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i)
  const hour = (Number(h) % 12) + (ampm.toUpperCase() === 'PM' ? 12 : 0)
  return `${String(hour).padStart(2, '0')}:${m}`
}

// Days that share the same hours become one entry; closed days are left out.
function openingHours() {
  const byTime = new Map()
  for (const { day, time } of HOURS) {
    if (time.toLowerCase() === 'closed') continue
    if (!byTime.has(time)) byTime.set(time, [])
    byTime.get(time).push(day)
  }
  return [...byTime].map(([time, days]) => {
    const [opens, closes] = time.split('-').map(to24h)
    return { '@type': 'OpeningHoursSpecification', dayOfWeek: days, opens, closes }
  })
}

const naira = (n) => `₦${n.toLocaleString('en-NG')}`

function priceRange() {
  const prices = SERVICES.categories.flatMap((c) => c.services.map((s) => s.price_ngn))
  return `${naira(Math.min(...prices))} – ${naira(Math.max(...prices))}`
}

// https://schema.org/HairSalon
export function structuredData(siteUrl) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HairSalon',
    name: 'Ten Eleven Salon',
    description:
      'A premium salon rooted in craft, creativity and community. Natural hair care, sew-ins, colouring, wigs, braids, locs and more.',
    ...(siteUrl && { url: `${siteUrl}/`, image: `${siteUrl}/images/og-image.jpg` }),
    telephone: CONTACT.phone,
    email: CONTACT.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: ADDRESS.street,
      addressLocality: ADDRESS.locality,
      addressRegion: ADDRESS.region,
      addressCountry: ADDRESS.country,
    },
    openingHoursSpecification: openingHours(),
    priceRange: priceRange(),
    currenciesAccepted: 'NGN',
    sameAs: [LINKS.instagram],
    potentialAction: {
      '@type': 'ReserveAction',
      target: LINKS.book,
    },
  }
}
