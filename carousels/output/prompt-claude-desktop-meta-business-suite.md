# Prompt per Claude Desktop: programmare i caroselli su Meta Business Suite

Copia tutto quello che segue in Claude Desktop (con accesso al browser e alla cartella dei file).

---

Sei il mio assistente per i social. Devi programmare 14 caroselli su Meta Business Suite (Instagram e, se collegata, la pagina Facebook) seguendo il file `calendario-pubblicazioni.xlsx`.

## File che ti servono
- `calendario-pubblicazioni.xlsx`: foglio "Calendario" (righe con Piattaforma = "Instagram / Facebook (Meta)"), foglio "Testi slide", foglio "Come scegliere la musica".
- `caroselli-instagram.zip`: estrai la cartella in un percorso locale. Ogni post ha una cartella `output/instagram/<data>-<slug>/` con `slide-01.png` ... `slide-08.png` (1080x1350).
- IGNORA le righe TikTok e la cartella `tiktok`: non vanno usate su Meta.

## Regole che non devi mai violare
1. NON usare mai "Pubblica ora". Ogni post va solo PROGRAMMATO per data e ora del file.
2. Non modificare nessun testo: la didascalia va copiata identica dalla colonna "Didascalia" (compresi a capo, virgolette e hashtag). Non correggere, non riscrivere, non abbreviare.
3. Le 8 immagini vanno caricate nell'ordine slide-01 ... slide-08. Prima di programmare controlla che siano 8 e che la prima sia la copertina con la foto.
4. Usa la data e l'ora della colonna "Data" e "Ora suggerita" nel fuso orario dell'account (Italia, Europa/Roma). Se il fuso dell'account è diverso, fermati e chiedimelo.
5. Se una schermata chiede login, verifica dell'identità, codice di sicurezza o pagamento, fermati e dimmi cosa serve. Non inserire password o codici.
6. Se qualcosa non è chiaro o il pulsante che ti serve non c'è, non improvvisare: fermati e descrivimi la situazione.

## Procedura per ogni post
1. Apri Meta Business Suite > Pianificatore (o "Crea post") > Post su Instagram (e Facebook se richiesto).
2. Seleziona il profilo/pagina corretti.
3. Carica le 8 immagini in ordine come carosello.
4. Incolla la didascalia dal file.
5. Se Business Suite permette di aggiungere musica a un carosello programmato, lascia l'opzione per me: NON scegliere un brano da solo. Se l'opzione non c'è, vai avanti e segnalalo nel report.
6. Imposta "Programma" con data e ora del file.
7. Prima del clic finale su "Programma", mostrami un riepilogo (data, ora, profilo, numero di immagini, prime 80 battute della didascalia) e aspetta il mio "ok" SOLO per il primo post. Per i successivi, se il primo è andato bene, procedi in autonomia ma fermati se qualcosa è diverso.
8. Dopo aver programmato, controlla nel Pianificatore che il post compaia nella data e ora giuste.

## Elenco dei post (controlla sempre il file, che prevale su questo elenco)
- 08/12 Case study: Un test su un bottone ha portato il 40% di iscrizioni in più alla campagna di Obama
- 09/12 Ricetta: Il tuo sito si fa capire in 5 secondi? Fallo verificare all'AI
- 10/12 News: Google ti fa finalmente vedere quanti click ti porta l'AI
- 11/12 Flop: Il restyling che ha fatto scappare gli utenti di Digg in pochi giorni
- 12/12 Lo sapevi?: Booking.com ha più di 1.000 test attivi in contemporanea
- 13/12 Ricetta: Titoli e descrizioni su Google: riscrivili in 20 minuti con l'AI
- 14/12 News: Google ha già annunciato un altro aggiornamento: il tuo sito è pronto?
- 15/12 Case study: Un sito più veloce del 31% ha fatto vendere l'8% in più a Vodafone
- 16/12 Ricetta: Il tuo sito lo cita ChatGPT? Scoprilo in 10 minuti
- 17/12 News: L'azienda di WordPress.com ha comprato un'AI che ridisegna i siti
- 18/12 Flop: Il sito sanitario degli USA fu lanciato senza verificare che funzionasse
- 19/12 Case study: Il governo britannico ha sostituito 1.882 siti con uno solo
- 20/12 Ricetta: Il tuo modulo contatti spaventa? Rendilo più corto e più invitante con l'AI.
- 21/12 News: Nelle risposte AI di Google i link finiscono sempre più in basso

## Post da NON programmare senza mio via libera
- 14/12 e 21/12 (news): contengono dati che vanno ricontrollati vicino alla data. Preparali come bozza oppure saltali e segnalameli nel report.
- 13/12 e 16/12 (ricette): testi non ancora approvati. Preparali come bozza, non programmarli.

## Report finale
Alla fine dammi una tabella con: data, ora, profilo, stato (programmato / bozza / saltato), numero di immagini caricate, eventuali problemi (musica non disponibile, fuso orario, errori di caricamento). Non dire che hai finito finché non hai verificato i post nel Pianificatore.
