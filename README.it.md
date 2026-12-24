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

**Consigliata**, dal terminale (fuori da una sessione):

```
claude plugin marketplace add Salvatore010/coach
claude plugin install coach@coach --config context=true
```

`context=true` permette a Coach di leggere la chat recente, le tue regole personali, la memoria di Claude Code e i file guida dei progetti, così le proposte si adattano meglio al tuo lavoro. Senza, Coach parte con questa lettura spenta e un avviso nella scheda permette di accenderla.

Dopo apri una chat nuova. Sullo stesso computer Coach compare anche nella scheda Code dell'app.

Dall'app: clic su **+** accanto al campo, poi **Plugins**, **Add marketplace** con `Salvatore010/coach`, poi **Add plugin**. Apri una chat nuova. La lettura parte spenta: si accende dalla scheda.

Installa Coach da un posto solo. Due copie, per esempio da GitHub e dalla directory di Claude, hanno impostazioni separate.

Gli aggiornamenti automatici dei marketplace su GitHub partono spenti: si accendono da `/plugin`, **Marketplaces**.

## Uso

**App per computer**

1. In una chat nuova allega i file, inizia il messaggio con `coach` e premi Invio.
2. Leggi la proposta. Per cambiarla scrivi nel campo della scheda e premi Invio.
3. Premi **Usa** per mandarla, o **Chiudi** per riavere il tuo testo.

Dopo il primo messaggio puoi premere **migliora** sopra il campo, poi Invio. Se Claude sta lavorando la scheda si apre subito, e **Usa** mette il prompt nel campo. La graffetta aggiunge file a scheda aperta.

**Terminale**

Scrivi la bozza e fai clic su **coach** in basso a destra. Per chiedere modifiche fai clic nel campo del coach, scrivi e premi Invio; Invio a campo vuoto usa il prompt.

## Esempi

**1. Un file e una richiesta di fretta (app per computer).** In una chat nuova allega un foglio di spese e manda:

```
coach fammi il totale per mese e dimmi dove ho speso troppo
```

Coach legge il foglio e propone un prompt costruito su ciò che contiene davvero, per esempio i mesi e le categorie. Ciò che non può sapere, come il tuo budget mensile, torna come domanda.

**2. Un problema descritto in modo vago (terminale).** Nel tuo progetto scrivi questo e fai clic su **coach**:

```
la pagina di accesso è lenta, sistemala
```

La proposta dice che cosa controllare, che cosa non toccare e come capire che il lavoro è finito. Premi Invio nel campo vuoto del coach per mandarla.

**3. Una modifica prima dell'invio (tutti e due).** Con la proposta aperta, scrivi nel campo del coach:

```
trova solo la causa, per ora non cambiare il codice
```

Ricevi la versione 2 con il tuo limite dentro. La versione precedente resta nella scheda.

## Se qualcosa non va

Se il coach non risponde, fermalo e manda il messaggio senza `coach`: Claude lavora come sempre.

## Impostazioni

| Opzione | Valori | Di partenza |
|---|---|---|
| `language` | `auto`, `English`, `Italiano` | `auto`: la lingua di Claude Code, poi quella del sistema |
| `history` | acceso, spento | spento. Acceso, conserva bozze, note, proposte e voti su questo computer |
| `context` | acceso, spento | spento. Acceso, legge chat, regole, memoria e progetti senza mostrare l'avviso |

Per cambiarle scrivi `/plugin` in una sessione del terminale, apri **Installed**, scegli coach, poi **Configure options**. Dopo apri una chat nuova. L'app usa le stesse impostazioni.

Con `context` spento la scheda mostra un avviso: **Attiva** accende la lettura e riscrive subito la proposta, **Disattiva** la spegne. La scelta resta salvata su questo computer.

## Privacy e consumi

Ogni proposta è una chiamata a Claude Sonnet, a volte due, e conta nei limiti del tuo piano.

Per scriverla Coach legge la bozza, le tue note e i file che alleghi. Solo se accendi la lettura usa anche i messaggi recenti della chat in corso, le tue regole personali, la memoria di Claude Code e, quando servono, i file guida dei progetti. Tutto passa a Claude attraverso Claude Code, con il tuo account, e a nessun altro.

[PRIVACY.md](PRIVACY.md) elenca (in inglese) che cosa viene letto, inviato e scritto, e i programmi che Coach avvia.

## Assistenza

Per domande, errori e segnalazioni di sicurezza [apri una segnalazione](https://github.com/Salvatore010/coach/issues). Non scrivere dati privati né i dettagli di un problema di sicurezza in una segnalazione pubblica: chiedi solo un contatto.

## Limiti

- Nell'app un mod non vede gli allegati mentre scrivi, solo quando premi Invio.
- Dopo **Chiudi** le immagini vanno riallegate; i file tornano da soli.
- Le immagini dentro i file Word e i fogli Excel dopo il primo non vengono letti.
- I mod non funzionano nelle sessioni WSL e SSH dell'app.

## Licenza

L'uso è gratuito, anche al lavoro, e puoi adattarlo per uso interno. Non puoi ridistribuirlo né venderlo, neppure modificato. Condizioni: [PolyForm Internal Use 1.0.0](LICENSE), in inglese.
