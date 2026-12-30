// The rules behind the three small demos of «Apps I built for my own life», with invented data.
// Each one is the real app's rule, reduced to what fits in a card.

// Wallet: what is left until payday, once the bills to come are set aside. Whole dollars.
export const PAYDAY_IN = 9
export const BALANCE = 1840
export const BILLS: [name: string, amount: number][] = [
  ['Rent', 900],
  ['Electricity', 62],
  ['Phone', 25],
]

export const billsTotal = BILLS.reduce((sum, [, amount]) => sum + amount, 0)

/** What can be spent before payday, and per day, after spending something extra now. */
export function spendable(extra: number) {
  const left = BALANCE - billsTotal - extra
  return { left, perDay: Math.floor(Math.max(0, left) / PAYDAY_IN) }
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
