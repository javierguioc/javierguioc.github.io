import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ENTRIES, ERRANDS, gate, nextWeight, owed } from './personal.ts'

test('Wallet halves what was shared, and a gift owes nothing', () => {
  const [dinner, taxi, paidBack, gift] = ENTRIES
  assert.equal(owed([]), 0)
  assert.equal(owed([dinner]), 42)
  assert.equal(owed([dinner, taxi]), 32)
  assert.equal(owed([dinner, gift]), owed([dinner]))
  assert.equal(owed([dinner, taxi, paidBack]), -8)
})

test('Jarvis only acts alone on what is mine', () => {
  assert.deepEqual([0, 1, 2, 3, 4].map((level) => gate(level as 0 | 1 | 2 | 3 | 4)), ['do', 'do', 'ask', 'ask', 'pin'])
  for (const e of ERRANDS) assert.equal(gate(e.level) === 'ask', Boolean(e.done), e.ask)
})

test('Fitness raises the weight only when every set reached the top', () => {
  assert.equal(nextWeight([12, 12, 11]), 60)
  assert.equal(nextWeight([12, 12, 12]), 62.5)
  const next = nextWeight([12, 13, 12])
  assert.ok(next >= 60 * 1.025 && next <= 60 * 1.05)
})
