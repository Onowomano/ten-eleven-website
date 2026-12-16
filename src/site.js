import HOURS from './data/hours.json'

export const LINKS = {
  book: 'https://book.withsplice.com/tenelevensalon/teneleven-salon',
  whatsapp:
    'https://api.whatsapp.com/send/?phone=2349131719490&text=Hello+TenEleven+Salon%21+I%27d+like+to+make+an+enquiry+about+your+services.&type=phone_number&app_absent=0',
  instagram: 'https://www.instagram.com/teneleven.salon/',
  email: 'mailto:teneleven.salon@gmail.com',
}

// Google Maps > Share > Embed a map, for the salon's listing.
export const MAP_EMBED =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.6684801635697!2d3.4207055758930593!3d6.436608293554628!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103bf5b367d16985%3A0xbdf6d5ee5d7bd21b!2sTen%20Eleven%20Salon!5e0!3m2!1sen!2sng!4v1797459033544!5m2!1sen!2sng'

export const CONTACT = {
  phone: '+234 913 171 9490',
  instagram: '@teneleven.salon',
  email: 'teneleven.salon@gmail.com',
}

const STREET = 'Block B, Eko Court, Kofo Abayomi'
const LOCALITY = 'Victoria Island'
const REGION = 'Lagos'

export const ADDRESS = {
  street: STREET,
  locality: LOCALITY,
  region: REGION,
  country: 'NG',
  // The footer's two lines.
  lines: ['Block B, Eko Court,', 'Kofo Abayomi, VI, Lagos'],
  // Written out in full, for sentences (the FAQ).
  full: `${STREET}, ${LOCALITY}, ${REGION}`,
}

// Opening hours, Sunday first, as in src/data/hours.json.
export { HOURS }

/*
  Opening hours live in src/data/hours.json; everything below is built from
  them. Consecutive days with the same time are grouped, starting the week on
  Monday; the footer and FAQ then put closed days last.
*/
const mondayFirst = [...HOURS.slice(1), HOURS[0]]
const isClosed = ({ time }) => time.toLowerCase() === 'closed'

const WEEK_GROUPS = mondayFirst.reduce((groups, entry) => {
  const last = groups.at(-1)
  if (last && last.time === entry.time) last.days.push(entry.day)
  else groups.push({ time: entry.time, days: [entry.day] })
  return groups
}, [])

const HOUR_GROUPS = [...WEEK_GROUPS].sort((a, b) => isClosed(a) - isClosed(b))

// Location section, in week order: { days: 'Tuesday - Saturday', time: '10:00 am – 5:00 pm' }
export const HOURS_TABLE = WEEK_GROUPS.map(({ time, days }) => ({
  days: days.length === 1 ? days[0] : `${days[0]} - ${days.at(-1)}`,
  time: time.replace(/\s*(AM|PM)/gi, (_, ampm) => ` ${ampm.toLowerCase()}`).replace(' - ', ' – '),
}))

// Footer: ['Tue - Sat, 10:00AM - 5:00PM', 'Sun, 2:00PM - 5:00PM', 'Mon, Closed']
const short = (day) => day.slice(0, 3)
export const HOURS_SUMMARY = HOUR_GROUPS.map(({ time, days }) =>
  days.length === 1
    ? `${short(days[0])}, ${time}`
    : `${short(days[0])} - ${short(days.at(-1))}, ${time}`,
)

// FAQ: 'Tuesday to Saturday from 10:00AM to 5:00PM, and Sundays from 2:00PM
// to 5:00PM. We’re closed on Mondays.'
const dayRange = (days) => (days.length === 1 ? `${days[0]}s` : `${days[0]} to ${days.at(-1)}`)
const openParts = HOUR_GROUPS.filter((g) => !isClosed(g)).map(
  ({ days, time }) => `${dayRange(days)} from ${time.replace(' - ', ' to ')}`,
)
const closedDays = HOUR_GROUPS.filter(isClosed).map(({ days }) => dayRange(days))
const andList = new Intl.ListFormat('en-GB', { type: 'conjunction' })

export const HOURS_SENTENCE =
  (openParts.length > 1
    ? `${openParts.slice(0, -1).join(', ')}, and ${openParts.at(-1)}.`
    : `${openParts[0]}.`) + (closedDays.length ? ` We’re closed on ${andList.format(closedDays)}.` : '')
