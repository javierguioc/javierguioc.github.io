// The rules behind the three small demos of «Apps I built for my own life», with invented data.
// Each one is the real app's rule, reduced to what fits in a card.

// Wallet: who owes whom. Each entry moves the account with one person; a gift moves nothing.
export type Entry = { what: string; kind: 'i-paid-for-both' | 'they-paid-for-both' | 'they-paid-me' | 'gift'; amount: number }
export const ENTRIES: Entry[] = [
  { what: 'I paid dinner for both', kind: 'i-paid-for-both', amount: 84 },
  { what: 'She paid the taxi for both', kind: 'they-paid-for-both', amount: 20 },
  { what: 'She paid me back', kind: 'they-paid-me', amount: 40 },
  { what: 'She gave me a gift', kind: 'gift', amount: 25 },
]

/** What the other person owes me after those entries; below zero, I owe them. */
export function owed(entries: Entry[]) {
  const effect = ({ kind, amount }: Entry) =>
    kind === 'i-paid-for-both' ? amount / 2 : kind === 'they-paid-for-both' ? -amount / 2 : kind === 'they-paid-me' ? -amount : 0
  return entries.reduce((sum, entry) => sum + effect(entry), 0)
}

// Jarvis: every tool has a permission level, and the level decides what happens, not the model.
export type Level = 0 | 1 | 2 | 3 | 4
export const LEVELS: Record<Level, string> = {
  0: 'only reads',
  1: 'writes in my own notes',
  2: 'acts outside, and can be undone',
  3: 'acts outside, and cannot be undone',
  4: 'moves money',
}

export const gate = (level: Level): 'do' | 'ask' | 'pin' => (level <= 1 ? 'do' : level <= 3 ? 'ask' : 'pin')

export type Errand = { ask: string; specialist: string; level: Level; reply: string; done?: string }
export const ERRANDS: Errand[] = [
  { ask: 'How much did I spend on food?', specialist: 'Finances', level: 0, reply: '$214 this month, $31 less than at this point of the last one.' },
  { ask: 'Remind me on Friday to call Ana', specialist: 'Calendar', level: 1, reply: 'Done. I will tell you on Friday at 9:00.' },
  { ask: 'Email Ana that I accept', specialist: 'Mail', level: 3, reply: '“Hi Ana, I accept. Thank you!” Shall I send it?', done: 'Sent to Ana.' },
  { ask: 'Pay the electricity bill', specialist: 'Payments', level: 4, reply: 'The bill is $62. To pay it I need your PIN, and a yes in the chat is not enough.' },
]

// Fitness: the weight goes up only when every planned set reached the top of its range.
export const PLAN = { exercise: 'Bench press', weight: 60, low: 8, high: 12 }

/** The weight for next time: 2.5 to 5% more, in the 2.5 kg steps a barbell allows. */
export function nextWeight(reps: number[], { weight, high } = PLAN) {
  if (!reps.every((r) => r >= high)) return weight
  return Math.ceil((weight * 1.025) / 2.5) * 2.5
}
