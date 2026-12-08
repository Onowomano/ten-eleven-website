/*
  First step of `npm run build` (also `npm run faqs`). Copies the FAQ Google
  Sheet into src/data/faqs.json, which the prerendered page is built from.

  faqs.json is always the last good copy: if the sheet can't be reached or
  has no usable rows, it is left as it is and the build carries on, with a
  warning. Rows that can't be used are listed so they can be fixed.
*/
import fs from 'node:fs'
import path from 'node:path'
import { fetchFaqs } from '../src/data/faqSheet.js'

const root = path.resolve(import.meta.dirname, '..')
const file = path.join(root, 'src/data/faqs.json')
const rel = path.relative(root, file)

let result
try {
  result = await fetchFaqs({ timeout: 15000 })
} catch (err) {
  console.warn(`faqs: could not fetch the sheet (${err.message}). Keeping ${rel}.`)
  process.exit(0)
}

const { faqs, problems } = result
for (const p of problems) console.warn(`faqs: ${p}`)

if (!faqs.length) {
  console.warn(`faqs: nothing usable in the sheet. Keeping ${rel}.`)
} else {
  fs.writeFileSync(file, `${JSON.stringify(faqs, null, 2)}\n`)
  console.log(`faqs: wrote ${faqs.length} questions to ${rel}`)
}
