import type { ClientModule, ClientKeyEvent } from 'claude-code'

// Notes field drawn by the mod. Claude Code's Input puts "⏎ submit · shift+⏎ new line" next to the text and,
// wrapping on the full width, truncates lines with "…". Here text wraps by word and a window of RIGHE lines
// follows the cursor.
type Props = { larghezza: number; giro: number; segnaposto: string; aggiunta?: { n: number; testo: string } }
type Stato = { testo: string; cur: number; giro: number; attivo: boolean; agg: number }

const RIGHE = 3
const SPECIALI = new Set(['up', 'down', 'left', 'right', 'return', 'tab', 'backspace', 'delete',
  'pageup', 'pagedown', 'home', 'end', 'escape', 'space', 'insert'])

// Word wrapping: [start, end) of each line; a word longer than the line is split.
function righe(t: string, w: number): Array<[number, number]> {
  const out: Array<[number, number]> = []
  let i = 0
  for (const par of t.split('\n')) {
    let s = 0
    if (par.length === 0) out.push([i, i])
    while (s < par.length) {
      let e = Math.min(s + w, par.length)
      if (e < par.length) {
        const sp = par.lastIndexOf(' ', e)
        if (sp > s) e = sp + 1
      }
      out.push([i + s, i + e])
      s = e
    }
    // Full line at the end of a paragraph: the cursor goes to a new line, not past the edge.
    if (par.length > 0 && out[out.length - 1][1] - out[out.length - 1][0] >= w) out.push([i + par.length, i + par.length])
    i += par.length + 1
  }
  return out
}

// The cursor's line: at the end of a full line it goes to the next one, where typing will continue.
function rigaDi(r: Array<[number, number]>, cur: number) {
  for (let k = r.length - 1; k >= 0; k--) if (r[k][0] <= cur) return k
  return 0
}

let st: Stato = { testo: '', cur: 0, giro: -1, attivo: false, agg: 0 }

const Campo: ClientModule<Props, Stato> = (props, s) => {
  const { Box, Text } = s.elements
  // Window just opened: the field starts empty even if the module remembers the previous round.
  const agg = props.aggiunta ?? { n: 0, testo: '' }
  if (s.state === undefined) st = { testo: '', cur: 0, giro: props.giro, attivo: false, agg: agg.n }
  // A new round (note accepted by the coach) clears the field.
  if (props.giro !== st.giro) st = { ...st, testo: '', cur: 0, giro: props.giro }
  // A paste handed over from the main prompt box is inserted at the cursor.
  if (agg.n !== st.agg) {
    st = { ...st, testo: st.testo.slice(0, st.cur) + agg.testo + st.testo.slice(st.cur), cur: st.cur + agg.testo.length, agg: agg.n, attivo: true }
    if (s.state !== undefined) s.setState(st)
  }
  // One cell of margin: a line exactly as long as the region gets truncated with "…".
  const w = Math.max(10, Math.min(props.larghezza, s.columns || props.larghezza) - 1)
  if (s.state === undefined) {
    s.onPointer(e => { if (e.type === 'down' && !st.attivo) { st = { ...st, attivo: true }; s.setState(st) } })
    s.onKey((k: ClientKeyEvent) => {
      const { testo, cur } = st
      const metti = (x: string) => { st = { ...st, attivo: true, testo: testo.slice(0, cur) + x + testo.slice(cur), cur: cur + x.length } }
      if (k.key === 'return' && !k.shift && !k.meta) { s.post({ nota: testo }); return }
      if (k.key === 'return') metti('\n')
      else if (k.key === 'backspace') { if (cur > 0) st = { ...st, testo: testo.slice(0, cur - 1) + testo.slice(cur), cur: cur - 1 } }
      else if (k.key === 'delete') st = { ...st, testo: testo.slice(0, cur) + testo.slice(cur + 1) }
      else if (k.key === 'left') st = { ...st, cur: Math.max(0, cur - 1) }
      else if (k.key === 'right') st = { ...st, cur: Math.min(testo.length, cur + 1) }
      else if (k.key === 'home' || (k.ctrl && k.key === 'a')) st = { ...st, cur: righe(testo, w)[rigaDi(righe(testo, w), cur)][0] }
      else if (k.key === 'end' || (k.ctrl && k.key === 'e')) {
        const r = righe(testo, w)[rigaDi(righe(testo, w), cur)]
        st = { ...st, cur: r[1] > r[0] && testo[r[1] - 1] === ' ' && r[1] < testo.length ? r[1] - 1 : r[1] }
      } else if (k.key === 'up' || k.key === 'down') {
        const r = righe(testo, w), q = rigaDi(r, cur), d = q + (k.key === 'up' ? -1 : 1)
        if (d >= 0 && d < r.length) st = { ...st, cur: Math.min(r[d][0] + (cur - r[q][0]), Math.max(r[d][0], r[d][1] - (d < r.length - 1 ? 1 : 0))) }
      } else if (k.ctrl && k.key === 'u') st = { ...st, testo: testo.slice(cur), cur: 0 }
      else if (k.key === 'space') metti(' ')
      else if (!k.ctrl && !k.meta && !SPECIALI.has(k.key)) metti(k.key.replace(/\r\n?/g, '\n'))
      else return
      s.setState(st)
      // Every keystroke asks the mod to scroll the field back into view in the window.
      s.post({ scrivo: true })
    })
    s.setState(st)
  }
  const { testo, cur, attivo } = st
  if (testo === '') {
    return (
      <Box height={RIGHE} width={w + 1}>
        <Text wrap="truncate-end">
          {attivo ? <Text inverse> </Text> : null}
          <Text color="#666666">{props.segnaposto}</Text>
        </Text>
      </Box>
    )
  }
  const r = righe(testo, w)
  const q = rigaDi(r, cur)
  const da = Math.max(0, Math.min(q - RIGHE + 1, r.length - RIGHE))
  const viste = r.slice(da, da + RIGHE)
  return (
    <Box flexDirection="column" height={RIGHE} width={w + 1}>
      {viste.map(([a, b], j) => {
        const riga = testo.slice(a, b).replace(/\n$/, '')
        if (da + j !== q || !attivo) return <Text key={`r${j}`} wrap="truncate-end">{riga || ' '}</Text>
        const p = cur - a
        return (
          <Text key={`r${j}`} wrap="truncate-end">
            {riga.slice(0, p)}<Text inverse>{riga[p] && riga[p] !== '\n' ? riga[p] : ' '}</Text>{riga.slice(p + 1)}
          </Text>
        )
      })}
    </Box>
  )
}

export default Campo
