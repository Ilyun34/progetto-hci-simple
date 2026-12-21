# C5 · Valutazione euristica di House DOC

**Prototipo valutato:** [House DOC](https://progetto-di-hci.vercel.app/) del gruppo Tabularium ([repository](https://github.com/Alberto-Galli/Progetto-di-HCI))

## Il progetto valutato

House DOC è una web app con un assistente AI, House, che aiuta a capire, cercare e organizzare i documenti della casa (contratti, bollette, manutenzioni) e a ricordarne le scadenze. Comprende una chat, un Archivio dei documenti e un Calendario.

## Come abbiamo lavorato

1. Ognuno di noi ha valutato il prototipo da solo, sui tre task del README di House DOC, usando le 10 euristiche di Nielsen e dando a ogni problema una gravità da 0 a 4.
2. Poi abbiamo confrontato i cinque report individuali: abbiamo unito i problemi uguali, deciso insieme la gravità finale e scritto le raccomandazioni.

Valutatori: Miguel Luis Del Rosario (V1), Leonardo De Maria (V2), Paolo Espinoza (V3), Simone Esposito (V4), Ilia Emanuel (V5).

## I risultati in breve

Abbiamo trovato **21 violazioni**:

| Gravità | Violazioni |
|---|---|
| 4 · catastrofe di usabilità | 1 |
| 3 · problema grave | 7 |
| 2 · problema minore | 9 |
| 1 · problema estetico | 4 |

L'euristica più violata è **H1, Visibilità dello stato del sistema**. I problemi più importanti riguardano la fiducia nelle risposte di House:

- **una bolletta caricata non viene letta**, e House risponde che i dati non ci sono senza segnalare l'errore;
- **se un allegato non si legge, House risponde usando un altro documento** dell'Archivio senza dirlo;
- **le fonti delle risposte mancano o non sono coerenti**, quindi è difficile verificare da dove arriva un'informazione.

Sul piano dell'interfaccia, le incoerenze principali riguardano le azioni che eliminano i dati e il calendario.

## In questa cartella

[Valutazione euristica di gruppo - House DOC.pdf](<Valutazione euristica di gruppo - House DOC.pdf>): il report di gruppo completo, con la descrizione di ogni problema, gli screenshot, la tabella per euristica e le raccomandazioni per il gruppo Tabularium.
