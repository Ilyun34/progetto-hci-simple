# Maskd · Prototipo app

Prototipo ad alta fedeltà di **Maskd**, un'app (con tastiera collegata) che protegge i dati personali **prima** che finiscano in altre app, come chatbot e posta elettronica.

🔗 **Prototipo Figma:** [Prototipo-app](https://www.figma.com/design/sts6KoxF4SpVVTtcEkFDoe/Prototipo-app?m=auto&t=SBbB77Gp0iW6BPZ8-6)

---

## Indice

1. [Idea del progetto](#idea-del-progetto)
2. [Come è organizzato il file Figma](#come-è-organizzato-il-file-figma)
3. [Flussi principali](#flussi-principali)
   - [App di Maskd](#1-app-di-maskd)
   - [WhatsApp: proteggere un documento ricevuto](#2-whatsapp-proteggere-un-documento-ricevuto)
   - [ChatGPT: usare i dati protetti](#3-chatgpt-usare-i-dati-protetti)
   - [Outlook: usare la risposta con i dati veri](#4-outlook-usare-la-risposta-con-i-dati-veri)
4. [Scelte di progetto](#scelte-di-progetto)
5. [Limiti del prototipo](#limiti-del-prototipo)

---

## Idea del progetto

Quando chiediamo aiuto a un chatbot o scriviamo a qualcuno, spesso inseriamo nomi, date di nascita, dati sanitari o recapiti. Maskd interviene **sul telefono**, prima dell'invio:

- **trova** i dati sensibili in un testo o in un documento;
- li **sostituisce con segnaposto** (per esempio `[Paziente]`, `[Struttura sanitaria]`, `[Medico]`);
- permette di **ripristinare i dati veri** quando si copia la risposta, così da poterla usare (per esempio in una mail).

Il chatbot lavora quindi su dati mascherati ma risponde comunque in modo utile, e la persona non deve riscrivere nulla a mano.

Nel prototipo la promessa è resa esplicita dai messaggi a schermo, come «Il file non lascia il telefono» e «Tutto avviene sul telefono».

## Come è organizzato il file Figma

| Pagina | Contenuto |
|---|---|
| **Prototipo finale** | Le schermate definitive, divise per sezione (vedi sotto). È la pagina da guardare per i flussi. |
| **Demo** | Pagina di supporto alla dimostrazione. <!-- TODO: verificare --> |
| **Selections** | Selezioni di lavoro. <!-- TODO: verificare --> |
| **Experimenti falliti** | Prove e varianti scartate, tenute come storico. |

Nella pagina *Prototipo finale* le sezioni sono:

| Sezione | Cosa contiene |
|---|---|
| **Primo avvio e Home page** | Caricamenti, tutorial in 6 passi, home dell'app, impostazioni, file protetti, aggiunta di un file, animazioni della mascotte. |
| **Maskd** (3.2, 3.3) | «Cosa protegge sempre» e «Le mie parole». |
| **Maskd** (3.4) | «Lo storico». |
| **Maskd bozza** | Versione precedente dello storico, tenuta come riferimento. |
| **Animazione WhatsApp ufficiale** | Flusso WhatsApp, dall'allegato ricevuto al documento protetto. |
| **ChatGPT · Tastiera** | Protezione di un testo scritto (schermate `1.x`). |
| **ChatGPT · File** | Protezione di un file allegato (schermate `2.x`). |
| **Outlook** | Uso della risposta con i dati veri in una mail. |

Le schermate hanno nomi numerati (`1.1`, `2.4`, `3.7`…) che corrispondono ai passi descritti qui sotto.

---

## Flussi principali

Lo scenario di riferimento riguarda una studentessa che deve avvisare la professoressa che un compagno non potrà partecipare a una revisione, e che ha ricevuto un referto da far spiegare a un chatbot. Il nome del chatbot nel prototipo è *ChatGPT*.

### 1. App di Maskd

È la «casa» di Maskd. Serve a capire cosa viene protetto e a gestirlo.

1. **Primo avvio:** caricamento e **tutorial in 6 passi** (`Loading_1…6`, `3.1 Tutorial 1…5 di 6`).
2. **Home dell'app** (`3.1 Home app`): riepilogo con numero di dati e file protetti, **I tuoi file protetti**, e accessi a *Cosa proteggo*, *Le mie parole* e *Storico*. Una variante mostra l'app **in pausa**.
3. **I tuoi file protetti** (`3.7`): elenco di foto e documenti. Per ogni file ci sono **dettaglio, condividi ed elimina**.
4. **Aggiungi un file** (`3.8`): da galleria, fotocamera o documenti. Dopo la scelta, Maskd **analizza** il file e mostra una **revisione** prima di salvarlo.
5. **Cosa proteggo** (`3.2`): otto tipi di dato (nomi, volti, recapiti, documenti, IBAN, salute, date, targhe), ciascuno con un pannello per scegliere *come* proteggerlo.
6. **Le mie parole** (`3.3`): parole scelte dalla persona, con **cerca, aggiungi, modifica ed elimina**. Per ogni parola si sceglie se **sostituirla** con un'etichetta o **oscurarla**.
7. **Storico** (`3.4`): cosa è stato protetto e quando, filtrabile per *Tutto / Messaggi / File*, con dettaglio per voce e **cancellazione dello storico**.
8. **Impostazioni** (`3.9`): include la **pausa** della protezione e la scelta della durata.

La **mascotte** di Maskd ha tre animazioni (*Sonar*, *Occhi*, *Zzz*) che comunicano lo stato: sta cercando dati, sta controllando, è in pausa.

### 2. WhatsApp: proteggere un documento ricevuto

Sezione *Animazione WhatsApp ufficiale*. Un medico invia un referto in PDF e la persona lo protegge prima di darlo a un chatbot.

1. **Home WhatsApp → chat con la dott.ssa Neri** (`Schermata Home WhatsApp`).
2. **Allegato ricevuto.** Il PDF `Referto_Clinico_Bianchi.pdf` è in chat. Dalla tastiera compare *«Vuoi allegare un documento?»*. Se non ci sono documenti salvati, l'interfaccia lo dice (`Whatsapp 0.1…0.5`).
3. **Condividi con Maskd.** Dal foglio di condivisione si sceglie **Maskd** (`Whatsapp 1`).
4. **Ricerca dei dati** (`1.1`, `1.2`): *«Sto cercando dati sensibili… Il file non lascia il telefono»*.
5. **Risultato** (`1.3`): nome, data di nascita e struttura diventano `[Paziente]`, `[Data di nascita]`, `[Struttura sanitaria]`.
6. **Modifica documento** (`Whatsapp 2`, `3.2`): *«3 dati protetti · tocca un'etichetta per cambiare»*. Un tocco su un dato apre una spiegazione (`Perché?`) e permette di cambiare la categoria.
7. **Aggiungi dato** (`Aggiungi dato 1…6`, `Whatsapp 3`): se Maskd non ha trovato qualcosa (per esempio *Dott. Verdi*), si tocca la parola ancora in chiaro, tratteggiata. Si sceglie il **tipo** (Persona, Data, Luogo, Codice, Altro) e l'**etichetta** (per esempio *Medico*).
8. **Salvataggio in «Pronti»** (`3.3`, `3.4`): conferma *«Copia protetta salvata in Pronti · 4 dati protetti · l'originale…»*, che si chiude da sola.
9. **Tastiera collegata** (`3.5`, `3.6`): torna *«Vuoi allegare un documento?»* con il badge **1**. Toccando **Allega** la tastiera si estende e mostra **Documenti recenti** con il referto protetto, pronto da usare.

### 3. ChatGPT: usare i dati protetti

Due varianti, entrambe con la tastiera Maskd ancora collegata.

**3a · Testo scritto** (sezione *ChatGPT · Tastiera*, schermate `1.x`)

1. Si scrive *«Aiutami a scrivere una mail alla prof dicendo che un compagno non sarà alla revisione perché si è rotto il braccio ed è in ospedale»*.
2. Sulla tastiera compare **«1 dato sensibile trovato»** con il pulsante **Proteggi**; la parola già nascosta è evidenziata (`1.1 Dati trovati`).
3. **Cosa ho cambiato** (`1.2`): elenco di ciò che è stato sostituito, con **Modifica** (`1.2b`, `1.2c`: nome, salute) e **Togli protezione**.
4. **Dati protetti** (`1.3`, `1.3b…f`): conferma e possibilità di rivedere.
5. **ChatGPT risponde** (`1.4a`, `1.4`): la risposta contiene i segnaposto.
6. **Risposta copiata** (`1.5`).
7. **Risposta con i tuoi dati** (`1.6`): pulsante **Ripristina** per rimettere i dati veri.
8. **Copiata con i dati veri** (`1.7`) e **pronto per un altro file** (`1.8`).

**3b · File allegato** (sezione *ChatGPT · File*, schermate `2.x`)

1. **Referto pronto** (`2.0`): da Home, ChatGPT con tastiera Maskd.
2. **Pronti** (`2.1`, `2.1b`): si apre *Documenti recenti* e si sceglie il referto protetto.
3. **Referto allegato** (`2.2`, `2.2a…e`): il file entra nel campo messaggio e si scrive la domanda (*«Spiegami i valori del referto»*).
4. **ChatGPT risponde** (`2.3`, `2.4`): spiega i valori (emoglobina, glicemia, colesterolo) **senza difficoltà**, usando i segnaposto al posto dei dati veri.
5. **Risposta copiata** → **con i tuoi dati** → **copiata con i dati veri** (`2.5`, `2.6`, `2.7`) → **pronto per un altro file** (`2.8`).

### 4. Outlook: usare la risposta con i dati veri

Sezione *Outlook*. Chiude il giro: la risposta del chatbot viene riportata in una mail.

1. **Posta in arrivo** (`Outlook · 1`) con la conversazione della professoressa.
2. **Conversazione con la prof** (`Outlook · 2`): campo di risposta.
3. **Tastiera** (`Outlook · 3`): Maskd propone **«Copiata con i dati veri»** con il pulsante **Incolla**.
4. **Incollato** (`Outlook · 4`): la mail contiene nome e dati reali, già pronta da inviare.
5. **Inviato** (`Outlook · 5, 6`) e **ritorno alla posta in arrivo** (`Outlook · 7`).

Il punto da mostrare: i dati veri esistono **solo sul telefono**. Il chatbot non li vede mai. Compaiono di nuovo solo nel testo finale, dove servono.

---

## Scelte di progetto

- **Si mostrano solo le funzioni utili ai task.** Le app esterne (WhatsApp, ChatGPT, Outlook) sono riprodotte solo nelle parti rilevanti ai flussi. Il resto delle loro funzioni non è mostrato, perché non serve a verificare il comportamento di Maskd.
- **WhatsApp ha un percorso guidato verso una schermata centrale.** Nelle schermate WhatsApp non si può interagire con ogni elemento, per l'alto numero di **dati personalizzati** (documento, etichette, categorie). Per questo i flussi convergono su una **schermata centrale** (*Modifica documento*) e un percorso indica come proseguire (aggiungi dato → salva in Pronti → allega).
- **Nell'app Maskd i dati personalizzati limitano le azioni.** Per lo stesso motivo non tutte le azioni sono realizzabili su qualunque dato. Il prototipo mostra casi preparati: sei parole in *Le mie parole*, sei file in *I tuoi file protetti*, ciascuno con le sue schermate di modifica, condivisione ed eliminazione. <!-- TODO: completare con la motivazione esatta sul "non è possibile aggiungere ..." dell'app Maskd -->
- **Un solo punto d'ingresso per i documenti: «Pronti».** La copia protetta viene salvata in *Pronti*, accessibile dalla tastiera. La tastiera propone così direttamente la copia protetta, senza passare dal file originale.
- **Segnaposto leggibili.** Si usano etichette come `[Paziente]` e non codici anonimi, così il chatbot capisce il ruolo del dato e risponde bene. Per questo la risposta spiega i valori senza difficoltà.
- **Ripristino esplicito.** I dati veri tornano solo con un'azione chiara (**Ripristina** / **Incolla con i dati veri**), non in automatico.
- **Fiducia comunicata a schermo.** Frasi come «Il file non lascia il telefono» compaiono nei punti in cui la persona si chiede dove vanno i suoi dati.
- **Mascotte come stato.** Le animazioni (*Sonar*, *Occhi*, *Zzz*) mostrano a colpo d'occhio se Maskd sta cercando, controllando o è in pausa, senza testo.

## Limiti del prototipo

- È un prototipo di interfaccia: **non c'è un rilevamento reale dei dati**. Dati, risposte del chatbot e mail sono preparati.
- Si possono percorrere solo i **percorsi disegnati**; le altre interazioni non sono attive.
- Le app esterne sono ricostruzioni semplificate, non schermate ufficiali.

<!-- TODO: aggiungere autori / corso, data e licenza -->
