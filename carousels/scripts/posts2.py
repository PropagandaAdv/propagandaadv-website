import json
P=json.load(open('content-stories.json'))
def cover(t,ph): return {"type":"coverPhoto","title":t,"photo":"assets/photos/%s.jpg"%ph}
def txt(k,t,t2=None,viz=None):
    d={"type":"text","kicker":k,"text":t}
    if t2: d["text2"]=t2
    if viz: d["viz"]=viz
    return d
def num(k,b,c,t2=None,viz=None,inline=False):
    d={"type":"number","kicker":k,"big":b,"cap":c}
    if t2: d["text2"]=t2
    if viz: d["viz"]=viz
    if inline: d["inline"]=True
    return d
def split(t1,t2): return {"type":"split","k1":"In parole semplici","t1":t1,"k2":"Per gli addetti ai lavori","t2":t2}
def tr(t,n,k="Da provare sul tuo sito",viz=None):
    d={"type":"try","kicker":k,"text":t,"note":n}
    if viz: d["viz"]=viz
    return d
def clo(c,s): return {"type":"closing","cta":c,"sub":s}
def pr(t): return {"type":"prompt","kicker":"Il prompt","prompt":t}
R=lambda items:{"kind":"rows","items":items}
posts=[]
def add(date,slug,tag,tagDate,slides,caption): posts.append({"date":date,"slug":slug,"tag":tag,"tagDate":tagDate,"slides":slides,"caption":caption})

# 09/12 ricetta homepage
add("2026-12-09","ricetta-homepage-5-secondi","Ricetta AI","n°2",[
 cover("Il tuo sito si fa capire in 5 secondi? Fallo verificare all'AI","homepage-5sec"),
 txt("Ingredienti","Un assistente AI · il testo della parte alta della homepage (titolo, sottotitolo, pulsante) · 15 minuti.","Difficoltà: facile."),
 txt("Passo 1","Copia solo il testo che si vede appena apri il sito, prima di scorrere.",viz={"kind":"serp","url":"tuosito.it","title":"Titolo + sottotitolo + pulsante","desc":"Solo quello che si vede subito, senza scorrere."}),
 txt("Passo 2","Incollalo con il prompt e chiedi all'AI cosa ha capito: cosa fai, per chi, perché sceglierti.",viz=R([["1","Cosa fai?"],["2","Per chi?"],["3","Perché sceglierti?"]])),
 txt("Passo 3","Se una delle tre risposte è sbagliata o vaga, chiedi 3 nuovi titoli e sottotitoli. Scegli il più chiaro."),
 pr("Fai finta di essere un potenziale cliente che vede questo sito per la prima volta e lo guarda per 5 secondi. Testo: [incolla titolo, sottotitolo e pulsante] Rispondi in una riga a ciascuna domanda: 1) Cosa fa questa azienda? 2) Per chi? 3) Perché dovrei sceglierla? 4) Cosa devo fare adesso? Poi proponi 3 alternative di titolo e sottotitolo più chiare."),
 txt("Il consiglio dello chef","Se l'AI non capisce cosa fai, probabilmente non lo capisce nemmeno un visitatore che ti vede per la prima volta."),
 clo("Salva la ricetta.","Vuoi che lo guardiamo noi? Scrivici \"HOMEPAGE\" in DM.")],
"Ricetta AI n°2: la prova dei 5 secondi per la homepage.\n\nCopia il testo che si vede appena apri il sito, incollalo in un assistente AI e chiedi cosa ha capito: cosa fai, per chi, perché sceglierti. Se una risposta è vaga, lo sarà anche per un visitatore.\n\nSalva la ricetta e provala oggi.\n\nVuoi che lo guardiamo noi? Scrivici HOMEPAGE in DM.\n\n#webdesign #homepage #ai #sitoweb #marketing")

