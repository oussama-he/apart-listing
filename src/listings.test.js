import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { parseListings } from './listings.js'

const csv = await readFile(new URL('../apartments.csv', import.meta.url), 'utf8')

test('reads the supplied CSV without losing blank values or multiline descriptions', () => {
  const listings = parseListings(csv)

  assert.equal(listings.length, 2)
  assert.equal(listings[0].price, '550 MILLION')
  assert.equal(listings[0].description, '')
  assert.match(listings[1].description, /حي 20 مسكن EPBTP/)
  assert.equal(listings[1].price, '')
  assert.equal(listings[1].url, 'https://ouedkniss.com/appartement-vente-f3-jijel-algerie-d59448753')
})

test('rejects a CSV without the expected listing columns', () => {
  assert.throws(() => parseListings('title,price\nApartment,100'), /missing columns: description/)
})
