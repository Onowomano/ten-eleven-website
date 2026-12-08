/*
  The FAQ lives in a Google Sheet with "Question" and "Answer" columns,
  published to the web as CSV. This module has no dependencies so both the
  build (scripts/fetch-faqs.js) and the browser (components/Faq.jsx) use it.

  The sheet is edited by hand, so anything can be in it. parseFaqs() never
  throws: it returns the rows it could use and a list of what it skipped.
  If no row is usable it returns no rows, and callers keep what they had.
*/

export const FAQ_SHEET_CSV =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vTYClwKetfPm9-egiJNS5lBVVgRtsG4pUwYIfrGmSpAey4fHvbAt0q4RJUlfpb_nGoFb0BSDn2l5v5b/pub?output=csv'

// What a cell shows when its formula breaks: #REF!, #N/A, #VALUE!, #ERROR!…
const FORMULA_ERROR = /^#(?:REF!|N\/A|VALUE!|NAME\?|DIV\/0!|NUM!|NULL!|ERROR!|SPILL!|CALC!)/i

// RFC 4180: quoted fields may hold commas, line breaks and "" for a quote.
export function parseCsv(text) {
  const rows = []
  let row = []
  let field = ''
  let quoted = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        field += '"'
        i++
      } else if (c === '"') quoted = false
      else field += c
    } else if (c === '"') quoted = true
    else if (c === ',') {
      row.push(field)
      field = ''
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++
      row.push(field)
      rows.push(row)
      row = []
      field = ''
    } else field += c
  }
  if (field || row.length) {
    row.push(field)
    rows.push(row)
  }
  return rows
}

// Trims each line, and keeps at most one blank line between paragraphs.
function clean(cell = '') {
  return cell
    .split('\n')
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

/**
 * @param {string} csv  the published sheet
 * @returns {{ faqs: {question: string, answer: string}[], problems: string[] }}
 */
export function parseFaqs(csv) {
  const problems = []
  const fail = (why) => ({ faqs: [], problems: [why] })

  if (typeof csv !== 'string' || !csv.trim()) return fail('The sheet is empty.')
  // An unpublished or deleted sheet answers with a Google sign-in or error page.
  if (/^\s*</.test(csv)) return fail('Got a web page instead of CSV: is the sheet still published to the web?')

  const [header = [], ...rows] = parseCsv(csv.replace(/^﻿/, ''))
  // Columns are found by name, so they can be reordered or have others beside them.
  const names = header.map((h) => clean(h).toLowerCase())
  const qCol = names.indexOf('question')
  const aCol = names.indexOf('answer')
  if (qCol < 0 || aCol < 0) {
    return fail(`The first row must name a "Question" and an "Answer" column; found: ${header.join(', ') || 'nothing'}.`)
  }

  const faqs = []
  const seen = new Set()
  rows.forEach((cells, i) => {
    const line = i + 2 // row number as the sheet shows it
    const question = clean(cells[qCol])
    const answer = clean(cells[aCol])
    if (!question && !answer) return // blank rows are fine
    if (FORMULA_ERROR.test(question) || FORMULA_ERROR.test(answer)) {
      problems.push(`Row ${line}: a cell shows a formula error, skipped.`)
    } else if (!question) {
      problems.push(`Row ${line}: answer without a question, skipped.`)
    } else if (!answer) {
      problems.push(`Row ${line}: "${question}" has no answer, skipped.`)
    } else if (seen.has(question.toLowerCase())) {
      problems.push(`Row ${line}: "${question}" is asked twice, kept the first.`)
    } else {
      seen.add(question.toLowerCase())
      faqs.push({ question, answer })
    }
  })

  if (!faqs.length) problems.push('No row has both a question and an answer.')
  return { faqs, problems }
}

/** Fetches and parses the sheet; throws on network errors or a timeout. */
export async function fetchFaqs({ signal, timeout = 8000 } = {}) {
  const timer = AbortSignal.timeout(timeout)
  const res = await fetch(FAQ_SHEET_CSV, {
    signal: signal ? AbortSignal.any([signal, timer]) : timer,
    cache: 'no-store',
  })
  if (!res.ok) throw new Error(`The sheet answered ${res.status} ${res.statusText}.`)
  return parseFaqs(await res.text())
}
