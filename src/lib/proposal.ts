// The rule behind Closer, small enough to read: something proposes an action, plain code checks it,
// and nothing moves until the person confirms. Here a few rules propose; in Closer, a model does.
// Money is kept in whole cents.

export type AccountId = 'checking' | 'savings' | 'card'
export type Account = { name: string; balance: number }
export type Accounts = Record<AccountId, Account>

export const CARD_LIMIT = 200_000

/** The card's balance is what is owed. */
export const START: Accounts = {
  checking: { name: 'Checking', balance: 124_000 },
  savings: { name: 'Savings', balance: 380_000 },
  card: { name: 'Card', balance: 31_000 },
}

export type Line = { what: string; amount: number; category: string }
export type Proposal =
  | { kind: 'expense'; lines: Line[]; from: AccountId }
  | { kind: 'transfer'; amount: number; from: string; to: string }

export type Check = { ok: boolean; text: string }

const CATEGORIES: Record<string, string[]> = {
  Food: ['lunch', 'dinner', 'breakfast', 'coffee', 'groceries', 'pizza', 'restaurant'],
  Transport: ['uber', 'taxi', 'bus', 'gas', 'train', 'flight'],
  Home: ['rent', 'electricity', 'water', 'internet'],
  Fun: ['movie', 'movies', 'netflix', 'spotify', 'concert'],
}

const NUMBER = String.raw`-?\$?\d[\d,]*(?:\.\d{1,2})?`

const cents = (text: string) => Math.round(Number(text.replace(/[$,]/g, '')) * 100)

const categoryOf = (what: string) =>
  Object.entries(CATEGORIES).find(([, words]) => what.toLowerCase().split(' ').some((w) => words.includes(w)))?.[0] ?? 'Other'

const isAccount = (id: string): id is AccountId => id === 'checking' || id === 'savings' || id === 'card'

export const money = (amount: number) =>
  `${amount < 0 ? '-' : ''}$${(Math.abs(amount) / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

/** What the text seems to ask for, right or wrong; null when it cannot be read. */
export function propose(text: string): Proposal | null {
  const clean = text.trim().replace(/[.!?]+$/, '').replace(/\s+/g, ' ')

  const move = clean.match(new RegExp(String.raw`^(?:move|transfer|send) (${NUMBER})(?: from (?:my )?(\w+))? to (?:my )?(\w+)$`, 'i'))
  if (move) return { kind: 'transfer', amount: cents(move[1]), from: (move[2] ?? 'checking').toLowerCase(), to: move[3].toLowerCase() }

  const paidWith = clean.match(/ (?:on|with|from) (?:my )?(checking|savings|card)$/i)
  const from = (paidWith?.[1].toLowerCase() ?? 'card') as AccountId
  const parts = (paidWith ? clean.slice(0, paidWith.index) : clean).split(/, (?=\D)| and | \+ /i)
  const lines: Line[] = []
  for (const part of parts) {
    const after = part.match(new RegExp(String.raw`^([a-z][a-z ]*?) (${NUMBER})$`, 'i'))
    const before = part.match(new RegExp(String.raw`^(${NUMBER}) (?:for |on |in )?([a-z][a-z ]*)$`, 'i'))
    const found = after ? [after[1], after[2]] : before ? [before[2], before[1]] : null
    if (!found) return null
    const what = found[0][0].toUpperCase() + found[0].slice(1).toLowerCase()
    lines.push({ what, amount: cents(found[1]), category: categoryOf(what) })
  }
  return lines.length ? { kind: 'expense', lines, from } : null
}

export const totalOf = (p: Proposal) => (p.kind === 'transfer' ? p.amount : p.lines.reduce((sum, line) => sum + line.amount, 0))

/** Every rule the code applies, passed or not. The proposal is never trusted. */
export function check(p: Proposal, accounts: Accounts): Check[] {
  const total = totalOf(p)
  const amounts = p.kind === 'transfer' ? [p.amount] : p.lines.map((line) => line.amount)
  const checks: Check[] = [
    amounts.every((a) => a > 0) ? { ok: true, text: 'Every amount is above zero' } : { ok: false, text: 'An amount is not above zero' },
  ]

  const names = p.kind === 'transfer' ? [p.from, p.to] : [p.from]
  const unknown = names.find((id) => !isAccount(id))
  if (unknown) return [...checks, { ok: false, text: `“${unknown}” is not one of your accounts` }]
  checks.push({ ok: true, text: names.length > 1 ? 'Both accounts are yours' : 'The account is yours' })
  if (p.kind === 'transfer' && p.from === p.to) return [...checks, { ok: false, text: 'It is the same account twice' }]
  if (p.kind === 'transfer' && p.to === 'card' && total > accounts.card.balance)
    return [...checks, { ok: false, text: `The card only owes ${money(accounts.card.balance)}` }]

  const from = p.from as AccountId
  const room = from === 'card' ? CARD_LIMIT - accounts.card.balance : accounts[from].balance
  const holds = from === 'card' ? `The card has ${money(room)} left` : `${accounts[from].name} holds ${money(room)}`
  return [...checks, { ok: total <= room, text: total <= room ? holds : `${holds}, not ${money(total)}` }]
}

/** The accounts after the action. Refuses what the checks refuse, whoever calls it. */
export function apply(p: Proposal, accounts: Accounts): Accounts {
  if (check(p, accounts).some((c) => !c.ok)) return accounts
  const next = structuredClone(accounts)
  const add = (id: AccountId, amount: number) => {
    next[id].balance += id === 'card' ? -amount : amount
  }
  add(p.from as AccountId, -totalOf(p))
  if (p.kind === 'transfer') add(p.to as AccountId, p.amount)
  return next
}
