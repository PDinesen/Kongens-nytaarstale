# Kongens nytårstale

Et dansk ordspil til nytårstalen. Alle spillere bruger samme enhed og vælger præcis tre ord eller vendinger hver fra en statisk liste med 155 valg og odds fra Betano. Kun et selskabsspil: ingen penge, indsatser eller væddemål.

Statisk HTML, CSS og JavaScript: ingen backend, konti, Android SDK, npm eller build-trin. Android-starteren er bevaret, men bruges ikke af hjemmesiden. Hjemmesiden indeholder ikke Google Cast eller eksterne SDK'er.

## Spillets regler

1. Find ord med søgefeltet, vælg tre forskellige ord, skriv et navn, og tryk **Tilføj spiller**. Søgningen matcher dele af et ord uden forskel på store og små bogstaver og bevarer dine valg, når du søger efter næste ord. Navne skal være unikke (uden forskel på store og små bogstaver). Flere spillere må gerne have samme ord.
2. Tilføj hele selskabet, og tryk **Start spillet · lås gæt**, før talen begynder. Et ufærdigt gæt skal tilføjes eller ryddes først.
3. Når spillet starter, skjules søgefeltet og alle ord, ingen spillere har valgt. Fælles ord vises kun én gang. Spillelederen markerer de valgte ord, når de bliver sagt. Tryk igen for at rette en fejlagtig markering. Spillelederen afgør, hvad der tæller som et sagt ord.
4. Hvert rigtigt ord giver point svarende til ordets odds, én gang pr. ord. Oddsene **lægges sammen**, ikke ganges. Dronning Mary (1,03) og Verden (1,05) giver f.eks. 2,08 point. Spillets pointsystem er ikke Betanos udbetalingsregler.
5. Stillingen sorteres automatisk. Ved pointlighed deles placeringen. **Nulstil spil** sletter alle spillere og markeringer efter bekræftelse.

Spillere, låste gæt og markeringer gemmes i `localStorage` i den aktuelle browser. Ufærdige gæt og søgninger gemmes ikke. Eksisterende gemte spil kan fortsættes; eventuelle tidligere markeringer af ikke-valgte ord tæller ikke med i den viste ordtæller. Data deles ikke mellem enheder eller browsere. Faner på samme adresse deler lager, men opdaterer ikke hinanden automatisk og kan overskrive hinandens ændringer; brug derfor én fane som spilleleder. Ved blokeret eller ugyldig browserlagring vises en advarsel. Browserdata kan slettes af browseren; dette er ikke en backup.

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

Siden bruger relative stier og fungerer under repositoryets sti. [.nojekyll](./.nojekyll) slår Jekyll-behandling fra. Spillet ligger i [index.html](./index.html), [styles.css](./styles.css) og [app.js](./app.js). Ingen eksterne scripts, fonte eller SDK'er hentes.

## Kør lokalt

Med Python installeret køres følgende fra projektmappen:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Åbn `http://localhost:8000`. Stop serveren med Ctrl+C. Brug HTTP lokalt frem for at åbne HTML-filen direkte, så browserlagring fungerer på en stabil origin.

Projektet er uofficielt og er ikke tilknyttet Kongehuset, tv-stationer eller bookmakere.
