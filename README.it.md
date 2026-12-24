# Coach

[English](README.md)

Un mod per Claude Code che riscrive il tuo prompt prima che Claude lo legga. Leggi la proposta, chiedi modifiche e la mandi solo quando ti convince.

Funziona nel terminale e nella scheda Code dell'app Claude per computer, in italiano e in inglese.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/coach-demo-fermo.png">
  <img src="docs/coach-demo.gif" alt="Coach nel terminale: una richiesta scritta di fretta diventa un prompt chiaro, Coach fa una domanda e il prompt parte solo quando premi Invio">
</picture>

Nell'app per computer:

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/coach-app-demo-fermo.png">
  <img src="docs/coach-app-demo.gif" alt="Coach nell'app Claude per computer. In una chat nuova, un messaggio che comincia con la parola coach apre una scheda con il prompt riscritto; un file e una nota producono la versione 2, e Usa la manda. Per il messaggio successivo, migliora e Invio aprono la stessa scheda.">
</picture>

## Cosa fa

- **Scrive per il modello che stai usando.** Le linee guida coprono Opus 5.6 e 5.5, Sonnet 5.6 e 5.5, Haiku 5.5, Fable 5.2 e Mythos, con le fonti.
- **Legge gli allegati.** Testi, PDF, immagini, Word ed Excel, fino a cinque file: la proposta parla di ciò che contengono davvero.
- **Conserva tutta la storia.** Le modifiche chieste e le versioni precedenti restano nella scheda.
- **Funziona mentre Claude lavora.** Prepari il prompt successivo senza aspettare la fine del lavoro in corso.
- **Lascia a te le decisioni.** Ciò che non può sapere diventa una domanda. Non manda mai niente da solo.

## Installazione

Nel terminale, dentro una sessione:

```
/plugin install coach --marketplace Salvatore010/coach
```

Nell'app: clic su **+** accanto al campo, poi **Plugins**, **Add marketplace** con `Salvatore010/coach`, poi **Add plugin**. Apri una chat nuova.

Gli aggiornamenti automatici dei marketplace su GitHub partono spenti: si accendono da `/plugin`, **Marketplaces**.

## Uso

**App per computer**

1. In una chat nuova allega i file, inizia il messaggio con `coach` e premi Invio.
2. Leggi la proposta. Per cambiarla scrivi nel campo della scheda e premi Invio.
3. Premi **Usa** per mandarla, o **Chiudi** per riavere il tuo testo.

Dopo il primo messaggio puoi premere **migliora** sopra il campo, poi Invio. Se Claude sta lavorando la scheda si apre subito, e **Usa** mette il prompt nel campo. **Allega** aggiunge file a scheda aperta.

**Terminale**

Scrivi la bozza e fai clic su **coach** in basso a destra. Per chiedere modifiche fai clic nel campo del coach, scrivi e premi Invio; Invio a campo vuoto usa il prompt.

Se il coach non risponde, fermalo e manda il messaggio senza `coach`: Claude lavora come sempre.

## Impostazioni

| Opzione | Valori | Di partenza |
|---|---|---|
| `language` | `auto`, `English`, `Italiano` | `auto`: la lingua di Claude Code, poi quella del sistema |
| `history` | acceso, spento | spento. Acceso, conserva bozze, note, proposte e voti su questo computer |

## Privacy e consumi

Ogni proposta è una chiamata a Claude Sonnet, a volte due, e conta nei limiti del tuo piano. [PRIVACY.md](PRIVACY.md) elenca (in inglese) che cosa viene letto e inviato.

## Limiti

- Nell'app un mod non vede gli allegati mentre scrivi, solo quando premi Invio.
- Dopo **Chiudi** le immagini vanno riallegate; i file tornano da soli.
- Le immagini dentro i file Word e i fogli Excel dopo il primo non vengono letti.
- I mod non funzionano nelle sessioni WSL e SSH dell'app.

## Licenza

L'uso è gratuito, anche al lavoro, e puoi adattarlo per uso interno. Non puoi ridistribuirlo né venderlo, neppure modificato. Condizioni: [PolyForm Internal Use 1.0.0](LICENSE), in inglese.
