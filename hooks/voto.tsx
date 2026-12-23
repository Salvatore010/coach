import type { ClientModule, ClientPointerEvent } from 'claude-code'

// A vote symbol on the line above the coach's field. The chosen one is in inverse colors, not just colored,
// so it stands out even without colors. A click sends the vote to the mod.
type Props = { simbolo: string; valore: 'buona' | 'scarsa'; scelto: boolean }

const Voto: ClientModule<Props, { sopra: boolean }> = (props, s) => {
  const { Text } = s.elements
  if (s.state === undefined) {
    s.onPointer((e: ClientPointerEvent) => {
      if (e.type === 'enter' || e.type === 'leave') { s.setState({ sopra: e.type === 'enter' }); return }
      if (e.type === 'up' && e.button === 'left') s.post({ voto: props.valore })
    })
    s.setState({ sopra: false })
  }
  const sopra = s.state?.sopra ?? false
  if (props.scelto) return <Text bold inverse color="#D77757">{` ${props.simbolo} `}</Text>
  return <Text color={sopra ? '#D77757' : '#FFFFFF'}>{` ${props.simbolo} `}</Text>
}

export default Voto