# 10/12 news Search Console
add("2026-12-10","news-search-console-click-ai","News","1 dic 2026",[
 cover("Google ti fa finalmente vedere quanti click ti porta l'AI","google-ai-clicks"),
 txt("La notizia","Dal 1° dicembre 2026 Search Console mostra anche i click e il CTR che arrivano dalle risposte AI di Google.","Lo riporta TechCrunch, citando l'annuncio di Google."),
 num("Cosa si misura","2","funzioni AI di Google ora misurabili: AI Overviews e AI Mode.",viz=R([["Già","Impressioni"],["Nuovo","Click"],["Nuovo","Percentuale di click (CTR)"]])),
 num("Il contesto","73%","degli editori ha visto calare il traffico da Google in un anno.","Dal report \"The Future of Publishing 2026\", citato da TechCrunch."),
 txt("Cosa cambia","Per la prima volta puoi misurare quanto traffico ti porta l'AI di Google, invece di indovinarlo.",viz={"kind":"pair","items":[{"n":"Impressioni","s":"Quante volte compari"},{"n":"Click e CTR","s":"Quante persone entrano","best":True}]}),
 split("Google ti dice quante volte il tuo sito compare nelle risposte AI e quante persone ci cliccano davvero.","In Search Console i dati di AI Overviews e AI Mode includono click, CTR e impressioni. I Query Groups raggruppano gli argomenti per cui compari nei risultati AI."),
 tr("Apri Search Console e guarda i click che arrivano dalle funzioni AI. Segna il numero di oggi: è il tuo punto di partenza.","Fonte: TechCrunch, 1 dicembre 2026 (Sarah Perez). I dati sul calo di traffico sono citati dal report di settore indicato nell'articolo."),
 clo("Salva il post e controlla i tuoi click AI.","Vuoi leggere i dati insieme? Scrivici \"AI\" in DM.")],
"Google ha dato una novità che aspettavamo: in Search Console ora si vedono anche click e CTR che arrivano da AI Overviews e AI Mode, insieme alle impressioni.\n\nIl 1° dicembre 2026 TechCrunch ha riportato l'annuncio. Significa poter misurare, e non più indovinare, quanto traffico porta l'AI di Google al tuo sito.\n\nApri Search Console e segna il numero di oggi.\n\nVuoi leggere i dati insieme? Scrivici AI in DM.\n\nFonte: TechCrunch, 1/12/2026.\n\n#seo #googlesearchconsole #ai #webdesign #news")

# 11/12 flop Digg
add("2026-12-11","flop-digg-v4","Flop","2010",[
 cover("Il restyling che ha fatto scappare gli utenti di Digg in pochi giorni","digg"),
 txt("Il contesto","Il 25 agosto 2010 Digg lancia la versione 4, ricostruita da zero.","Spariscono funzioni amate dagli utenti.",viz=R([["✕","Bury (voto negativo)"],["✕","Preferiti"],["✕","Invii degli amici"],["✕","Pagine \"upcoming\""]])),
 txt("La rivolta","Il 30 agosto gli utenti dichiarano il \"quit Digg day\".","Riempiono la home di link presi da Reddit."),
 num("Il crollo","-26%","di visite dagli Stati Uniti da fine agosto 2010, secondo Hitwise.","Nel Regno Unito il calo era del 34%.",viz={"kind":"bars","items":[{"v":"-26%","l":"Stati Uniti","h":0.76},{"v":"-34%","l":"Regno Unito","h":1,"best":True}]}),
 num("Il prezzo","500mila $","per il marchio e il sito, venduti a Betaworks nel luglio 2012.","Al picco: oltre 40 milioni di visitatori unici al mese (Hitwise).",viz=R([["Ago 2010","Digg v4"],["Set 2010","Visite USA -26%"],["Lug 2012","Vendita a Betaworks"]])),
 split("Cambiare tutto insieme, senza ascoltare chi usa il sito ogni giorno, è un rischio enorme. Le persone amano le abitudini.","Il rilancio ha spostato il backend da MySQL a Cassandra ed è partito instabile: bug e errori in tutto il sito per settimane."),
 tr("Prima di rifare il sito, cambia un pezzo alla volta e misura cosa succede.","Fonti: Wikipedia (Digg); Computerworld, 28 settembre 2010 (dati Hitwise). Le stime di traffico variano a seconda della fonte.",viz=R([["1","Cambia una cosa"],["2","Misura per due settimane"],["3","Poi decidi"]])),
 clo("Salva il post prima del tuo prossimo restyling.","Vuoi un parere prima di rifare il sito? Scrivici \"RESTYLING\" in DM.")],
"Nell'agosto 2010 Digg ha rifatto tutto da zero. Pochi giorni dopo gli utenti hanno dichiarato il \"quit Digg day\".\n\nSecondo Hitwise (citato da Computerworld) le visite dagli Stati Uniti sono calate del 26% da fine agosto, quelle dal Regno Unito del 34%. Nel 2012 il sito è stato venduto a pezzi.\n\nLezione: un restyling si fa a piccoli passi e si misura.\n\nVuoi un parere prima di rifare il tuo sito? Scrivici RESTYLING in DM.\n\nFonti: Wikipedia, Computerworld (28/9/2010). Le stime di traffico variano tra fonti.\n\n#webdesign #ux #restyling #casestudy #sitoweb")

