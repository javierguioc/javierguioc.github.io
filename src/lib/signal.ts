export const NET_EVENT = 'net'
export type Signal = { ok: boolean; from: DOMRect }

/** Tells the net of lights what the code decided: the light runs from that box, or breaks next to it. */
export const signalNet = (ok: boolean, from: DOMRect) =>
  window.dispatchEvent(new CustomEvent<Signal>(NET_EVENT, { detail: { ok, from } }))
