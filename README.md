# Kongens nytårstale

Et dansk ordspil til nytårstalen. Alle spillere bruger samme enhed og vælger præcis tre ord eller vendinger hver fra en statisk liste med 155 valg og odds fra Betano. Kun et selskabsspil: ingen penge, indsatser eller væddemål.

Statisk HTML, CSS og JavaScript: ingen backend, konti, Android SDK, npm eller build-trin. Android-starteren er bevaret, men bruges ikke af hjemmesiden. Video-/Cast-afspilleren er erstattet af spillet.

## Spillets regler

1. Vælg tre forskellige ord, skriv et navn, og tryk **Tilføj spiller**. Navne skal være unikke (uden forskel på store og små bogstaver). Flere spillere må gerne have samme ord.
2. Tilføj hele selskabet, og tryk **Start spillet · lås gæt**, før talen begynder. Et ufærdigt gæt skal tilføjes eller ryddes først.
3. Spillelederen markerer ordene, når de bliver sagt. Tryk igen for at rette en fejlagtig markering. Spillelederen afgør, hvad der tæller som et sagt ord.
4. Hvert rigtigt ord giver point svarende til ordets odds, én gang pr. ord. Oddsene **lægges sammen**, ikke ganges. Dronning Mary (1,03) og Verden (1,05) giver f.eks. 2,08 point. Spillets pointsystem er ikke Betanos udbetalingsregler.
5. Stillingen sorteres automatisk. Ved pointlighed deles placeringen. **Nulstil spil** sletter alle spillere og markeringer efter bekræftelse.

Spillere, låste gæt og markeringer gemmes i `localStorage` i den aktuelle browser. Ufærdige gæt gemmes ikke. Data deles ikke mellem enheder eller browsere. Faner på samme adresse deler lager, men opdaterer ikke hinanden automatisk og kan overskrive hinandens ændringer; brug derfor én fane som spilleleder. Ved blokeret eller ugyldig browserlagring vises en advarsel. Browserdata kan slettes af browseren; dette er ikke en backup.

## Ord og odds

Kilde: [Betano – Danmark, Kongens Nytårstale](https://www.betano.dk/sport/underholdning/turneringer/danmark/190024/), hentet **30. december 2026**. Øjebliksbilledet indeholder alle 155 valg fra ordmarkedet i **Kongens Nytårstale 2026** (event `95597589`, marked `3062545856`). Andre markeder indgår ikke. Odds opdateres ikke automatisk og kan være ændret på kildesiden.

Navne, stavemåder, parenteser og skråstreger er bevaret fra kilden, også usædvanlige formuleringer. Spillelederen afgør manuelt, om et valg er sagt; aftal fortolkningen før spillet.

Redigér `WORDS` øverst i [app.js](./app.js) for at tilpasse den statiske liste. Hvert valg har et unikt `id` (kildens selection-ID), en `label` og positive odds i **hundrededele**: `odds: 103` vises som 1,03. Point lægges sammen som heltal, så to decimaler bevares uden afrundingsfejl. Den lange ordliste kan rulles uafhængigt af resten af siden.

Foretag ændringer mellem spil. Ændrer du ord eller odds, så skift også `STORAGE_KEY`, så gamle gæt ikke genbruges med nye spilleregler. Det er ikke tilstrækkeligt kun at ændre teksten på siden. Betano-øjebliksbilledet bruger sin egen lagernøgle; tidligere eksempelspil bevares i browserlageret, men indlæses eller omregnes ikke.

## Publicér på GitHub Pages

1. Push projektet til et GitHub-repository.
2. Åbn **Settings → Pages**.
3. Vælg **Deploy from a branch**, publiceringsbranchen (typisk `main`) og **/ (root)**. Gem.
4. Åbn adressen, GitHub viser, når publiceringen er færdig, typisk `https://<brugernavn>.github.io/<repository>/`.

Siden bruger relative stier og fungerer under repositoryets sti. [.nojekyll](./.nojekyll) slår Jekyll-behandling fra. Spillet ligger i [index.html](./index.html), [styles.css](./styles.css) og [app.js](./app.js). Google Cast er valgfrit og beskrevet nedenfor.

## Cast den levende stilling til dit tv

Dette er en **Custom Web Receiver**, ikke skærmspejling eller videoafspilning. Tv'et viser spillere, placeringer, point og deres tre gæt. Alle ændringer (inklusive rettelser, nye spillere og nulstilling) sendes automatisk, mens den styrende browserfane er åben. Mere end seks spillere fordeles på sider, der skifter hvert tiende sekund.

### Engangsopsætning

1. Publicér siden på GitHub Pages, inklusive [receiver.html](./receiver.html), [receiver.js](./receiver.js), [receiver.css](./receiver.css) og [cast.js](./cast.js).
2. Opret en udviklerkonto i [Google Cast Developer Console](https://cast.google.com/publish/). Google kan kræve et registreringsgebyr.
3. Vælg **Add New Application → Custom Receiver**. Angiv hele receiver-adressen, f.eks. `https://<brugernavn>.github.io/<repository>/receiver.html`. Default Media Receiver kan ikke vise stillingen.
4. Kopiér det tildelte **Application ID** til `RECEIVER_APPLICATION_ID` øverst i [cast.js](./cast.js), og publicér ændringen. App-ID'et er offentlig konfiguration, ikke en hemmelighed.
5. Til test af en upubliceret Cast-app: registrér din Cast-enheds serienummer i konsollen, og følg Googles [vejledning om test-enheder og registrering](https://developers.google.com/cast/docs/registration). Genstart enheden efter registrering, og giv ændringerne tid til at slå igennem. Andre enheder kræver app-publicering hos Google eller egen registrering som testenhed.
6. Åbn spillet over **HTTPS** i en Cast-kompatibel Chrome-browser på samme netværk som tv'et. Tryk **Cast stillingen**, og vælg tv'et.

Du kan udvikle afsenderen på localhost, men tv'et kan ikke hente din computers localhost-adresse. Receiver-adressen i konsollen skal være tilgængelig for tv'et, normalt den publicerede HTTPS-adresse på GitHub Pages.

### Under spillet

- Hold én styrende fane åben. Receiveren viser senest modtagne stilling, ikke en selvstændig kopi af spillet.
- Tv'et bekræfter hver vist opdatering. Ved fejl eller manglende bekræftelse vises en advarsel; **Send stilling igen** sender den aktuelle komplette stilling.
- **Stop casting** afslutter receiveren på tv'et. Et genoptaget Cast-forløb sender den aktuelle stilling igen.
- Cast sender spillernavne, gæt og point til den valgte Cast-enhed. Data sendes ikke til en projekt-backend. Googles SDK'er hentes fra Google; sender-SDK'et hentes først, når et receiver-ID er konfigureret.
- Receiveren gemmer ikke spillet. Den ændrer ikke, at browserens `localStorage` er det eneste permanente spil-lager.
- Meget store selskaber kan overskride Casts beskedgrænse. Der vises i så fald en sendefejl; spillere udelades ikke automatisk.

Uden et receiver-ID virker spillet stadig normalt, og Cast-knappen viser en opsætningsbesked. Fysisk casting kræver en registreret app/enhed; en normal browservisning af [receiver.html](./receiver.html) er ikke en Cast-enhed.

## Kør lokalt

Med Python installeret køres følgende fra projektmappen:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Åbn `http://localhost:8000`. Stop serveren med Ctrl+C. Brug HTTP lokalt frem for at åbne HTML-filen direkte, så browserlagring fungerer på en stabil origin.

Projektet er uofficielt og er ikke tilknyttet Kongehuset, tv-stationer eller bookmakere.
