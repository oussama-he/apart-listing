import Papa from 'papaparse'

const fields = ['title', 'description', 'price', 'url', 'date', 'image_url']

export function parseListings(csv) {
  const result = Papa.parse(csv, { header: true, skipEmptyLines: true })
  if (result.errors.length) throw new Error(`Invalid apartments.csv: ${result.errors[0].message}`)

  const missing = fields.filter((field) => !result.meta.fields?.includes(field))
  if (missing.length) throw new Error(`apartments.csv is missing columns: ${missing.join(', ')}`)

  return result.data
    .filter((row) => row.title?.trim())
    .map((row) => Object.fromEntries(fields.map((field) => [field, row[field] ?? ''])))
}
