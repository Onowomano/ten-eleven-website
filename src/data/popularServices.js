/*
  The six "Popular services" rows on the landing page, built from the salon's
  booking menu (services.json). This runs at build time, not in the browser:
  vite.config.js turns it into the `virtual:popular-services` module, so a
  bad category fails the build instead of shipping a blank page, and the full
  menu never reaches the client bundle. Each row names the booking categories it
  draws from; `include` / `exclude` match service names, for categories that
  mix more than one kind of service (e.g. "Braids, Weave & Sew-Ins").
  Categories not listed here (add-ons, children, take-downs, cuts, laundry,
  maintenance) are deliberately left out.
*/
const ROWS = [
  {
    name: 'Natural hair care',
    from: [
      { category: 'natural-hair-and-scalp-treatments' },
      { category: 'natural-hair-detangling' },
    ],
  },
  {
    name: 'Braids & protective styles',
    from: [
      { category: 'natural-hair-styling-protective-styles' },
      { category: 'braids-weave-sew-ins', exclude: /sew-in|wig/i },
    ],
  },
  {
    name: 'Weaves & sew-ins',
    from: [
      { category: 'braids-weave-sew-ins', include: /sew-in/i },
      { category: 'wig-construction-sew-ins', include: /sew-in/i },
    ],
  },
  {
    name: 'Wigs & installations',
    from: [
      { category: 'wig-installations' },
      { category: 'wig-construction-sew-ins', include: /wig/i },
    ],
  },
  {
    name: 'Locs care',
    from: [{ category: 'locs-care' }],
  },
  {
    name: 'Hair colouring & treatments',
    from: [
      // Colour services only: the plain treatments (rinses, relaxers…) are
      // already under "Natural hair care" and would drag "From" down to ₦20,000.
      { category: 'natural-hair-dye' },
      { category: 'extensions-and-wigs-coloring-highlights' },
    ],
  },
]

const naira = (n) => `₦${n.toLocaleString('en-NG')}`

// services.json → [{ name, fromPrice: '₦10,000' }]
export function buildPopularServices(services) {
  const byId = new Map(services.categories.map((c) => [c.id, c]))

  const servicesFor = ({ category, include, exclude }) => {
    const found = byId.get(category)
    if (!found) throw new Error(`popularServices: no category "${category}" in services.json`)
    return found.services.filter(
      ({ name }) => (!include || include.test(name)) && (!exclude || !exclude.test(name)),
    )
  }

  return ROWS.map(({ name, from }) => {
    const prices = from.flatMap(servicesFor).map((s) => s.price_ngn)
    if (!prices.length || !prices.every(Number.isFinite)) {
      throw new Error(`popularServices: "${name}" has no usable prices in services.json`)
    }
    return { name, fromPrice: naira(Math.min(...prices)) }
  })
}