# 12/12 booking
add("2026-12-12","sapevi-booking-test","Lo sapevi?","Booking.com",[
 cover("Booking.com ha più di 1.000 test attivi in contemporanea","booking"),
 txt("Il dato","Nel paper \"Democratizing online controlled experiments at Booking.com\", il team scrive che tutti i reparti gestiscono più di mille esperimenti in contemporanea.","Autori: Kaufman, Pitchforth e Vermeer."),
 num("In numeri","1.000+","esperimenti in contemporanea sullo stesso sito.","Lavorano così da più di dieci anni.",viz={"kind":"dots","n":60,"hl":13}),
 txt("Chi li lancia","Non solo i product manager: per il paper, chiunque in azienda può proporre ipotesi e lanciare esperimenti.",viz={"kind":"pair","items":[{"n":"Pochi esperti","s":"Test lenti","lose":True},{"n":"Tutti i reparti","s":"Test continui","best":True}]}),
 txt("La regola","Prima di partire, chi lancia un test deve dichiarare obiettivo, metriche e cambiamento atteso.","Così si evita di leggere i numeri a posteriori come fa comodo.",viz=R([["1","Obiettivo"],["2","Metriche"],["3","Cambiamento atteso"]])),
 split("Un sito non si migliora con le opinioni: si migliora provando, in piccolo, e guardando cosa fanno le persone.","Registro interno di tutti gli esperimenti passati, ipotesi dichiarate in anticipo e due pipeline di monitoraggio: una quasi in tempo reale, una giornaliera."),
 tr("Parti con un solo test: due titoli o due pulsanti sulla pagina più visitata. Scegli solo quando hai abbastanza visite.","Fonte: Kaufman, Pitchforth, Vermeer, \"Democratizing online controlled experiments at Booking.com\".",viz={"kind":"pair","items":[{"n":"A","s":"Invia"},{"n":"B","s":"Ricevi il preventivo"}]}),
 clo("Salva il post e fai partire il tuo primo test.","Vuoi un aiuto a impostarlo? Scrivici \"TEST\" in DM.")],
"Lo sapevi? Nel loro paper, i team di Booking.com scrivono che tutti i reparti gestiscono più di mille esperimenti in contemporanea e che lavorano così da più di dieci anni.\n\nIl segreto non è un genio del design: è provare, in piccolo, e guardare cosa fanno le persone.\n\nParti da un solo test sulla tua pagina più visitata.\n\nVuoi un aiuto a impostarlo? Scrivici TEST in DM.\n\nFonte: Kaufman, Pitchforth, Vermeer, \"Democratizing online controlled experiments at Booking.com\".\n\n#abtest #webdesign #ux #marketing #booking")

# 13/12 ricetta meta
add("2026-12-13","ricetta-meta-title-description","Ricetta AI","20 minuti",[
 cover("Titoli e descrizioni su Google: riscrivili in 20 minuti con l'AI","meta"),
 txt("Ingredienti","Un assistente AI · l'elenco delle pagine con titolo e descrizione attuali · cosa vendi e dove.","Tempo: 20 min. Difficoltà: facile."),
 txt("Passo 1","Fai l'elenco delle pagine principali con il titolo e la descrizione che hanno oggi.",viz={"kind":"serp","url":"tuosito.it › servizi","title":"Il titolo della pagina","desc":"La descrizione che appare sotto il titolo su Google."}),
 txt("Passo 2","Incolla l'elenco con il prompt e chiedi titoli di circa 60 caratteri e descrizioni di circa 155.",viz=R([["Titolo","circa 60 caratteri"],["Descrizione","circa 155 caratteri"]])),
 txt("Passo 3","Controlla che ogni titolo sia diverso, dica cosa offri e dove, poi copia i nuovi testi nel sito."),
 pr("Sei un esperto di SEO. Azienda: [nome, cosa vendiamo, zona]. Ecco le pagine con titolo e descrizione attuali: [elenco]. Per ogni pagina scrivi un nuovo titolo di circa 60 caratteri e una descrizione di circa 155 caratteri. Il titolo deve dire cosa offriamo e dove. La descrizione deve spiegare il vantaggio e finire con un invito all'azione. Ogni titolo deve essere diverso dagli altri. Non inventare servizi che non offriamo."),
 txt("Il consiglio dello chef","Scrivi per la persona che cerca, non per Google: il titolo deve far capire in una riga cosa trova cliccando."),
 clo("Salva la ricetta e rinnova i titoli oggi.","Vuoi che guardiamo i titoli del tuo sito? Scrivici \"TITOLI\" in DM.")],
"Ricetta AI: titoli e descrizioni su Google riscritti in 20 minuti.\n\nElenca le pagine principali, incolla titolo e descrizione attuali in un assistente AI e chiedi nuove versioni: titolo di circa 60 caratteri, descrizione di circa 155, ognuna diversa dalle altre.\n\nSalva la ricetta e provala oggi.\n\nVuoi che guardiamo i titoli del tuo sito? Scrivici TITOLI in DM.\n\n#seo #metatitle #ai #sitoweb #marketing")

