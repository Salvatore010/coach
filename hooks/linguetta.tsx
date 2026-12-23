import type { ClientModule, ClientPointerEvent } from 'claude-code'

// Desktop app tab, resting on the prompt box: "improve", the wait with "cancel", "retry".
// A click anywhere runs the action written on the right.
type Props = { fase: string; windows: boolean; en: boolean }
type Stato = { sopra: boolean; giro: number; sec: number }

const GIRI = ['·', '✢', '✳', '✶', '✻', '✽', '✻', '✶', '✳', '✢']
const GIRI_WIN = GIRI.map(g => g === '✳' ? '*' : g)  // on Windows ✳ renders as an emoji
let fase = ''
let st: Stato = { sopra: false, giro: 0, sec: 0 }

const Linguetta: ClientModule<Props, Stato> = (props, s) => {
  const { Box, Text } = s.elements
  if (props.fase !== fase) st = { ...st, giro: 0, sec: 0 }
  fase = props.fase
  if (s.state === undefined) {
    s.onPointer((e: ClientPointerEvent) => {
      if (e.type === 'enter' || e.type === 'leave') { st = { ...st, sopra: e.type === 'enter' }; s.setState(st); return }
      if (e.type === 'up' && e.button === 'left') s.post({ app: fase === 'lavoro' || fase === 'armato' ? 'annulla' : 'migliora' })
    })
    s.every(120, () => {
      if (fase !== 'lavoro') return
      st = { ...st, giro: s.isMotionReduced ? st.giro : (st.giro + 1) % GIRI.length, sec: st.sec + 0.12 }
      s.setState(st)
    })
    s.setState(st)
  }
  const lavoro = props.fase === 'lavoro', guasto = props.fase === 'errore'
  return (
    <Box>
      <Text wrap="truncate-end">
        {lavoro ? <Text color="claude">{`${(props.windows ? GIRI_WIN : GIRI)[st.giro]} `}</Text> : null}
        <Text bold color="text">coach</Text>
        {lavoro ? <Text color="inactive">{` ${props.en ? 'rewriting' : 'riscrivo'}… ${Math.floor(st.sec)}s`}</Text> : guasto ? <Text color="inactive">{props.en ? ' no answer' : ' non ha risposto'}</Text> : props.fase === 'armato' ? <Text color="text">{props.en ? ' press Enter' : ' premi Invio'}</Text> : null}
        <Text bold underline={st.sopra} color="claude">{lavoro || props.fase === 'armato' ? (props.en ? ' cancel' : ' annulla') : guasto ? (props.en ? ' retry' : ' riprova') : props.en ? ' improve' : ' migliora'}</Text>
      </Text>
    </Box>
  )
}

export default Linguetta
