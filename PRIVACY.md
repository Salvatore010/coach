# Privacy

Coach has no server and no analytics. It makes no network requests of its own: it calls the model through Claude Code, with your account.

## Read and sent to the model for each proposal

- your draft, your notes and the files you attached (up to five)
- the name of the session's model, its folder and the names of your installed skills

## Chat, rules, memory and projects: off unless you turn them on

By default Coach opens none of these. If you press **Turn on** in the card, or set the `context` option, each proposal also sends:

- the last 40 messages of the current chat, up to 40,000 characters
- your personal rules: `~/.claude/CLAUDE.md` and `~/.claude/rules/*.md`
- the index of Claude Code's memory (`MEMORY.md`)
- memory notes and project guide files (`CLAUDE.md`, `README.md` and similar), only when the draft mentions something the chat does not explain, and never more than three files in total

Notes listed in a file named `_indice-riservato.md` in the memory folder are never read.

To stop, press **Turn off** in the card. If you turned it on with the `context` option, run `/plugin`, open **Installed**, choose coach, then **Configure options**.

## Clipboard

In the terminal it also reads the clipboard right after you paste a long text, because Claude Code shows only a placeholder there.

## Written on your computer

By default nothing you write. Your choice to turn reading on or off is saved in Claude Code's own storage for plugins. With the `history` option on: drafts, notes, proposals and votes in `~/.claude/coach-dati/giri.jsonl`, plus two small diagnostic files in `~/.claude`. They never leave your computer. Delete them whenever you like.

## Programs it runs

- `tar`, to read Word and Excel files
- `osascript` on macOS or `powershell.exe` on Windows, to open the file picker
- the system's clipboard command, for long pastes in the terminal
- `sleep` or `ping 127.0.0.1`, to wait while the card is open
