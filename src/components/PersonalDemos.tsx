import { useState } from 'react'
import { ENTRIES, ERRANDS, LEVELS, PLAN, gate, nextWeight, owed } from '../lib/personal'

const box = 'flex min-h-[23rem] flex-col rounded-2xl border border-line bg-night-light p-5'
const small = 'min-h-11 rounded-lg border border-line px-4 text-sm font-semibold transition-colors hover:border-mint hover:text-mint'

export function WalletDemo() {
  const [on, setOn] = useState([true, false, false, false])
  const balance = owed(ENTRIES.filter((_, i) => on[i]))
  return (
    <div className={box}>
      <p className="text-sm text-ink-soft">My account with Marta</p>
      <p aria-live="polite" className="text-3xl font-extrabold tracking-tight">
        {balance === 0 ? 'All settled' : balance > 0 ? `She owes me $${balance}` : `I owe her $${-balance}`}
      </p>
      <div role="group" aria-label="What happened" className="mt-4 grid gap-1.5">
        {ENTRIES.map((entry, i) => (
          <label key={entry.what} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-line px-3 text-sm transition-colors has-[:checked]:border-mint">
            <input type="checkbox" checked={on[i]} onChange={() => setOn(on.map((was, j) => (j === i ? !was : was)))} className="h-4 w-4 accent-mint" />
            <span className="mr-auto">{entry.what}</span>
            <span className="font-semibold">${entry.amount}</span>
          </label>
        ))}
      </div>
      <p className="mt-auto border-t border-line pt-3 text-sm text-ink-soft">What we share is split in half. A gift owes nothing.</p>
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
