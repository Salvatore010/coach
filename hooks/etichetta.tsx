import type { ClientModule, ClientPointerEvent, ClientSurface } from 'claude-code'

// Coach button to the right of the hint line: the logo is animated according to the state.
// A click starts the coach, or closes the window when it is open. It sits on the row just below the prompt
// box border, the status bar: counted from the bottom it ended up under the subagent list, which took clicks.
type Props = { fase: string; errore: string; battuta: number; windows: boolean; en: boolean }
type Stato = { sopra: boolean; giro: number; sec: number; ferma: number }

const GIRI = ['·', '✢', '✳', '✶', '✻', '✽', '✻', '✶', '✳', '✢']
// On Windows ✳ renders as an emoji: use * instead, as Claude Code's spinner does.
const GIRI_WIN = GIRI.map(g => g === '✳' ? '*' : g)
let st: Stato = { sopra: false, giro: 0, sec: 0, ferma: 0 }
let cur: Props = { fase: 'vuoto', errore: '', battuta: 0, windows: false, en: false }

// The bottom border of the prompt box is the last wide "conversation" shape below the region.
function rigaTasto(s: ClientSurface<Stato>, larga: number) {
  const ultima = s.rows - 1
  const bordo = Math.max(-1, ...s.beneath.filter(b => b.kind === 'conversation' && b.columns >= 12).map(b => b.y + b.rows))
  if (bordo < 0) return Math.max(0, ultima - 1)
  const libera = (y: number) => !s.beneath.some(b => b.kind === 'interface' && b.y <= y && y < b.y + b.rows && b.x + b.columns > s.columns - larga && b.x > 0)
  for (let y = bordo; y <= ultima; y++) if (libera(y)) return y
  return Math.min(bordo, ultima)
}

const Etichetta: ClientModule<Props, Stato> = (props, s) => {
  if (cur.fase !== 'lavoro' && props.fase === 'lavoro') st = { ...st, sec: 0, giro: 0 }
  // Every new keystroke resets the 1.5 s wait before the button lights up.
  if (props.battuta !== cur.battuta) st = { ...st, ferma: 0 }
  cur = props
  const { Box, Text } = s.elements
  if (s.state === undefined) {
    s.onPointer((e: ClientPointerEvent) => {
      if (e.type === 'enter' || e.type === 'leave') { st = { ...st, sopra: e.type === 'enter' }; s.setState(st); return }
      if (e.type === 'up' && e.button === 'left') s.post({ apri: true, pronto: st.ferma >= 1.5 })
    })
    // The spinner only turns while the coach is working.
    s.every(120, () => {
      if (cur.fase === 'attesa' && st.ferma < 1.5) { st = { ...st, ferma: st.ferma + 0.12 }; if (st.ferma >= 1.5) s.setState(st); return }
      if (cur.fase !== 'lavoro' || s.isMotionReduced) return
      st = { ...st, giro: (st.giro + 1) % GIRI.length, sec: st.sec + 0.12 }
      s.setState(st)
    })
    s.setState(st)
  }
  const f = props.fase === 'attesa' && st.ferma >= 1.5 ? 'pronto' : props.fase
  const cliccabile = f === 'pronto' || f === 'aperto' || f === 'errore'
  const logo = f === 'lavoro' ? (props.windows ? GIRI_WIN : GIRI)[st.giro] : f === 'vuoto' || f === 'attesa' ? '·' : '✻'
  const coloreLogo = f === 'vuoto' ? '#505050' : f === 'attesa' || f === 'errore' ? '#999999' : '#D77757'
  const testo = f === 'attesa' ? ' …'
    : f === 'pronto' ? (props.en ? ' improve' : ' migliora')
    : f === 'lavoro' ? ` ${props.en ? 'improve' : 'migliora'}… ${Math.floor(st.sec)}s`
    : f === 'aperto' ? (props.en ? ' close' : ' chiudi')
    : f === 'errore' ? (props.en ? ' no answer, retry' : ' non ha risposto, riprova') : ''
  const y = rigaTasto(s, `${logo} coach${testo}`.length)
  return (
    <Box flexDirection="column" alignItems="flex-end" width={s.columns} height={s.rows} paddingTop={y}>
      <Text>
        <Text color={coloreLogo}>{`${logo} `}</Text>
        <Text bold={cliccabile} color={f === 'vuoto' ? '#505050' : cliccabile && st.sopra ? '#D77757' : '#FFFFFF'}>coach</Text>
        <Text color={f === 'errore' ? '#D77757' : '#999999'}>{testo}</Text>
      </Text>
    </Box>
  )
}

export default Etichetta
