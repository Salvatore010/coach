import type { ClientModule } from 'claude-code'

// Window indicator while the coach is answering: same glyphs as the bottom button.
const GIRI = ['·', '✢', '✳', '✶', '✻', '✽', '✻', '✶', '✳', '✢']
const GIRI_WIN = GIRI.map(g => g === '✳' ? '*' : g)  // on Windows ✳ renders as an emoji
type Stato = { giro: number; sec: number }

const Girando: ClientModule<{ testo: string; windows: boolean }, Stato> = (props, s) => {
  const { Text } = s.elements
  if (s.state === undefined) {
    s.setState({ giro: 0, sec: 0 })
    s.every(120, () => {
      const v = s.state ?? { giro: 0, sec: 0 }
      s.setState({ giro: s.isMotionReduced ? v.giro : (v.giro + 1) % GIRI.length, sec: v.sec + 0.12 })
    })
  }
  const v = s.state ?? { giro: 0, sec: 0 }
  return <Text color="#D77757">{`${(props.windows ? GIRI_WIN : GIRI)[v.giro]} ${props.testo} ${Math.floor(v.sec)}s`}</Text>
}

export default Girando