# 14/12 news core update
add("2026-12-14","news-google-core-update-dicembre","News","Dic 2026",[
 cover("Google ha già annunciato un altro aggiornamento: il tuo sito è pronto?","core-update"),
 txt("La notizia","Il 24 novembre 2026 Google ha chiuso il core update di novembre. Lo stesso giorno ha annunciato quello di dicembre.",viz=R([["10 nov","Parte il core update di novembre"],["24 nov","Completato. Annunciato quello di dicembre"],["Dicembre","Data non ancora comunicata"]])),
 num("Quanto dura","14","giorni: il rollout di novembre, dal 10 al 24.","Per dicembre Google non ha dato né una data né una durata."),
 txt("Cosa dice Google","L'aggiornamento di dicembre punta a capire e ordinare meglio i contenuti rilevanti, anche per domande lunghe e complesse.","Include risultati più personalizzati per chi ha la personalizzazione attiva."),
 txt("Una cosa insolita","Di solito Google annuncia i core update il giorno in cui partono, non prima.","Stavolta ha detto solo che arriverà \"in dicembre 2026\"."),
 split("Se le posizioni del tuo sito si muovono, non cambiare tutto di corsa. Aspetta la fine dell'aggiornamento e poi confronta.","Le linee guida di Google sui core update consigliano di aspettare una settimana dopo la fine del rollout e di confrontare con la settimana prima dell'inizio."),
 tr("Oggi segna posizioni e click delle 10 pagine principali da Search Console. Sarà il tuo punto di confronto.","Fonti: Google Search Status Dashboard (24 nov 2026), Search Engine Journal, Search Engine Roundtable. Al 7 dicembre 2026 l'aggiornamento non era ancora partito.",k="Da fare oggi"),
 clo("Salva il post e fotografa il tuo sito prima dell'update.","Vuoi un check prima di dicembre? Scrivici \"UPDATE\" in DM.")],
"Google ha chiuso il core update di novembre il 24 novembre e ha subito annunciato quello di dicembre, senza dare una data.\n\nNon cambiare tutto di corsa se le posizioni si muovono: segna oggi posizioni e click delle pagine principali, aspetta la fine del rollout e poi confronta.\n\nVuoi un check prima dell'update? Scrivici UPDATE in DM.\n\nFonti: Google Search Status Dashboard (24/11/2026), Search Engine Journal, Search Engine Roundtable. Controlla lo stato dell'update prima di pubblicare.\n\n#seo #google #coreupdate #webdesign #news")

