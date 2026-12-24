# Coach

[Italiano](README.it.md)

A Claude Code mod that rewrites your prompt before Claude sees it. You read the proposal, ask for changes, and send it only when you like it.

It works in the terminal and in the Code tab of the Claude desktop app, in English and Italian.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/coach-demo-fermo.png">
  <img src="docs/coach-demo.gif" alt="Coach in the terminal: a rough request becomes a clear prompt, Coach asks one question, and the prompt is sent only when you press Enter">
</picture>

In the desktop app:

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/coach-app-demo-fermo.png">
  <img src="docs/coach-app-demo.gif" alt="Coach in the Claude desktop app. In a new chat, a message starting with the word coach opens a card with a rewritten prompt; a file and a note produce version 2, and Use sends it. For the next message, improve and Enter open the same card.">
</picture>

## What it does

- **Rewrites for the model you are using.** The guidelines cover Opus 5.6 and 5.5, Sonnet 5.6 and 5.5, Haiku 5.5, Fable 5.2 and Mythos, and list their sources.
- **Reads your attachments.** Text, PDF, images, Word and Excel, up to five files, so the proposal talks about what is really in them.
- **Keeps the whole history.** Every change you ask for and every earlier version stay in the card.
- **Works while Claude is busy.** Prepare the next prompt without waiting for the current task to end.
- **Leaves decisions to you.** What it cannot know becomes a question, not a guess. It never sends anything on its own.

## Install

**Recommended**, from your terminal (outside a session):

```
claude plugin marketplace add Salvatore010/coach
claude plugin install coach@coach --config context=true
```

`context=true` lets Coach read the recent chat, your personal rules, Claude Code's memory and project guide files, so its proposals fit your work better. Without it, Coach starts with this reading off and a notice in the card lets you turn it on.

Open a new chat afterwards. On the same computer, Coach also appears in the Code tab of the desktop app.

From the desktop app: click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `Salvatore010/coach`, then **Add plugin**. Open a new chat. Reading starts off: turn it on from the card.

Install Coach from one place only. Two copies, for example from GitHub and from Claude's directory, have separate settings.

Updates from GitHub marketplaces are off by default: turn them on in `/plugin`, **Marketplaces**.

## Use

**Desktop app**

1. In a new chat, attach your files and start the message with `coach`, then press Enter.
2. Read the proposal. To change it, write in the card's field and press Enter.
3. Press **Use** to send it, or **Close** to get your own text back.

After the first message you can press **improve** above the prompt box, then Enter. If Claude is working, the card opens at once and **Use** puts the new prompt in the prompt box. The paperclip adds files while the card is open.

**Terminal**

Write your draft and click **coach** at the bottom right. To ask for changes, click the coach's field, write and press Enter; an empty Enter uses the prompt.

## Examples

**1. A file and a rough request (desktop app).** In a new chat, attach a spreadsheet of expenses and send:

```
coach sum this up by month and tell me where I spent too much
```

Coach reads the sheet and proposes a prompt built on what is really in it, such as its months and categories. What it cannot know, such as your monthly budget, comes back as a question.

**2. A vague bug report (terminal).** In your project, write this and click **coach**:

```
the login page is slow, fix it
```

The proposal says what to look into, what to leave alone and how to tell that the work is done. Press Enter in the empty coach field to send it.

**3. A change before sending (both).** With the proposal open, write in the coach's field:

```
only find the cause, don't change any code yet
```

You get version 2 with your limit in it. The earlier version stays in the card.

## Troubleshooting

If the coach does not answer, stop it and send the message without `coach`: Claude works as usual.

## Settings

| Option | Values | Default |
|---|---|---|
| `language` | `auto`, `English`, `Italiano` | `auto`: your Claude Code language, then the system's |
| `history` | on, off | off. When on, keeps drafts, notes, proposals and votes on this computer |
| `context` | on, off | off. When on, reads chat, rules, memory and projects without showing the notice |

To change them, run `/plugin` in a terminal session, open **Installed**, choose coach, then **Configure options**. Open a new chat afterwards. The desktop app uses the same settings.

With `context` off, the card shows a notice: **Turn on** starts the reading and rewrites the proposal at once, **Turn off** stops it. Your choice is saved on this computer.

## Privacy and usage

Each proposal is one call to Claude Sonnet, sometimes two, and counts toward your plan's usage.

To write it, Coach reads your draft, your notes and the files you attach. Only if you turn reading on does it also use the recent messages of the current chat, your personal rules, Claude Code's memory and, when needed, project guide files. All of it goes to Claude through Claude Code, with your account, and nowhere else.

[PRIVACY.md](PRIVACY.md) lists exactly what is read, sent and written, and the programs Coach runs.

## Support

For questions, bugs and security reports, [open an issue](https://github.com/Salvatore010/coach/issues). Do not put private data or the details of a security problem in a public issue: just ask for a contact.

## Limits

- In the desktop app, a mod cannot see attachments while you type, only when you press Enter.
- After **Close**, images must be attached again; files come back on their own.
- Images inside Word files and sheets after the first one are not read.
- Mods do not run in WSL or SSH sessions of the desktop app.

## License

Free to use, at work too, and to adapt for your own internal use. You may not redistribute or sell it, modified or not. Terms: [PolyForm Internal Use 1.0.0](LICENSE).
