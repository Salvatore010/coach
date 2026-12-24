export type Fase = 'vuoto' | 'attesa' | 'pronto' | 'lavoro' | 'aperto' | 'errore'

export type Riga = { chi: 'tu' | 'coach'; testo: string }

export type Coach = {
  fase: Fase
  // The draft removed from the prompt box on opening: it comes back if closed without accepting.
  bozza: string
  righe: Riga[]
  // The last prompt the coach proposed: the one sent by "Use", or by Enter on an empty field.
  proposta: string
  // The coach is answering a note.
  occupato: boolean
  errore: string
  // The message the coach started with: notes start again from here, with the previous prompt.
  richiesta: string
  // The single vote of the round (▲ good, ▼ poor), empty if not given.
  voto: '' | 'buona' | 'scarsa'
  // When the round started (ms), for the seconds in the log.
  inizio: number
  // A paste that reached the main prompt box with the window open: n increases, campo.tsx inserts it.
  aggiunta: { n: number; testo: string }
  // Round opened from the desktop app: there notes are typed in Claude's prompt box.
  app: boolean
  // Message held on send (word "coach"): "Use" sends it rewritten, with the attachments.
  tenuto: boolean
  // "improve" pressed in the app: the next Enter goes through the coach, with the attachments.
  armato: boolean
  // The file picker is open: the button says so right away.
  allegando: boolean
  // In the app it increases if the scrolling area is typed into, which thus reverts to what it was.
  zona: number
  // New chat with Claude's prompt box not readable: the request is typed in the band.
  chiedi: boolean
  // This round reads chat, rules, memory and project guides.
  legge: boolean
  // The files the coach asked for and received: they go back in front of the request at every note.
  letti: string
}

declare module 'claude-code' {
  interface PluginState {
    'coach': { coach: Coach; fianco: boolean; bolle: Record<string, string> }
  }
}
