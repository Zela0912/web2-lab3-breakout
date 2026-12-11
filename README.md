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

---

# Drugi dio: nginx + HTTP/2

| Datoteka | Sadržaj |
|---|---|
| `nginx.conf` | konfiguracija nginx poslužitelja (HTTPS na portu 8443, `http2 on;`) |
| `http2.har` / `http2.jpg` | log i slika kartice Network s uključenim HTTP/2 |
| `no_http2.har` / `no_http2.jpg` | log i slika kartice Network bez HTTP/2 (samo HTTP/1.1) |

## Napomene

Sve je uspješno implementirano.

- nginx 1.31.11 (macOS, Homebrew)
- vlastiti self-signed SSL certifikat (openssl, `CN=localhost`)
- HTTPS na portu 8443 (umjesto 443, da se nginx može pokrenuti bez `sudo`)
- HTTP/2 uključen direktivom `http2 on;` (od nginx 1.25.1 zamjenjuje `listen ... http2`); za mjerenje bez HTTP/2 postavljeno `http2 off;`
- igra kopirana u `/opt/homebrew/var/www/lab3` (Homebrew ekvivalent direktorija `html/lab3`), adresa: `https://localhost:8443/lab3/`
- HTTP/2 potvrđen u kartici Network (stupac Protocol: `h2`) i naredbom `curl --http2` (odgovor `HTTP/2 200`)

## Odgovor na pitanje 1

Druga ključna prednost je multipleksiranje. Preko jedne TCP veze paralelno putuje više zahtjeva i odgovora, svaki u svom streamu, izmiješani u binarnim okvirima. Kod HTTP/1.1 jedna veza obrađuje jedan zahtjev, pa preglednik otvara najviše 6 veza po domeni, a ostali zahtjevi čekaju u redu. Eksperimentalno se to može pokazati tako da napravimo stranicu s puno resursa (npr. 100 slika), u DevToolsima uključimo sporiju mrežu (throttling) i usporedimo Waterfall: kod HTTP/1.1 vidi se "stepenica" jer zahtjevi čekaju, a kod h2 svi krenu skoro odjednom.

## Odgovor na pitanje 2

Vrijeme učitavanja je praktički isto (h2 14 ms, HTTP/1.1 13 ms, razlika je šum), no kod h2 je preneseno malo manje podataka (11.9 kB naprema 12.3 kB) jer HTTP/2 komprimira zaglavlja. Server je na localhostu pa nema mrežne latencije, a imamo samo 3 male datoteke, što je manje od 6 veza koje HTTP/1.1 otvara, pa ništa ne čeka u redu i multipleksiranje nema što ubrzati. HTTP/2 se onda isplati kod puno resursa i veće latencije.

## Dodatne napomene

- server push je izbačen iz Chromea (v106) i nginxa (1.25.1), pa ga nije moguće demonstrirati
- `favicon.ico` 404 u logovima je očekivan jer igra nema ikonu
