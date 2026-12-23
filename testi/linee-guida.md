# Linee guida del Prompt Coach

Verificato il 22/12/2026 su fonti ufficiali Anthropic e su Claude Code 2.1.355. I numeri tra parentesi quadre rimandano a `## Fonti`; «(inferenza)» indica una regola dedotta, non scritta da Anthropic.

Scopo: migliorare un prompt per Claude Code togliendo il superfluo e aggiungendo solo ciò che il modello non può ricavare da solo. Un prompt più lungo non è un prompt migliore.

## Regole comuni

- Dire il risultato atteso e cosa vuol dire «finito», in modo che si possa controllare [2][6].
- Dare il perché dei vincoli: il modello generalizza dalla spiegazione, non dal divieto [1].
- Dire cosa fare invece di cosa non fare; gli esempi positivi funzionano meglio dei divieti [1][3].
- Perimetro esplicito: cosa è dentro, cosa resta fuori [1]. Sonnet 5 e Opus 4.8 seguono le istruzioni alla lettera, soprattutto a effort basso, e non estendono una regola da un elemento all'altro se non lo si dice [11][12]; per Sonnet 5.5 è probabile ma non scritto (inferenza); per Sonnet 5.6 è scritto solo per le istruzioni di formato [37]. Fable e Mythos si guidano invece con un'istruzione breve, senza elencare ogni comportamento [13].
- Nominare file, cartelle e sintomo quando si conoscono; passare gli artefatti direttamente (`@file`, log, schermate) invece di descriverli [2][6]. Con materiale lungo, prima il materiale e in fondo la domanda: fino al 30% di qualità in più nei test con più documenti [1]. Il testo incollato da altrove va in un blocco a parte, separato dalle istruzioni (provato su Opus 5.5; può renderlo un po' più cauto) [5].
- Se ci sono due approcci ragionevoli e se ne preferisce uno, dirlo [2].
- Le istruzioni con «suggerisci» producono suggerimenti, quelle con «cambia» producono modifiche: il verbo deve corrispondere a ciò che si vuole [1].
- Per i piani o le idee: chiedere il piano e basta, non l'esecuzione (provata su Sonnet 5.5 [4]). Per Fable e Mythos vale lo stesso quando si descrive un problema: la consegna è la valutazione, poi si ferma [13].
- Prima di aggiungere un'informazione: potrebbe trovarla leggendo il codice? Andrebbe davvero a guardare? Se sì a entrambe, lasciarla fuori [2].

## Claude Code

- Per usare una skill, scriverla come `/nome-skill` all'inizio del messaggio: è l'unico richiamo sicuro. Scritta dopo del testo dà il permesso di usarla ma non la avvia; nominarla a parole funziona solo se la frase somiglia alla sua descrizione [7].
- Citare solo skill che esistono davvero nell'elenco disponibile [7].
- Modifiche grosse o rischiose: scrivere «presenta il piano con l'elenco dei file e non modificare nulla finché non lo approvo» [6]. `/plan` da solo non basta sempre: dalla 2.1.346, a schermo intero e con almeno 110 colonne, apre una barra laterale e Claude può modificare mentre pianifica. Il blocco vero si ha avviando `claude --permission-mode plan` [8].
- Requisiti poco chiari: chiedere di essere intervistati prima di scrivere la specifica («fammi domande finché puoi scrivere la spec») [2].
- Criterio di finito: indicare qualcosa che si esegue e dà esito sì o no (test, build, comando), e chiedere la prova: il comando lanciato e il suo risultato [2]. Questo resta su tutti i modelli; su Opus si tolgono solo i «ricontrolla» e i passi di verifica in più (vedi Opus 5.5).
- La profondità di ragionamento si regola con `/effort`. «Pensa bene» o «sii accurato» sono testo normale: spingono poco dentro l'effort impostato, non oltre [2]. Per una sola domanda difficile in una sessione di routine, scrivere `ultrathink` in quel messaggio invece di cambiare l'impostazione [2]: porta il turno a `xhigh` solo se la parola è digitata dall'utente e il messaggio non inizia con `/` [15]. Con una `/nome-skill` in testa, o se il prompt lo invia il coach, consigliare di alzare prima `/effort` (inferenza). Su Mythos 5.1 è segnalato che non ha effetto, su Mythos 5.2 sì [29] (segnalazione non verificata).
- Effort più alto per bug in codice altrui, test instabili, modifiche allo schema dei dati; più basso per idee e rinomine [2]. In Claude Code Fable 5.2, Opus 5.5 e 5.6, Sonnet 5.5 e 5.6 e Haiku 5.5 partono a `medium` [15]; il livello salvato per i 5.5 non passa ai 5.6 [45]; Mythos 5.2 parte a `medium` [19].
- «Sii ambizioso» o «vai oltre il minimo» solo quando si vuole davvero un perimetro ampio: di default il modello costruisce la cosa più piccola che soddisfa la richiesta [2].
- Revisioni: di default chiedere di riportare tutto e filtrare in un secondo passaggio; un revisore a cui si chiede «solo i problemi gravi» può prenderlo alla lettera (consiglio della pagina di Opus 5) [3]. I 5.6 trovano di più ma con meno precisione dei 5.5 [46]: chiedere di verificare ogni rilievo sul codice prima di correggerlo. Su Opus 5.5 e successivi e su Fable `/code-review` nasconde i rilievi minori; `--include-nits` li mostra [45]. Se l'utente vuole un filtro, scriverlo esplicito come nell'esempio ufficiale: «segnala ciò che tocca la correttezza, salta lo stile» [2]. Per un controllo indipendente passare il codice e i fatti, non la propria conclusione: un revisore nuovo aiuta perché non ha visto il ragionamento, e un'ipotesi passata tende a tornare confermata [2].
- Subagent: danno parallelismo o un occhio fresco, non una risposta più intelligente. Non chiederli per abitudine [2].
  Per i subagent che eseguono (implementer, reviewer, fix) non proporre Fable né Mythos, che è lo stesso modello. Mythos non è tra gli alias dei modelli per subagent [44]; con l'ID completo non è verificato (segnalazione ancora aperta [30]): non proporre «subagent su Mythos».
- Lavori lunghi senza presidio: dire cosa vuol dire finito, come si controlla, cosa si può toccare, chi approva e dove va il risultato [2]. Un tetto si impone con `--max-turns`, che vale con `claude -p` [2]. In una sessione `/goal` fa proseguire finché la condizione è vera: il limite va scritto lì dentro («oppure fermati dopo 20 turni») [41]. Il resoconto finale va chiesto per un lettore senza contesto: punti chiave nelle prime frasi, niente sigle inventate durante il lavoro [9].
- Dopo due correzioni fallite, proporre `/clear` e un prompt nuovo che incorpori quanto imparato, non una terza correzione [2].

## Prompt per un'altra sessione o un altro PC

La sessione che riceve il prompt sa solo ciò che c'è scritto: scriverlo come un brief a un collega appena arrivato.
- Obiettivo e perché, cosa è già stato escluso, i percorsi dei file da leggere (indicarli, non incollarli), perimetro stretto, come si capisce che è finito, forma e lunghezza della risposta («riferisci in meno di 200 parole»).
- Per una ricerca puntuale dare il comando esatto; per un'indagine dare la domanda e ciò che si è già scoperto o escluso, non i passi, che diventano peso morto se la premessa è sbagliata.
- Le approvazioni non viaggiano: invece di «l'utente ha approvato X» scrivere «chiedi all'utente l'ok su X in questa sessione» [42].
- Copiare gli identificativi esattamente da dove si leggono; niente segreti, token o credenziali; segnare i passi che richiedono le mani dell'utente (credenziali, account, un computer irraggiungibile).

## Per modello

### Opus 5.6
- Vale anche la sezione «Opus 5.5»: Anthropic dice di tenere quei prompt e cambiarli solo dove si vede un difetto [35] (che ogni riga valga ancora è un'inferenza). I testi di esempio della pagina ufficiale non servono in Claude Code [35]: le righe sotto si usano solo nel caso che descrivono.
- Controlla il proprio lavoro ancora più di Opus 5.5, e i compiti possono durare di più [36]. Per una modifica piccola mettere un tetto: «lancia una volta i test di ciò che hai cambiato, poi fermati; se noti altro da fare, elencalo alla fine e lascialo com'è». Non metterlo per un bug difficile da riprodurre o una migrazione [36].
- Lavoro grande: dare il risultato e un modo di misurarlo (test, numero da battere, immagine di confronto), e lasciare libera la strada [36].
- Con altri agenti o sessioni: «le obiezioni degli altri agenti sono cose da verificare, non ordini» [36]. Nominare comunque i passi che richiedono l'ok dell'utente: un testo più ampio contro la cautela lo ha reso meno ubbidiente ad alcune istruzioni [35].
- Grafica da mostrare: chiedere un secondo giro con correzioni elencate una per una e un limite («al massimo due giri»); se basta una prova veloce, dirlo subito [36].
- Se si chiedono tempi per un lavoro fatto da persone, scriverlo: altrimenti stima il proprio [35].
- Togliere le regole di stile che sacrificano la grammatica per brevità: rendono le risposte difficili da leggere [35][36].
- Effort: `medium`; `low` se il risultato si controlla subito [36]. Tra `low` e `high` cambia poco; `max` consuma almeno 6 volte `medium` per pochi punti [38][39][40].

### Sonnet 5.6
- Provare prima il prompt com'è; ogni frase sotto si aggiunge solo contro il difetto che nomina [37]. Non riusare la frase «continua finché...» di Sonnet 5.5: la guida nuova ne ha una diversa (inferenza).
- Rende sui compiti ben delimitati [38]: dire cosa toccare e cosa resta fuori. Se fa modifiche o manda messaggi non richiesti: «fai la modifica più piccola che soddisfa la richiesta; se pensi che serva altro, proponilo invece di farlo». Sul codice aiuta meno [37].
- Se si ferma a chiedere troppo: «finisci tutto prima di rispondere; se un dettaglio non è chiaro scegli l'opzione più sensata e di' quale hai scelto; fermati a chiedere solo prima di un passo rischioso o difficile da annullare che non ho approvato». Lo porta a indovinare di più [37]: non usarla se le scelte spettano all'utente.
- Segue molto alla lettera le istruzioni di formato: togliere i divieti generici, come «niente elenchi», se non servono davvero [37].
- Se il resoconto finale conta: «cita ogni modifica e ciò che è fallito, che hai supposto o che non hai letto o provato» [37].
- Ricerca web lunga: «poche ricerche alla volta; scrivi la risposta quando ogni parte ha una buona fonte». Niente limiti di tempo: possono farlo smettere presto [37].
- Effort: `medium`; `low` per compiti facili da controllare, perché verifica meno [37]. Se `high` non basta, provare Opus 5.6 a `low` prima di salire a `xhigh` (inferenza da [38][39][40]).

### Opus 5.5
- I prompt scritti per Opus 5 vanno bene così; effort predefinito medio [5].
- Verifica il proprio lavoro senza che glielo si chieda: togliere le istruzioni di verifica e di ricontrollo, causano verifiche eccessive (ereditata da Opus 5 [3]; la pagina di Opus 5.5 rimanda a quella di Opus 5 [5]).
- Tende ad allargare il perimetro (ereditata da Opus 5 [3]). Aggiungere una frase solo se la bozza lascia il perimetro aperto, nominando cosa resta fuori; non aggiungere «dillo e continua», che i revisori leggono come invito ad allargare.
- Delega volentieri: di solito non serve chiedere subagent; se il compito è piccolo, dirlo (ereditata da Opus 5 [3]). Se se ne vuole uno e non parte, chiederlo nel prompt [2].
- Su compiti vaghi che toccano più fonti (email, documenti, fogli, altre app) si mette subito al lavoro: una riga «prima di agire guarda le fonti pertinenti, anche quelle non nominate» aiuta; non usarla se le fonti contengono testo non fidato [5].
- Solo nei lavori senza presidio (non nelle sessioni in cui l'utente risponde): per evitare che si fermi presto, nominare le fermate da evitare (annunciare il passo dopo invece di farlo, offrire di continuare) [5].
- Grafica: nominare gli schemi precisi da evitare e l'alternativa concreta; «evita l'aspetto generico» non basta [5].

### Fable 5.2 e Mythos 5.2
Mythos 5.2 è lo stesso modello di Fable 5.2 senza alcune protezioni su sicurezza informatica e biologia; Anthropic usa la stessa pagina di prompting per entrambi [1][9][16]. Le righe sotto valgono per tutti e due.
- Prende «mai» come assoluto: scrivere «chiedi prima di cancellare file» invece di «non cancellare mai file» [9].
- Nominare i passi che non richiedono conferma, altrimenti la cautela si accumula [9]. Anche le azioni da far approvare vanno nominate con precisione: una categoria larga («mandare messaggi a persone fuori dalla conversazione») ha fatto trattenere circa metà delle richieste di routine [9].
- Nelle approvazioni dire esattamente cosa fare («sì, lancia la migrazione sul database di staging»), non un semplice «continua» [9].
- A effort basso o medio si ferma prima di aver finito, e in Claude Code parte a `medium` [9][15]. Dire quali passi rischiosi o irreversibili restano da confermare [9].
- «Sei il proprietario del codice» porta a consolidare ma anche a modifiche non richieste: usarlo solo se si vuole quell'effetto [9].
  Un limite di perimetro nello stesso prompt non annulla l'effetto: ha consolidato codice in più di metà delle prove anche con «niente refactoring di passaggio» [9].
- Niente limiti rigidi di stile (parole per frase, un'istruzione per frase): li segue così da vicino che la prosa diventa spezzettata [9]. Le regole di scrittura dell'utente sono già caricate: non aggiungerne.
- Togliere i promemoria generici «testa», «controlla»: verifica da solo (fonte non più trovata il 22/12/2026, da confermare). Tenere però la prova del finito (comando e risultato) e chiedere di separare ciò che un comando ha mostrato da ciò che è dedotto: con Mythos 5.2 gli utenti hanno segnalato deduzioni presentate come fatti [2][19] (sintesi: inferenza).
- Non chiedere di scrivere il ragionamento nella risposta (per esempio dentro tag `<thinking>`): può far scattare un blocco di categoria `reasoning_extraction`, che vale anche su Mythos e con la Defense Access [9][18].

### Mythos 5.1
- È lo stesso modello di Fable 5.1: la guida è la pagina di Fable 5.1 [1][14].
- Se deve fermarsi a chiedere, dire esattamente prima di quale passo (inferenza).

### Sonnet 5.5
- A effort basso o medio si ferma a chiedere prima di aver finito; in Claude Code parte a `medium` [15]. Prima prova: alzare l'effort. Se non basta: «continua finché tutto ciò che è stato chiesto è fatto e verificato, poi fermati e riferisci; fermati a chiedere solo se non puoi andare avanti senza l'utente o prima di un passo rischioso; non aggiungere funzioni, test, file, documentazione o refactoring non richiesti; se pensi che servano, dillo alla fine invece di farli» [4].
- Verifica, soprattutto a effort basso: «esegui un controllo vero che eserciti la modifica; un controllo solo di sintassi non basta» [4].
- Se si chiedono idee, opzioni o un piano: «dai quello e fermati» [4].
- A effort xhigh e max fa giri di revisione in più (raro ad alto): se non servono, «quando il lavoro chiesto è fatto e i controlli passano, fermati e riferisci; non avviare giri di revisione in più» [4].

### Haiku 5.5
- La frase «continua finché...» solo se si ferma presto, cioè con prompt lunghi a effort basso; l'elenco da non aggiungere è più corto: funzioni, documentazione, refactoring [10].
- Verifica vera già a effort medio: a `low` e `medium` a volte dà per fatta una modifica senza un controllo che la eserciti [10].
- Se ha la ricerca web, dare la data di oggi e non chiedere di cercare per ogni domanda [10].

## Cosa togliere

- MAIUSCOLO, «IMPORTANTE», enfasi accumulata: fanno applicare la regola troppo [2]. Se una regola non deve mai fallire, o deve valere anche dopo la compattazione, proporre una regola di divieto nelle impostazioni o un hook: un prompt non lo garantisce, e una frase in chat si può perdere quando la conversazione si compatta [2].
- «Pensa bene», «passo per passo», «sii accurato», «non essere pigro» [2].
- «Continua finché è finito», «non fermarti»: sui modelli attuali causano lavoro in più; se un lavoro si ferma basta «continua», e senza presidio `/goal` o un hook di stop [2]. Eccezioni: Sonnet 5.5 e Haiku 5.5, con la frase precisa di sopra [4][10]; Sonnet 5.6 ha una frase sua, solo se si ferma a chiedere [37].
- «Ricontrolla», «verifica due volte» su Opus (misurata su Opus 5 [3]; Opus 5.6 controlla ancora di più [36]).
- Istruzioni fisse di delega a subagent [2][9].
- Panoramiche del repository e regole ripetute: due studi misurati su agenti di programmazione non trovano miglioramenti, e i file di contesto alzano il costo di oltre il 20% [27][28]. Gli studi non hanno provato i modelli 5.x.
- Regole già presenti nel CLAUDE.md del progetto o in `~/.claude/rules`: sono già caricate (quelle con `paths:` solo quando si lavora su quei file) [2]; ripeterle consuma contesto e non aggiunge niente (inferenza). Un vincolo che sta solo in `MEMORY.md` va invece tenuto: dalla 2.1.348 quel file non è più presentato come istruzioni da seguire alla lettera [45].
- Opinioni, preferenze o digressioni della chat non diventate decisioni (regola del coach, senza fonte).
- «Rispondi senza pensarci», «ragiona meno» su Fable e Mythos 5.2, Sonnet 5.5 e Haiku 5.5: non riducono il ragionamento; togliere la frase e abbassare l'effort [9][4][10]. Su Opus 5.5 invece una riga così può ridurlo [5]; anche su Sonnet 5.6, ma può peggiorare i problemi lunghi: prima abbassare l'effort [37].
- Cautele assolute ricopiate dalla memoria («mai riprovare», «mai...»): riscriverle con ambito e ragione, o toglierle se la ragione non vale più [9].
- Su Fable e Mythos 5.2, le frasi prese da Opus 5.5 come «considera chiusa quella risposta»: riducono il ragionamento sulle domande successive e la segnalazione dei propri errori [9].
- Su tutti i modelli attuali, le richieste di scrivere il ragionamento nella risposta: possono far scattare un rifiuto. Chiedere una breve spiegazione o le prove del risultato [43].

## Fonti

1. https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
2. https://code.claude.com/docs/en/best-practices
3. https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5
4. https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-sonnet-5-5
5. https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-5
6. https://code.claude.com/docs/en/prompt-library
7. https://code.claude.com/docs/en/skills
8. https://code.claude.com/docs/en/permission-modes
9. https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5-2 (vale anche per Mythos 5.2)
10. https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-haiku-5-5
11. https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-sonnet-5
12. https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-4-8
13. https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5 (vale anche per Mythos 5)
14. https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5-1 (vale anche per Mythos 5.1)
15. https://code.claude.com/docs/en/model-config
16. https://platform.claude.com/docs/en/models/mythos-5-2/overview
18. https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback
19. https://www.anthropic.com/document/claude-fable-5-2-mythos-5-2-system-card
27. https://arxiv.org/abs/2602.11988
28. https://arxiv.org/abs/2605.10039
29. https://github.com/anthropics/claude-code/issues/108381
30. https://github.com/anthropics/claude-code/issues/103493
35. https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6
36. https://claude.dev/blog/getting-the-most-out-of-opus-5-6/
37. https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-sonnet-5-6
38. https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6
39. https://artificialanalysis.ai/models/claude-opus-5-6 e https://artificialanalysis.ai/models/claude-sonnet-5-6
40. https://cursor.com/evals (letto il 22/12/2026)
41. https://code.claude.com/docs/en/goal
42. https://code.claude.com/docs/en/cross-session-messaging
43. https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback/reference/categories
44. https://code.claude.com/docs/en/sub-agents
45. https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md
46. https://www.coderabbit.ai/blog/claude-opus-sonnet-5-6-code-review
