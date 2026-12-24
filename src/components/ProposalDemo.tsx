import { useRef, useState, type FormEvent } from 'react'
import { START, apply, check, money, propose, type Accounts, type Proposal } from '../lib/proposal'
import { signalNet } from '../lib/signal'

const EXAMPLES = ['lunch 14 and uber 9 on my card', 'move 200 from checking to savings', 'move 5,000 from checking to savings']

const title = (id: string) => id[0].toUpperCase() + id.slice(1)

function Proposed({ proposal }: { proposal: Proposal }) {
  const rows =
    proposal.kind === 'transfer'
      ? [[`${title(proposal.from)} to ${title(proposal.to)}`, 'Transfer', proposal.amount] as const]
      : proposal.lines.map((line) => [line.what, line.category, line.amount] as const)
  return (
    <ul>
      {rows.map(([what, kind, amount], i) => (
        <li key={i} className="flex items-baseline gap-2">
          <span className="font-semibold">{what}</span>
          <span className="text-sm text-ink-soft">{kind}</span>
          <span className="ml-auto font-semibold">{money(amount)}</span>
        </li>
      ))}
    </ul>
  )
}

/** Closer's rule, to try by hand: something proposes, code checks, the person confirms. */
export default function ProposalDemo() {
  const [text, setText] = useState(EXAMPLES[0])
  const [proposal, setProposal] = useState<Proposal | null>(() => propose(EXAMPLES[0]))
  const [accounts, setAccounts] = useState<Accounts>(START)
  const [done, setDone] = useState(false)
  // Restarts the checks' animation on every new proposal.
  const [run, setRun] = useState(0)

  const card = useRef<HTMLDivElement>(null)
  const [flash, setFlash] = useState('')

  function show(ok: boolean) {
    setFlash(ok ? 'flash-ok' : 'flash-no')
    if (card.current) signalNet(ok, card.current.getBoundingClientRect())
  }

  const checks = proposal ? check(proposal, accounts) : []
  const refused = checks.some((c) => !c.ok)

  function ask(sentence: string) {
    setText(sentence)
    const next = propose(sentence)
    setProposal(next)
    setFlash('')
    if (next && check(next, accounts).some((c) => !c.ok)) show(false)
    setDone(false)
    setRun((n) => n + 1)
  }

  function submit(e: FormEvent) {
    e.preventDefault()
    ask(text)
  }

  function confirm() {
    if (!proposal || refused || done) return
    setAccounts(apply(proposal, accounts))
    setDone(true)
    show(true)
  }

  return (
    <div ref={card} onAnimationEnd={(e) => e.target === e.currentTarget && setFlash('')} className={`rounded-2xl border border-line bg-night-light/95 p-5 sm:p-6 ${flash}`}>
      <h2 className="text-lg font-bold">The AI proposes, the code decides</h2>
      <p className="text-sm text-ink-soft">The rule behind Closer. Try to get past it.</p>

      <form onSubmit={submit} className="mt-4 flex gap-2">
        <label htmlFor="ask" className="sr-only">Say what happened with your money</label>
        <input
          id="ask"
          value={text}
          onChange={(e) => setText(e.target.value)}
          autoComplete="off"
          maxLength={90}
          className="min-h-11 w-full min-w-0 rounded-lg border border-line bg-night px-3 text-base"
        />
        <button type="submit" className="min-h-11 shrink-0 rounded-lg border border-mint px-4 text-sm font-semibold text-mint transition-colors hover:bg-mint hover:text-night">
          Propose
        </button>
      </form>
      <div className="mt-2 flex flex-wrap gap-x-4 text-sm">
        {([['Two expenses', 0], ['A transfer', 1], ['Too much money', 2]] as const).map(([label, i]) => (
          <button key={label} type="button" onClick={() => ask(EXAMPLES[i])} className="min-h-9 text-mint underline underline-offset-4 hover:text-white">
            {label}
          </button>
        ))}
      </div>

      <div className="mt-3 min-h-[13.5rem] border-t border-line pt-4" aria-live="polite">
        {!proposal ? (
          <p className="text-ink-soft">I can’t read that one. Try “coffee 4 and bus 2” or “send 50 to mom”.</p>
        ) : done ? (
          <>
            <p className="text-lg font-bold text-mint">Done.</p>
            <p className="mt-1 text-ink-soft">You confirmed it, so the balances below changed. Propose something else.</p>
          </>
        ) : (
          <>
            <Proposed proposal={proposal} />
            <ul key={run} className="mt-3 space-y-1 text-sm">
              {checks.map((c, i) => (
                <li key={c.text} className={`check flex gap-2 ${c.ok ? 'text-ink-soft' : 'font-semibold text-stop'}`} style={{ '--i': i + 1 } as React.CSSProperties}>
                  <span aria-hidden className={c.ok ? 'text-mint' : ''}>{c.ok ? '✓' : '✗'}</span>
                  <span className="sr-only">{c.ok ? 'Passed:' : 'Refused:'}</span>
                  {c.text}
                </li>
              ))}
            </ul>
            {refused ? (
              <p className="mt-4 rounded-lg bg-stop-dark px-3 py-2.5 text-sm font-semibold text-stop">The code said no. Nothing moved.</p>
            ) : (
              <button type="button" onClick={confirm} className="mt-4 min-h-11 rounded-lg bg-mint px-5 text-sm font-semibold text-night transition-colors hover:bg-white">
                Confirm
              </button>
            )}
          </>
        )}
      </div>

      <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-line pt-4">
        {Object.values(accounts).map((a) => (
          <div key={a.name}>
            <dt className="text-sm text-ink-soft">{a.name === 'Card' ? 'Card, owed' : a.name}</dt>
            <dd className="font-semibold">{money(a.balance)}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-xs leading-relaxed text-ink-soft">
        Made-up money. Here a few rules on this page write the proposal; in Closer, Amazon Bedrock does, and the checks run on the server.
      </p>
    </div>
  )
}
