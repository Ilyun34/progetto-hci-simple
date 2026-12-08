# C4 · Prototipo navigabile di Maskd

**Prototipo Figma:** [Prototipo app](https://www.figma.com/design/sts6KoxF4SpVVTtcEkFDoe/Prototipo-app?node-id=7-725), pagina «Prototipo finale»

## Il progetto

Maskd aiuta chi usa un chatbot AI a non condividere dati personali, propri o di altri, senza rinunciare a una risposta utile. Funziona in due parti:

- **La tastiera Maskd** lavora dentro le app che l'utente usa già (ChatGPT, WhatsApp, Outlook). Mentre scrive o allega un file trova i dati sensibili e li sostituisce con segnaposto che hanno un significato, per esempio «un compagno» o «un problema di salute». Quando l'utente copia la risposta del chatbot, rimette i dati veri al loro posto.
- **L'app Maskd** è il posto dove si decide cosa proteggere sempre, si gestiscono le proprie parole e i file protetti e si rilegge lo storico.

Il prototipo simula uno smartphone Android. Il mouse fa da dito: si tocca su bottoni e voci, la freccia in alto torna indietro e trascinando la barretta in basso si torna alla Home del telefono.

## I flow del prototipo

In modalità Presenta, il menu dei flow di Figma ha un punto di partenza libero e uno per ogni task.

| Flow | Schermata di partenza | Cosa si fa |
|---|---|---|
| **Start** | Home del telefono | Esplorazione libera di tutto il prototipo |
| **Task 1** | ChatGPT, messaggio con i dati trovati (`1.1 · Dati trovati`) | Proteggere i dati personali in un messaggio da inviare al chatbot e usare la risposta con i dati veri |
| **Task 2** | Home di WhatsApp | Analizzare un documento e prepararne una copia protetta da inviare al chatbot |
| **Task 3** | Home dell'app Maskd (`3.1 Home app`) | Personalizzare cosa proteggere sempre e come, aggiungendo le proprie parole |

## Come completare i task

### Task 1 · Proteggere un messaggio (ChatGPT → Outlook)

Il messaggio chiede a ChatGPT di scrivere una mail alla prof per dire che Marco, un compagno, non sarà alla revisione perché si è rotto il braccio. Partendo da Start ci si arriva aprendo ChatGPT e toccando il campo di testo: la richiesta si scrive da sola.

1. La barra Maskd sopra la tastiera segnala i dati trovati: tocca **Proteggi**.
2. In **Cosa ho cambiato** puoi modificare o togliere la protezione del nome e del dato di salute, poi tocca **Applica**.
3. Tocca **Invia**: ChatGPT risponde usando i segnaposto («un compagno», «ha avuto un problema di salute»).
4. Tocca **Copia** sotto la risposta. Nella barra Maskd compare **Risposta con i tuoi dati**: tocca **Copia** per avere la mail con i dati veri.
5. Torna alla Home e apri **Outlook**. Apri la mail della prof, tocca il campo di risposta, incolla e tocca **Invia**.

### Task 2 · Preparare un documento (WhatsApp → ChatGPT)

1. Apri la chat con la **Dott.ssa Neri** e tocca il PDF del referto.
2. Nel pannello di condivisione scegli **Maskd**: il referto viene analizzato e compare l'anteprima con i dati coperti.
3. Tocca **Modifica** per vedere i 4 dati protetti:
   - **Perché?** spiega perché Maskd ha coperto quel dato;
   - **la matita** cambia il tipo di un dato, per esempio la firma del medico;
   - **Aggiungi dato** protegge una parola che Maskd non aveva trovato.
4. Tocca **Fatto** e poi **Salva in Pronti**.
5. Aprendo la tastiera Maskd nella chat compare la copia protetta, pronta da allegare.
6. Torna alla Home e apri **ChatGPT**. Tocca **Allega**, scegli `Referto_Clinico.pdf` tra i file **Pronti**, allega e invia.
7. Copia la risposta: con **Ripristina** la ottieni con i dati veri, poi tocca **Copia** e **Fatto**.

### Task 3 · Personalizzare la protezione (app Maskd)

Dalla Home dell'app si raggiungono tutte le sezioni di personalizzazione:

- **Cosa protegge sempre:** per ognuno degli 8 tipi di dato (nomi, volti, recapiti, documenti, IBAN, salute, date, targhe) si apre un pannello in cui si decide se proteggerlo e come.
- **Le mie parole:** parole e nomi da nascondere sempre.
  - **Cerca:** trova una parola nell'elenco.
  - **Aggiungi:** si aggiunge la parola «Ciccio», toccando il campo si scrive da sola.
  - **Modifica:** si tocca una parola e si sceglie come coprirla (Sostituisci, Oscura, Cancella) e con quale categoria: **Persona**, **Luogo** o **Altro**. Con «Altro» compare una casella e, toccandola, si scrive la categoria, che poi viene usata nel segnaposto e nell'elenco.
  - **Elimina:** con il cestino si toglie una parola dall'elenco.
- **Storico:** cosa è stato protetto, diviso tra messaggi e file, con il dettaglio di ogni voce e la possibilità di cancellarlo.
- **I tuoi file protetti:** dettaglio, condivisione ed eliminazione dei file. Con **Aggiungi un file** si sceglie una foto dalla galleria, un documento o una foto scattata al momento; Maskd la analizza e si salva la copia protetta.
- **Impostazioni:** pausa della protezione per un tempo a scelta e possibilità di rivedere il tutorial.

## I flussi principali

### Home del telefono

È la schermata centrale del prototipo. Da qui si aprono **Maskd**, **WhatsApp**, **ChatGPT** e **Outlook**, e da quasi tutte le schermate si torna qui con la barretta in basso.

### App Maskd

Aprendo Maskd dalla Home del telefono si passa dal **primo avvio**: caricamento, attivazione della tastiera Maskd e tutorial, che si può saltare. Poi si arriva alla Home dell'app, con lo stato della protezione, il riepilogo della settimana e le sezioni descritte nel Task 3.

### ChatGPT

La tastiera Maskd lavora dentro la chat. Toccando il campo di testo parte il messaggio del Task 1; toccando **Allega** si aprono i file **Pronti** del Task 2. In entrambi i casi, quando si copia la risposta, Maskd rimette i dati veri.

### WhatsApp

Contiene la chat con il referto del Task 2. Da qui il documento si condivide con Maskd, si controllano e si aggiungono i dati da proteggere e si salva la copia protetta.

### Outlook

Chiude il Task 1: posta in arrivo, conversazione con la prof, risposta incollata e mail inviata.

## Scelte e limiti del prototipo

- **Funzioni delle app esterne:** alcune funzioni di WhatsApp, ChatGPT e Outlook non sono mostrate o non sono cliccabili, perché non servono ai task. Il prototipo riproduce solo le parti delle app esterne in cui interviene Maskd.
- **WhatsApp:** non su ogni schermata si può interagire con tutte le funzioni presenti, perché i dati personalizzati da gestire sono molti. Per questo i flussi di WhatsApp riportano sempre a una schermata centrale, la modifica del referto con i dati trovati, e un flusso dedicato permette di andare avanti fino al salvataggio della copia protetta.
- **App Maskd:** sempre per la quantità di dati personalizzati, non si possono aggiungere elementi a piacere.
  - **Le mie parole:** si può aggiungere solo la parola di esempio «Ciccio».
  - **Aggiungi un file:** dalla galleria si può scegliere solo `Foto_festa.jpg` e tra i documenti solo `Contratto_affitto.pdf`.
- **Primo avvio ripetuto:** ogni volta che si apre Maskd dalla Home del telefono si ripassa dal primo avvio, così chi valuta può vederlo in qualsiasi momento. Per arrivare subito all'app si può usare **Salta** nel tutorial, oppure partire dal flow del Task 3.
- **Scrittura simulata:** in un prototipo Figma non si può scrivere davvero, quindi i testi sono già pronti. Toccando un campo di testo o la tastiera, il testo compare da solo: la richiesta del Task 1, la parola «Ciccio», la categoria scritta scegliendo «Altro».
- **Riconoscimento simulato:** il riconoscimento dei dati sensibili e le risposte del chatbot sono simulati e sempre uguali.
- **Stato del prototipo:** le scelte fatte durante la navigazione (parole eliminate, categorie, modalità di protezione) restano mentre si usa il prototipo. Riavviandolo, tutto torna allo stato iniziale.
- **Solo Android:** il prototipo simula uno smartphone Android, dove una tastiera installata dall'utente può lavorare dentro le altre app e inserire immagini e file nella chat, come già fa con GIF e sticker.
