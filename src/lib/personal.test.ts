import assert from 'node:assert/strict'
import { test } from 'node:test'
import { BALANCE, BILLS, ERRANDS, billsTotal, gate, nextWeight, spendable } from './personal.ts'

test('Wallet sets the bills aside before saying what can be spent', () => {
  assert.equal(billsTotal, BILLS.reduce((sum, [, amount]) => sum + amount, 0))
  assert.equal(spendable(0).left, BALANCE - billsTotal)
  assert.equal(spendable(0).perDay, 94)
  assert.deepEqual(spendable(900), { left: -47, perDay: 0 })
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