# 15/12 vodafone
add("2026-12-15","case-vodafone-velocita","Case study","web.dev",[
 cover("Un sito più veloce del 31% ha fatto vendere l'8% in più a Vodafone","vodafone-speed"),
 txt("Il test","Vodafone ha messo a confronto due versioni identiche di una landing page. Una era ottimizzata per la velocità.","Metà del traffico a pagamento vedeva la A, metà la B.",viz={"kind":"pair","items":[{"n":"A","s":"Ottimizzata","best":True},{"n":"B","s":"Originale"}]}),
 num("La velocità","31%","di miglioramento dell'LCP, il tempo in cui compare il contenuto principale.","Da 8,3 a 5,7 secondi.",viz={"kind":"bars","items":[{"v":"8,3 s","l":"Versione B","h":1},{"v":"5,7 s","l":"Versione A","h":0.69,"best":True}]}),
 num("Il risultato","+8%","di vendite totali con la versione veloce.","Più 15% di lead sulle visite e più 11% di carrelli sulle visite.",viz=R([["+8%","Vendite totali"],["+15%","Lead per visita"],["+11%","Carrelli per visita"]])),
 txt("Cosa hanno fatto","Più rendering sul server e meno JavaScript che blocca la pagina.","Immagini ridimensionate e ottimizzate, in particolare l'immagine principale."),
 split("Un sito lento fa perdere clienti prima ancora che leggano. Farlo più veloce costa meno che comprare più traffico.","Test A/B su landing page con traffico da canali a pagamento, split 50/50, circa 34.000 visite al giorno per versione. LCP misurato con PerformanceObserver su sessioni reali."),
 tr("Misura la velocità della tua pagina principale e correggi per prima l'immagine più grande: spesso è lei a rallentare tutto.","Fonte: web.dev, caso di studio Vodafone, 17 marzo 2021. I valori assoluti di vendita non sono pubblicati."),
 clo("Salva il post e misura la velocità del tuo sito.","Vuoi un controllo veloce? Scrivici \"VELOCITÀ\" in DM.")],
"Vodafone ha messo a confronto due versioni della stessa landing page: una più veloce del 31% (LCP da 8,3 a 5,7 secondi). Risultato: più 8% di vendite totali, più 15% di lead per visita, più 11% di carrelli per visita.\n\nIl test era A/B con traffico a pagamento diviso 50 e 50.\n\nQuanto è veloce il tuo sito? Vuoi un controllo veloce? Scrivici VELOCITÀ in DM.\n\nFonte: web.dev, caso di studio Vodafone (17/3/2021).\n\n#performance #corewebvitals #webdesign #casestudy #ecommerce")

# 16/12 ricetta chatgpt
add("2026-12-16","ricetta-chatgpt-ti-cita","Ricetta AI","10 minuti",[
 cover("Il tuo sito lo cita ChatGPT? Scoprilo in 10 minuti","chatgpt-cita"),
 txt("Ingredienti","Un assistente AI con ricerca web · il nome della tua azienda · 3 domande che farebbe un cliente.","Tempo: 10 min. Difficoltà: facile."),
 txt("Passo 1","Scrivi 3 domande vere che un cliente farebbe, senza nominare la tua azienda.",viz=R([["1","Chi mi consigli per [servizio] a [zona]?"],["2","Quanto costa [servizio]?"],["3","Come scelgo [servizio]?"]])),
 txt("Passo 2","Falle all'AI una alla volta. Segna se la tua azienda compare e quali siti vengono citati.",viz={"kind":"pair","items":[{"n":"Compari","s":"Segnalo","best":True},{"n":"Non compari","s":"Cerca perché","lose":True}]}),
 txt("Passo 3","Guarda le pagine citate dai concorrenti: cosa spiegano che il tuo sito non dice? Aggiungi quella risposta in una pagina."),
 pr("Cerca sul web e rispondi a queste 3 domande come se fossi un cliente: 1) [domanda] 2) [domanda] 3) [domanda]. Per ogni risposta elenca le aziende e i siti che citi. Poi dimmi se [nome azienda] compare e, se non compare, quali informazioni mancano per essere consigliata."),
 txt("Il consiglio dello chef","I risultati cambiano da un giorno all'altro e da un assistente all'altro. Ripeti la prova ogni mese e annota cosa cambia."),
 clo("Salva la ricetta e fai la prova oggi.","Vuoi che la facciamo noi? Scrivici \"CITATO\" in DM.")],
"Ricetta AI: il tuo sito lo cita ChatGPT?\n\nFai all'AI tre domande vere che farebbe un cliente, senza nominare la tua azienda. Segna se compari e quali siti vengono citati. Poi guarda cosa spiegano quelle pagine che il tuo sito non dice.\n\nSalva la ricetta e fai la prova oggi. Ripetila ogni mese.\n\nVuoi che la facciamo noi? Scrivici CITATO in DM.\n\n#ai #chatgpt #seo #sitoweb #marketing")

