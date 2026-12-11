# Breakout – HTML5 Canvas

Treći projekt iz kolegija Web 2: pojednostavljena arkadna igra Breakout izrađena u HTML5 Canvasu, bez vanjskih biblioteka.

## Datoteke

| Datoteka | Sadržaj |
|---|---|
| `index.html` | HTML5 stranica s Canvas elementom (800 × 600) |
| `style.css` | izgled stranice: crna pozadina Canvasa, bijeli rub od 5 px, centriranje |
| `game.js` | cijela logika igre (crtanje, kretanje, sudari, bodovi, localStorage) |

## Pokretanje

**Online:** https://web2-lab3-breakout-pzij.onrender.com/

**Lokalno:** otvoriti `index.html` u web pregledniku (Chrome, Firefox, Safari).

## Upravljanje

| Tipka | Akcija |
|---|---|
| `SPACE` | pokretanje igre (i nove igre nakon kraja) |
| `←` / `→` | pomicanje palice lijevo / desno |

## Implementirane funkcionalnosti

- Canvas fiksne veličine (800 × 600), ne mijenja se s veličinom prozora
- crna pozadina Canvasa i bijeli rub širine 5 px
- početni ekran: „BREAKOUT” (bijelo, bold, Verdana/Helvetica 36 px) centrirano, a 10 px ispod „Press SPACE to begin” (bijelo, bold italic, 18 px)
- igra počinje pritiskom razmaknice
- 50 cigli u 5 redova i 10 stupaca, sa zadanim RGB bojama redova (smeđa, crvena, ružičasta, zelena, žuta)
- loptica se generira na središtu palice i kreće nasumično lijevo-gore ili desno-gore pod kutem od 45°
- upravljanje palicom tipkovnicom (strelice lijevo/desno), palica ne izlazi iz Canvasa
- cigle, palica i loptica crtaju se Canvas API-jem (bez slika) i imaju sjenčanje ruba (3D efekt)
- loptica je svijetlosivi kvadrat, palica svijetlosivi pravokutnik (100 × 15 px)
- broj cigli i početna brzina loptice zapisani su kao simboličke konstante (`BRICK_COUNT`, `BALL_SPEED`)
- detekcija sudara u svakom koraku animacije: s rubovima Canvasa, palicom i ciglama
- pogođena cigla nestaje, a igrač dobiva 1 bod
- loptica mijenja smjer pri udaru o palicu, cigle i rubove; pri udaru u kut cigle mijenja se i brzina (ubrzanje s gornjom granicom)
- kad loptica izađe kroz donji rub, prikazuje se „GAME OVER” (žuto, bold, Verdana/Helvetica 40 px) na sredini Canvasa
- kad su sve cigle razbijene, prikazuje se poruka o pobjedi na isti način
- trenutni bodovi prikazuju se u gornjem lijevom kutu, a najbolji rezultat u gornjem desnom kutu
- najbolji rezultat trajno se sprema u `localStorage` (HTML5 Web Storage API)
- komentirane deklaracije i pozivi funkcija u HTML-u i JavaScriptu

## Neimplementirane obavezne funkcionalnosti

Nema, sve obavezne funkcionalnosti su implementirane.

Neobavezni zvučni efekti nisu implementirani.

## Testiranje

1. Otvoriti igru. Prikazuje se naslov i uputa za pokretanje.
2. Pritisnuti `SPACE`. Loptica kreće sa sredine palice pod 45°.
3. Strelicama pomicati palicu i odbijati lopticu. Svaka razbijena cigla povećava bodove (gore lijevo).
4. Pustiti lopticu da padne. Prikazuje se „GAME OVER”, a najbolji rezultat (gore desno) ostaje i nakon osvježavanja stranice.
5. Ponovno pritisnuti `SPACE` za novu igru.

Za brisanje spremljenog rekorda: u konzoli preglednika upisati `localStorage.clear()`.
