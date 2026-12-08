# C4 · Prototipo navigabile di Maskd

**Prototipo Figma:** [Prototipo app](https://www.figma.com/design/sts6KoxF4SpVVTtcEkFDoe/Prototipo-app?node-id=7-725)

## Il progetto

Maskd aiuta chi usa un chatbot AI a non condividere dati personali, propri o di altri, senza rinunciare a una risposta utile. Funziona in due parti:

- **La tastiera Maskd** lavora dentro le app che l'utente usa già (ChatGPT, WhatsApp, Outlook). Mentre scrive o allega un file, trova i dati sensibili e li sostituisce con segnaposto che hanno un significato, per esempio «un compagno» o «un problema di salute». Quando l'utente copia la risposta del chatbot, rimette i dati veri al loro posto.
- **L'app Maskd** è il posto dove si decide cosa proteggere sempre, si gestiscono le proprie parole e i file protetti e si rilegge lo storico.

Il prototipo simula uno smartphone Android. Il mouse fa da dito: si tocca su bottoni e voci, la freccia in alto torna indietro e la barretta in basso riporta alla Home del telefono.

## Da dove partire

Il prototipo ha un punto di partenza libero e un punto di partenza per ogni task. Tutti si trovano nel menu dei flow di Figma, in modalità Presenta.

| Flow | Da dove parte | Cosa si fa |
|---|---|---|
| **Start** | Home del telefono | Esplorazione libera di tutto il prototipo |
| **Task 1** | Chat di ChatGPT | Proteggere i dati personali in un messaggio da inviare al chatbot e usare la risposta con i dati veri |
| **Task 2** | Home del telefono → WhatsApp | Analizzare un documento e prepararne una copia protetta da inviare al chatbot |
| **Task 3** | App Maskd | Personalizzare cosa proteggere sempre e come, aggiungendo le proprie parole |

## I flussi principali

### Home del telefono

È la schermata centrale del prototipo. Da qui si aprono le quattro app del prototipo: **Maskd**, **WhatsApp**, **ChatGPT** e **Outlook**. Da qualsiasi schermata, la barretta in basso riporta qui.

### App Maskd

- **Primo avvio:** caricamento e un breve tutorial che spiega cosa fa Maskd.
- **Home dell'app:** stato della protezione, riepilogo della settimana e accesso a tutte le sezioni. Si può mettere Maskd in pausa scegliendo per quanto tempo.
- **I tuoi file protetti:** l'elenco dei file già preparati, con dettaglio, condivisione ed eliminazione. Da «Aggiungi un file» si sceglie una foto o un documento, Maskd lo analizza e si rivede la copia protetta.
- **Cosa protegge sempre:** per ogni tipo di dato (nomi, volti, recapiti, documenti, IBAN, salute, date, targhe) si decide se proteggerlo e come.
- **Le mie parole:** parole e nomi da nascondere sempre. Si possono cercare, modificare ed eliminare. Per ogni parola si sceglie come coprirla (Sostituisci, Oscura, Cancella) e con quale categoria sostituirla: **Persona**, **Luogo** oppure **Altro**. Con «Altro» compare una casella in cui si scrive la categoria, che poi viene usata nel segnaposto e nell'elenco.
- **Storico:** cosa è stato protetto, diviso tra messaggi e file, con il dettaglio di ogni voce e la possibilità di cancellarlo.
- **Impostazioni:** pausa della protezione e preferenze generali.

### ChatGPT

Due percorsi, uno per tipo di contenuto:

- **Testo (Task 1):** l'utente scrive la richiesta e la barra Maskd sopra la tastiera segnala i dati sensibili trovati. Con «Proteggi» i dati vengono coperti; da «Cosa ho cambiato» si può modificare o togliere ogni protezione. Arrivata la risposta, copiandola Maskd mostra «Risposta con i tuoi dati» e la copia con i dati veri.
- **File (Task 2):** la barra Maskd mostra i file già protetti e «Pronti» da allegare. Si sceglie il referto, si invia la domanda e, come per il testo, la risposta si copia con i dati veri.

### WhatsApp

È il punto di partenza del Task 2. Nella chat con la dottoressa arriva un referto in PDF: con «Condividi» lo si manda a Maskd, che lo analizza e mostra i dati trovati. Se manca qualcosa, con «Modifica» si tocca la parola da proteggere e se ne sceglie il tipo, oppure la si scrive a mano. Alla fine la copia protetta si salva tra i file «Pronti» e si può allegare.

### Outlook

Chiude il Task 1. Dalla posta in arrivo si apre la conversazione con la professoressa, si incolla nella risposta la mail scritta da ChatGPT, già con i dati veri, e la si invia.

## Scelte e limiti del prototipo

- **Funzioni delle app esterne:** alcune funzioni di WhatsApp, ChatGPT e Outlook non sono mostrate o non sono cliccabili, perché non servono ai task. Il prototipo riproduce solo le parti delle app esterne in cui interviene Maskd.
- **WhatsApp:** non su ogni schermata si può interagire con tutte le funzioni presenti, perché i dati personalizzati da gestire sono molti. Per questo i flussi di WhatsApp riportano sempre a una schermata centrale, la chat con il referto, e un flusso dedicato permette di andare avanti fino alla fine del task.
- **App Maskd:** sempre per la quantità di dati personalizzati, non si possono aggiungere elementi a piacere. Per esempio, in «Le mie parole» si può aggiungere solo la parola di esempio «Ciccio», e tra i file solo quelli già presenti in galleria e nei documenti.
- **Scrittura simulata:** in un prototipo Figma non si può scrivere davvero, quindi i testi sono già pronti. Toccando un campo di testo o la tastiera, il testo compare da solo: per esempio la categoria scritta scegliendo «Altro».
- **Riconoscimento simulato:** il riconoscimento dei dati sensibili e le risposte del chatbot sono simulati e sempre uguali.
- **Stato del prototipo:** le scelte fatte durante la navigazione (parole eliminate, categorie, file) restano mentre si usa il prototipo. Riavviandolo, tutto torna allo stato iniziale.
- **Solo Android:** il prototipo simula uno smartphone Android, dove una tastiera installata dall'utente può lavorare dentro le altre app e inserire immagini e file nella chat, come già fa con GIF e sticker.