# 17/12 miles
add("2026-12-17","news-automattic-miles","News","2 dic 2026",[
 cover("L'azienda di WordPress.com ha comprato un'AI che ridisegna i siti","miles-wordpress"),
 txt("La notizia","Il 2 dicembre 2026 Automattic ha annunciato l'acquisizione di Miles, un agente AI per progettare siti WordPress.","Il fondatore, Andy Peatling, torna in Automattic."),
 txt("Cosa fa","Crea un sito nuovo o ridisegna uno esistente e lo consegna come tema a blocchi modificabile.","Funziona nel browser dentro wp-admin o insieme ad agenti di codice come Claude Code, Codex e Cursor.",viz=R([["1","Un testo o un sito esistente"],["2","Brief e proposte di layout"],["3","Tema a blocchi WordPress"]])),
 num("I clienti","90","giorni gratis per i clienti Miles a pagamento, più un anno di WordPress.com Business."),
 txt("Il retroscena","Prezzo e condizioni dell'accordo non sono stati resi noti.","TechCrunch lo inquadra in un periodo di cambi ai vertici e licenziamenti in Automattic."),
 split("Un'AI può partire da un testo o da un sito che hai già e proporre un nuovo design. Il risultato resta modificabile da chi gestisce il sito.","Secondo TechCrunch, l'input può essere un prompt, un sito esistente o un documento. L'output è un tema a blocchi WordPress nativo."),
 tr("Se hai un sito WordPress, fai una copia di test e chiedi a un'AI una nuova home. Confrontala con quella attuale prima di decidere.","Fonti: Automattic (2 dicembre 2026); TechCrunch, 3 dicembre 2026 (Ivan Mehta)."),
 clo("Salva il post e tieni d'occhio l'AI per WordPress.","Hai un sito WordPress da rifare? Scrivici \"WORDPRESS\" in DM.")],
"Il 2 dicembre 2026 Automattic ha annunciato l'acquisto di Miles, un agente AI che crea o ridisegna siti WordPress e li consegna come tema a blocchi modificabile.\n\nCondizioni dell'accordo non rese note. I clienti Miles a pagamento hanno 90 giorni gratis più un anno di WordPress.com Business.\n\nHai un sito WordPress da rifare? Scrivici WORDPRESS in DM.\n\nFonti: Automattic (2/12/2026), TechCrunch (3/12/2026).\n\n#wordpress #ai #webdesign #news #sitoweb")

# 18/12 healthcare
add("2026-12-18","flop-healthcare-gov","Flop","2013",[
 cover("Il sito sanitario degli USA fu lanciato senza verificare che funzionasse","healthcare"),
 txt("Il lancio","Il 1° ottobre 2013 viene lanciato HealthCare.gov, il sito per iscriversi all'assicurazione sanitaria negli Stati Uniti.","Gli utenti trovano subito lunghe attese ed errori."),
 num("I test","1.100","utenti in contemporanea: il limite oltre cui il sito rallentava troppo nei test del giorno prima.","Poi ne arrivarono 250.000, contro i 50-60.000 previsti, secondo il CTO Todd Park.",viz=R([["1.100","Limite nei test"],["60.000","Previsti"],["250.000","Arrivati"]])),
 txt("Cosa dice GAO","L'ente di controllo americano GAO scrive che il sito fu lanciato senza la verifica dei requisiti di prestazione.","La valutazione di prontezza fu spostata da marzo a settembre 2013.",viz=R([["Marzo","Verifica prevista"],["Settembre","Verifica spostata"],["1° ottobre","Lancio"]])),
 num("Il budget","292 mln","di dollari: il budget del contratto principale con CGI, cresciuto da 93,7 milioni prima del lancio.","I costi totali sono stimati in modo diverso da fonte a fonte."),
 split("Un sito non è finito quando arriva la data stabilita: è finito quando regge il traffico vero. Provare prima costa meno che scusarsi dopo.","Mancarono test di carico prima del lancio e i requisiti di prestazione non furono verificati. GAO segnala anche la mancanza di una strategia di acquisizione richiesta."),
 tr("Prima di una campagna o di un lancio, simula il picco: quante persone può reggere il tuo sito in contemporanea?","Fonti: GAO-14-694 (30 luglio 2014); Wikipedia, HealthCare.gov. Le stime sui costi totali variano tra fonti."),
 clo("Salva il post prima del tuo prossimo lancio.","Vuoi un test di carico sul tuo sito? Scrivici \"LANCIO\" in DM.")],
"Il 1° ottobre 2013 gli Stati Uniti lanciano HealthCare.gov. I test del giorno prima avevano mostrato che il sito rallentava troppo già con 1.100 utenti in contemporanea. Poi ne arrivarono 250.000.\n\nPer l'ente di controllo GAO il sito fu lanciato senza la verifica dei requisiti di prestazione.\n\nPrima di una campagna o di un lancio: simula il picco.\n\nVuoi un test di carico sul tuo sito? Scrivici LANCIO in DM.\n\nFonti: GAO-14-694 (2014), Wikipedia. Le stime sui costi variano tra fonti.\n\n#webdevelopment #performance #casestudy #sitoweb #ux")

