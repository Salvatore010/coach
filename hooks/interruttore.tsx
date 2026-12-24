import type { ClientModule, ClientPointerEvent } from 'claude-code'

// Word to click in the terminal window: turns the reading of chat, rules, memory and projects on or off.
const Interruttore: ClientModule<{ testo: string; accendi: boolean }, { sopra: boolean }> = (props, s) => {
  const { Text } = s.elements
  if (s.state === undefined) {
    s.onPointer((e: ClientPointerEvent) => {
      if (e.type === 'enter' || e.type === 'leave') { s.setState({ sopra: e.type === 'enter' }); return }
      if (e.type === 'up' && e.button === 'left') s.post({ lettura: props.accendi })
    })
    s.setState({ sopra: false })
  }
  return <Text bold underline={s.state?.sopra ?? false} color="#D77757">{props.testo}</Text>
}

export default Interruttore
