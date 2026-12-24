import assert from 'node:assert/strict'
import { test } from 'node:test'
import { START, apply, check, propose, totalOf } from './proposal.ts'

const passes = (text: string) => {
  const p = propose(text)
  assert.ok(p, `not read: ${text}`)
  return check(p, START).every((c) => c.ok)
}

test('splits a sentence into expenses, with their categories', () => {
  const p = propose('lunch 14 and uber 9.50 on my card')
  assert.deepEqual(p, {
    kind: 'expense',
    from: 'card',
    lines: [
      { what: 'Lunch', amount: 1400, category: 'Food' },
      { what: 'Uber', amount: 950, category: 'Transport' },
    ],
  })
  assert.equal(apply(p!, START).card.balance, START.card.balance + 2350)
})

test('reads the amount first, commas and thousands', () => {
  assert.equal(totalOf(propose('$1,200 for rent from checking')!), 120_000)
  assert.equal(totalOf(propose('coffee 4, bus 2')!), 600)
})

test('a transfer moves the same money out and in', () => {
  const after = apply(propose('Move 200 from checking to savings')!, START)
  assert.equal(after.checking.balance, 104_000)
  assert.equal(after.savings.balance, 400_000)
})

test('paying the card lowers what is owed', () => {
  assert.equal(apply(propose('move 100 to card')!, START).card.balance, 21_000)
})

test('the code refuses what the proposal gets wrong, and nothing moves', () => {
  for (const text of ['move 5,000 from checking to savings', 'send 50 to mom', 'lunch -5', 'move 10 from savings to savings', 'flight 4000 on my card', 'move 500 to card']) {
    assert.equal(passes(text), false, text)
    assert.equal(apply(propose(text)!, START), START, text)
  }
  assert.equal(passes('move 1240 from checking to savings'), true)
})

test('says it cannot read what it cannot read', () => {
  for (const text of ['', 'hello', 'buy a house', '42']) assert.equal(propose(text), null, text)
})