# 19/12 govuk
add("2026-12-19","case-govuk-1882-siti","Case study","GOV.UK",[
 cover("Il governo britannico ha sostituito 1.882 siti con uno solo","govuk"),
 txt("Il problema","Nel 2011 il governo britannico gestiva quasi 2.000 siti di ministeri e agenzie.","Secondo Public Digital, il Government Digital Service ha iniziato sostituendone 1.882 con GOV.UK.",viz={"kind":"pair","items":[{"n":"1.882 siti","s":"Prima","lose":True},{"n":"1 sito","s":"GOV.UK","best":True}]}),
 num("Il costo","<30%","del costo annuo di ciò che sostituiva, secondo Public Digital.","Il dato è dell'agenzia: non indica metodo né anno.",viz={"kind":"bars","items":[{"v":"100%","l":"Siti sostituiti","h":1},{"v":"<30%","l":"GOV.UK","h":0.3,"best":True}]}),
 num("I risparmi","£1,7 mld","di risparmi dichiarati dal governo nel 2014/15 grazie alla trasformazione digitale.","Dal blog GDS: oltre 600 milioni attribuiti a GDS, 61,5 a GOV.UK."),
 txt("Il tempo","Secondo Public Digital, GOV.UK era online entro un anno dall'inizio dei lavori di GDS.","Un solo sito, un solo posto dove cercare."),
 split("Meno siti, ma fatti meglio: chi cerca un servizio non deve sapere quale ufficio se ne occupa. Trova tutto in un posto.","Consolidamento di molti siti in un'unica piattaforma: un solo punto di manutenzione e meno costi di gestione."),
 tr("Elenca tutte le pagine e i sotto-siti che hai. Per ognuno chiediti: serve ancora a qualcuno? Se no, unisci o elimina.","Fonti: Public Digital (storia cliente GDS); blog GDS, 23 ottobre 2015. I dati sui costi sono dichiarati da chi li pubblica."),
 clo("Salva il post e fai pulizia nel tuo sito.","Vuoi un audit del tuo sito? Scrivici \"AUDIT\" in DM.")],
"Nel 2011 il governo britannico aveva quasi 2.000 siti. Secondo Public Digital, il Government Digital Service ha iniziato sostituendone 1.882 con GOV.UK, a meno del 30% del costo annuo di ciò che sostituiva.\n\nI dati sui costi sono dichiarati dall'agenzia e da GDS, non verificati in modo indipendente.\n\nLezione: meno siti, fatti meglio. Elenca le tue pagine e chiediti quali servono ancora.\n\nVuoi un audit del tuo sito? Scrivici AUDIT in DM.\n\nFonti: Public Digital, blog GDS (23/10/2015).\n\n#webdesign #ux #govuk #casestudy #sitoweb")

