# Privacy

Coach has no server and no analytics. It makes no network requests of its own: it calls the model through Claude Code, with your account.

## Read and sent to the model for each proposal

- your draft, your notes and the files you attached (up to five)
- the last 40 messages of the current chat, up to 40,000 characters
- your personal rules: `~/.claude/CLAUDE.md` and `~/.claude/rules/*.md`
- up to three project guide files (`CLAUDE.md`, `README.md` and similar), only when the draft mentions a project the chat does not explain
- the name of the session's model, its folder and the names of your installed skills

## Claude's memory: off unless you turn it on

With the `memory` option off, which is the default, Coach does not open Claude Code's memory folder. With it on, each proposal also sends:

- the index of Claude Code's memory (`MEMORY.md`)
- memory notes, only when the draft mentions something the chat does not explain, and never more than three files in total, guide files included

Notes listed in a file named `_indice-riservato.md` in that folder are never read. To change the option, run `/plugin`, open **Installed**, choose coach, then **Configure options**.

## Clipboard

In the terminal it also reads the clipboard right after you paste a long text, because Claude Code shows only a placeholder there.

## Written on your computer

Nothing by default. With the `history` option on: drafts, notes, proposals and votes in `~/.claude/coach-dati/giri.jsonl`, plus two small diagnostic files in `~/.claude`. They never leave your computer. Delete them whenever you like.

## Programs it runs

- `tar`, to read Word and Excel files
- `osascript` on macOS or `powershell.exe` on Windows, to open the file picker
- the system's clipboard command, for long pastes in the terminal
- `sleep` or `ping 127.0.0.1`, to wait while the card is open
