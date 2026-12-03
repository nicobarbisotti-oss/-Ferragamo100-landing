# 100 anni, una notte · #Ferragamo100

**Sito online:** https://nicobarbisotti-oss.github.io/-Ferragamo100-landing/

Concept di landing page per un progetto accademico sulla campagna del centenario Ferragamo (1927 → 2027). Non è un sito ufficiale e non è affiliato a Salvatore Ferragamo S.p.A.: marchio e nomi appartengono ai rispettivi proprietari. Il form è dimostrativo e non invia i dati da nessuna parte. La pagina è esclusa dai motori di ricerca.

---

## Ferragamo 100 · Landing v2 (layout ispirato a un sito Alta Moda)

Layout, animazioni e interfaccia ricalcano la struttura di altamoda.dolcegabbana.com. Contenuti, testi, colore e marchio sono quelli di Ferragamo 100. Nessun file, testo o immagine di quel sito è stato copiato.

Per aprirla in locale: doppio clic su `index.html`.

## Sezioni
1. **Barra laterale sottile:** nome che scorre in verticale, menu a tutto schermo, IT/EN. Su telefono diventa una barra in alto.
2. **Apertura "21:00":** cifre giganti che salgono una dopo l'altra, sottotitolo "100 anni, una notte", #Ferragamo100, orologio con l'ora di Firenze.
3. **Tre capitoli a tutto schermo:** La Cena · 1927 → 2027 · La Capsule. Lo scroll è normale, i titoli sono giganti ed entrano animati.
4. **Racconto 1927 → 2027:** su desktop scorre in orizzontale mentre si scende, con foto che si muovono a velocità diverse, testo verticale gigante e cinque tappe archivio/2027 con "Prova questo modello".
5. **"Un solo istante":** il post collettivo delle 21:00, con i contenuti degli ospiti.
6. **Capsule "Visto alla Cena":** si scelgono fino a due pezzi.
7. **Reserve & Try / Early Access:** form CRM.
8. **FAQ e footer.**

## Foto e video
Si caricano da soli se esistono:
- **Foto:** `assets/img/` → `hero.jpg`, `cap-cena.jpg`, `cap-percorso.jpg`, `cap-capsule.jpg`, `archivio-firenze.jpg`, `float-1…5.jpg`, `archivio-1927/1937/1938/1947/1978.jpg`, `2027-<id>.jpg`, `<id>.jpg`, `reel-1…3.jpg`, `og.jpg`.
- **Video:** `assets/video/` → `hero.mp4`, `cena.mp4`, `percorso.mp4`, `capsule.mp4`, `reel-1…3.mp4`. Partono muti e in loop, anche su iPhone.

## Link per gli ospiti
`index.html?guest=HANDLE&utm_source=instagram&utm_medium=story&utm_campaign=ferragamo100&utm_content=HANDLE`

Parametri aggiuntivi: `&look=vara-100` preseleziona un modello, `&mode=early` apre l'Early Access, `&lang=en` la versione inglese.

## Da completare
- `CONFIG.endpoint` in `js/main.js`, cioè l'indirizzo del CRM.
- Nomi dei pezzi della capsule (`CONTENT`).
- Date storiche da far verificare all'Archivio Ferragamo.
- Codice ufficiale del rosso (`--red` in `css/tokens.css`).
- Link legali e P.IVA.

Font: DM Serif Display per i titoli (scelto per leggibilità) e Manrope per il testo, entrambi Google Fonts.

## Foto inserite (provvisorie, da Wikimedia Commons)
In `assets/img/` ci sono 26 foto con licenza libera: museo Ferragamo (la mostra "1927, il ritorno in Italia", le forme in legno, scarpe d'archivio 1923–1930, il sandalo per Judy Garland del 1938), Palazzo Spini Feroni e i suoi affreschi, Firenze di notte, via de' Tornabuoni e la Hollywood degli anni Venti. Autori e licenze sono in `assets/img/credits.json` e nel footer della pagina ("Crediti fotografici"). Le licenze CC BY e CC BY-SA chiedono di citare l'autore: se una foto resta nella versione finale, il credito deve restare.

Da sostituire con materiale dell'Archivio o dell'ufficio stampa:
- Tappe 1937 (zeppa in sughero), 1947 (Invisible) e 1978 (Vara): su Commons non ci sono foto libere di questi modelli, quindi per ora ci sono altre scarpe d'archivio.
- Capsule: le foto dei sei pezzi sono scarpe d'archivio, al posto degli scatti della capsule 2027 che ancora non esistono. Per il cappotto c'è un ritaglio della foto di una boutique Ferragamo.
- Foto e video della cena reale, da usare per apertura, capitoli e contenuti degli ospiti.