# 20/12 ricetta modulo
add("2026-12-20","ricetta-modulo-contatti","Ricetta AI","n°11",[
 cover("Il tuo modulo contatti spaventa? Rendilo più corto e più invitante con l'AI.","modulo"),
 txt("Ingredienti","Un assistente AI · l'elenco dei campi del tuo modulo · il testo sopra e il pulsante.","Tempo: 15 min. Difficoltà: facile."),
 txt("Passo 1","Scrivi tutti i campi del modulo e per ognuno a cosa ti serve davvero.",viz={"kind":"form","items":["Nome","Email","Telefono","Messaggio"],"btn":"Invia"}),
 txt("Passo 2","Con il prompt chiedi quali campi togliere, quali rendere facoltativi e come riscrivere titolo e pulsante.",viz={"kind":"pair","items":[{"n":"Togli","s":"Campi inutili","lose":True},{"n":"Facoltativi","s":"Campi utili ma non urgenti","best":True}]}),
 txt("Passo 3","Applica le modifiche e aggiungi sotto il pulsante cosa succede dopo l'invio (es. \"Ti rispondiamo entro 24 ore\")."),
 pr("Questo è il modulo contatti del mio sito [settore]. Campi e a cosa servono: [...]. Testo sopra il modulo: [...]. Pulsante: [...]. Dimmi quali campi togliere o rendere facoltativi per avere più richieste, spiegando perché in una riga. Poi riscrivi titolo, sottotitolo, pulsante e la frase su cosa succede dopo l'invio. Dammi 3 versioni."),
 txt("Il consiglio dello chef","\"Invia\" non dice niente. \"Ricevi il preventivo\" dice cosa ottieni.",viz={"kind":"pair","items":[{"n":"A","s":"Invia"},{"n":"B","s":"Ricevi il preventivo","best":True}]}),
 clo("Salva la ricetta.","Vuoi un parere sul tuo modulo? Scrivici \"MODULO\" in DM.")],
"Ricetta AI n°11: il modulo contatti che fa compilare.\n\nScrivi tutti i campi e a cosa servono davvero. Poi chiedi all'AI quali togliere, quali rendere facoltativi e come riscrivere titolo e pulsante. Aggiungi sotto il pulsante cosa succede dopo l'invio.\n\n\"Invia\" non dice niente. \"Ricevi il preventivo\" dice cosa ottieni.\n\nVuoi un parere sul tuo modulo? Scrivici MODULO in DM.\n\n#webdesign #ux #conversioni #ai #sitoweb")

# 21/12 ai overviews links
add("2026-12-21","news-link-ai-overviews-piu-in-basso","News","Nov 2026",[
 cover("Nelle risposte AI di Google i link finiscono sempre più in basso","ai-overviews-links"),
 txt("Il dato","Secondo Peec AI (David Konitzny), tra il 21 settembre e il 20 novembre 2026 i link nelle AI Overviews di Google sono scesi.","Lo riporta Search Engine Roundtable, 24 novembre 2026."),
 num("Quanto","51,8%","delle AI Overviews aveva il primo link nel primo terzo della risposta, il 20 novembre.","Il 21 settembre erano il 76,8%.",viz={"kind":"bars","items":[{"v":"76,8%","l":"21 settembre","h":1},{"v":"51,8%","l":"20 novembre","h":0.67,"best":True}]}),
 txt("Attenzione","Nell'articolo non c'è nessun commento di Google.","Il dato è di una società terza: è una misura esterna, non una decisione dichiarata."),
 txt("Perché conta","Se il link sta più in basso, è più facile che meno persone lo vedano.","Intanto il 73% degli editori ha visto calare il traffico da Google in un anno (The Future of Publishing 2026).",viz={"kind":"aibox","link":"tuosito.it"}),
 split("Essere citati nella risposta AI conta, ma conta anche dove compare il tuo link. Misurare il traffico vero è l'unico modo per capirlo.","La metrica: quota di AI Overviews con il primo link inline nel primo terzo della risposta. Dato di Peec AI, pubblicato su LinkedIn e X da Konitzny."),
 tr("In Search Console guarda i click da AI Overviews e AI Mode (novità del 1° dicembre) e confrontali con le impressioni.","Fonti: Search Engine Roundtable, 24 novembre 2026 (dati Peec AI); TechCrunch, 1 dicembre 2026.",k="Da fare questa settimana"),
 clo("Salva il post e controlla i click che arrivano dall'AI.","Vuoi leggere i dati con noi? Scrivici \"CLICK\" in DM.")],
"Secondo Peec AI, il 21 settembre il 76,8% delle AI Overviews di Google aveva il primo link nel primo terzo della risposta. Il 20 novembre era il 51,8%.\n\nÈ un dato di una società terza, riportato da Search Engine Roundtable: Google non ha commentato.\n\nControlla in Search Console i click che arrivano da AI Overviews e AI Mode.\n\nVuoi leggere i dati con noi? Scrivici CLICK in DM.\n\nFonti: Search Engine Roundtable (24/11/2026), TechCrunch (1/12/2026).\n\n#seo #ai #google #news #webdesign")

done={p['slug'] for p in P['posts']}
P['posts']+= [p for p in posts if p['slug'] not in done]
json.dump(P,open('content-stories.json','w'),ensure_ascii=False,indent=2)
print(len(P['posts']))
