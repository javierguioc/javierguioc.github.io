import { useState } from 'react'
import { BALANCE, BILLS, ERRANDS, LEVELS, PAYDAY_IN, PLAN, gate, nextWeight, spendable } from '../lib/personal'

const box = 'flex min-h-[23rem] flex-col rounded-2xl border border-line bg-night-light p-5'
const small = 'min-h-11 rounded-lg border border-line px-4 text-sm font-semibold transition-colors hover:border-mint hover:text-mint'
const dollars = (n: number) => `$${Math.abs(n).toLocaleString('en-US')}`

export function WalletDemo() {
  const [extra, setExtra] = useState(120)
  const { left, perDay } = spendable(extra)
  return (
    <div className={box}>
      <p className="text-sm text-ink-soft">Free until payday, in {PAYDAY_IN} days</p>
      <p className={`text-4xl font-extrabold tracking-tight ${left < 0 ? 'text-stop' : 'text-mint'}`}>
        {left < 0 && '−'}
        {dollars(left)}
      </p>
      <p aria-live="polite" className={`mt-1 min-h-12 text-sm ${left < 0 ? 'font-semibold text-stop' : 'text-ink-soft'}`}>
        {left < 0 ? `You would be ${dollars(left)} short for the bills.` : `That is ${dollars(perDay)} a day.`}
      </p>
      <label className="mt-3 block text-sm font-semibold">
        If I spend {dollars(extra)} today
        <input
          type="range"
          min={0}
          max={1000}
          step={10}
          value={extra}
          onChange={(e) => setExtra(Number(e.target.value))}
          className="mt-1 h-11 w-full accent-mint"
        />
      </label>
      <dl className="mt-auto space-y-1 border-t border-line pt-3 text-sm">
        <div className="flex justify-between">
          <dt>In my accounts</dt>
          <dd className="font-semibold">{dollars(BALANCE)}</dd>
        </div>
        {BILLS.map(([name, amount]) => (
          <div key={name} className="flex justify-between text-ink-soft">
            <dt>{name}, still to pay</dt>
            <dd>−{dollars(amount)}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export function JarvisDemo() {
  const [picked, setPicked] = useState(2)
  const [answer, setAnswer] = useState<'yes' | 'no' | null>(null)
  const errand = ERRANDS[picked]
  const asks = gate(errand.level) === 'ask'
  return (
    <div className={box}>
      <div role="group" aria-label="Ask Jarvis something" className="grid gap-1.5">
        {ERRANDS.map((e, i) => (
          <button
            key={e.ask}
            type="button"
            aria-pressed={i === picked}
            onClick={() => {
              setPicked(i)
              setAnswer(null)
            }}
            className={`min-h-10 rounded-lg border px-3 text-left text-sm transition-colors ${i === picked ? 'border-mint font-semibold' : 'border-line text-ink-soft hover:text-white'}`}
          >
            {e.ask}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="mt-4">
        <p>{answer === 'yes' ? errand.done : answer === 'no' ? 'Nothing was sent.' : errand.reply}</p>
        {asks && !answer && (
          <div className="mt-3 flex gap-2">
            <button type="button" onClick={() => setAnswer('yes')} className="min-h-11 rounded-lg bg-mint px-5 text-sm font-semibold text-night transition-colors hover:bg-white">
              Yes
            </button>
            <button type="button" onClick={() => setAnswer('no')} className={small}>
              No
            </button>
          </div>
        )}
      </div>
      <p className="mt-auto border-t border-line pt-3 text-sm text-ink-soft">
        {errand.specialist} specialist. Level {errand.level}: {LEVELS[errand.level]}.
      </p>
    </div>
  )
}

export function FitnessDemo() {
  const [reps, setReps] = useState([12, 12, 10])
  const next = nextWeight(reps)
  const change = (set: number, by: number) => setReps(reps.map((r, i) => (i === set ? Math.min(15, Math.max(1, r + by)) : r)))
  return (
    <div className={box}>
      <p className="font-bold">
        {PLAN.exercise}, {PLAN.weight} kg
      </p>
      <p className="text-sm text-ink-soft">
        Plan: 3 sets of {PLAN.low} to {PLAN.high}
      </p>
      <ul className="mt-3">
        {reps.map((r, i) => (
          <li key={i} className="flex items-center gap-2 border-t border-line py-1.5">
            <span className="mr-auto text-sm">Set {i + 1}</span>
            <button type="button" aria-label={`One less in set ${i + 1}`} onClick={() => change(i, -1)} className="h-11 w-11 rounded-lg border border-line text-lg transition-colors hover:border-mint hover:text-mint">
              −
            </button>
            <span aria-live="polite" className={`w-20 text-center font-semibold ${r >= PLAN.high ? 'text-mint' : ''}`}>
              {r} {r === 1 ? 'rep' : 'reps'}
            </span>
            <button type="button" aria-label={`One more in set ${i + 1}`} onClick={() => change(i, 1)} className="h-11 w-11 rounded-lg border border-line text-lg transition-colors hover:border-mint hover:text-mint">
              +
            </button>
          </li>
        ))}
      </ul>
      <div aria-live="polite" className="mt-auto border-t border-line pt-3">
        <p className={`text-2xl font-extrabold tracking-tight ${next > PLAN.weight ? 'text-mint' : ''}`}>Next time: {next} kg</p>
        <p className="text-sm text-ink-soft">
          {next > PLAN.weight ? 'Every set reached the top of the plan, so the weight goes up.' : `The weight stays until every set reaches ${PLAN.high}.`}
        </p>
      </div>
    </div>
  )
}
