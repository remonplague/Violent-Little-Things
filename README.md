# Violent Little Things

Skin e script del forum **Violent Little Things** (violentlittlethings.forumfree.it), un GDR play by forum
ambientato nel mondo della saga dell'Empyreo (Fourth Wing): Navarre nel **626-627 dopo l'Unificazione**, alla
vigilia della ribellione di Tyrrendor. Solo personaggi originali; le casate nobili della saga si possono usare
per personaggi nuovi. Si seguono, piu' o meno, i grandi eventi del canone. Si gioca **senza dadi**.

Il motore (barra in alto, pannelli, piu' personaggi per account con "Chi scrive?", Tocca a te, calendario
delle giocate, registro dei personaggi, profilo, la tagboard come chat) deriva dai forum precedenti di Skylark;
identita' grafica, barra, homepage, scheda e dettagli sono nuovi.

## File

| File | Cosa contiene | Dove viene caricato |
|---|---|---|
| `vlt-boot.js` | Avvio: dati salvati, tema, ingresso riservato (il Parapetto sopra la gola) | Riquadro "in cima", per primo |
| `vlt.css` | Tutta la grafica del forum (Ombra e Fulmine), homepage compresa | Riquadro "in cima" |
| `vlt.js` | Tutti gli script | Riquadro "in cima" |
| `forumfree/` | Il codice da incollare nei riquadri di ForumFree e in "Colori e stili" | — |

`forumfree/colori-e-stili.css` e' una base di emergenza: vale solo se i file di GitHub non arrivano e
nelle pagine di errore, dove ForumFree non carica i riquadri HTML.

## L'identita'

- **L'Ombra** (notte, predefinita): onice, pietra di Basgiath, squame appena visibili, e una sola luce viva:
  la brace. **Il Fulmine** (giorno): pietra chiara, inchiostro e ferro battuto. Il pulsante a rombo con il
  fulmine cambia tema: verso il chiaro con un lampo, verso lo scuro con l'ombra che cala.
- La barra in alto e' un'**ala spiegata**: il bordo e' smerlato come la membrana tra le dita, con un filo di
  brace; al centro, nel medaglione, l'**occhio del drago** segue il cursore e ogni tanto sbatte la palpebra.
- I gruppi di sezioni sono **insegne delle Ali** (il numero in un rombo di ferro rovente, due ali attorno al
  nome); le sezioni hanno gli angoli tagliati, le foto in bianco e nero che si scaldano al passaggio e una
  lama di brace sotto la foto.
- I ritratti sono **lastre con gli angoli tagliati**, con la cornice nel colore dello schieramento.
- Caratteri: Grenze Gotisch (titoli), Crimson Pro (testo e racconto), Barlow Condensed (etichette),
  IBM Plex Mono (timbri e date).
- Foto da Unsplash; montagne, Cittadella, draghi in volo, ali, occhio e simboli sono disegnati in codice.

## La homepage

Le vette di Basgiath nella notte, con la Cittadella sullo sperone, il Parapetto sulla gola (due cadetti lo
attraversano), le braci che salgono e due draghi lontani. Il **Bollettino**: la data di gioco, il periodo
dell'anno a Basgiath, quanti giorni mancano alla Coscrizione (15 luglio) e al Guanto e alla Presentazione
(29 settembre), il cielo sopra Basgiath (Open-Meteo, senza chiavi) e le **condizioni di volo**.
Sotto: **lo stato della ribellione** (cinque fasi, si cambia con `data-vlt-phase` nel riquadro homepage, da 1
a 5) e **il Collegio** (quanti personaggi per quadrante). Poi gli ordini del Comando, le ultime attivita',
**l'appello** (chi e' online), il Comando e le **nuove reclute**.

La data di gioco e' quella di oggi, 1400 anni fa (`data-vlt-years="1400"`): nel 2027 e' il 627 d.U.

## Le schede

Una scheda e' il primo messaggio di una discussione in Schede approvate (o in revisione), con righe
`Campo: valore`. Campi letti: Nome, Ritratto, Volto, Soprannome, Eta', Provincia, Casata, Ruolo, Quadrante
(o Schieramento), Grado, Anno, Ala, Sezione, Squadra, Drago (o Grifone), Razza, Firma, Arma, Divinita',
Paura, Giuramento, Addestramento, Debolezze, Citazione, Moodboard, Interpretato da.
Parti del racconto (in grassetto): Aspetto, Carattere, Storia, Il legame, Segreti, Legami.

L'occhio del drago prende il colore dalla razza (rosso, verde, blu, marrone, arancione, nero, oro).
Gli schieramenti stanno in `vlt.js` (blocco `VILL`: i quattro quadranti, Esercito, Corte, Poromiel, Civili);
le sezioni in `WG_CONFIG.sections`. Ogni account puo' avere fino a **6 personaggi** (`pgLimit`).

## Aggiornare

I file arrivano al forum tramite jsDelivr con il codice di un commit fisso (per esempio `@1a2b3c...`).
Una modifica qui diventa visibile sul forum solo quando si scrive il codice del nuovo commit nel riquadro
"in cima" di ForumFree (quattro volte).

## Regole

- Solo codice: niente immagini o file pesanti in questo progetto.
- Niente password, chiavi o dati privati: il progetto e' pubblico.
- Le pubblicita' e i crediti di ForumFree non vengono toccati.
- Niente loghi o illustrazioni ufficiali della saga: simboli, ali e draghi sono disegni originali.
- Nessun testo dei libri copiato: tutto e' scritto con parole nostre.
- Foto da Unsplash (licenza Unsplash).

Codice di Skylark. Tutti i diritti riservati.
