"use strict";

(() => {
  // Betano snapshot: 2026-12-30, event 95597589, market 3062545856.
  // Store hundredths to preserve two-decimal odds and score precision.
  const WORDS = [
    { id: "10816530739", label: "Dronning Mary", odds: 103 },
    { id: "10816530735", label: "Verden", odds: 105 },
    { id: "10816530736", label: "Krig", odds: 105 },
    { id: "10816676502", label: "Folk(et)", odds: 105 },
    { id: "10816530728", label: "Afsendt", odds: 110 },
    { id: "10816530729", label: "Forsvar", odds: 110 },
    { id: "10816530733", label: "Glæde", odds: 110 },
    { id: "10816530734", label: "Europa", odds: 110 },
    { id: "10816676501", label: "Kronprinsen", odds: 110 },
    { id: "10816530732", label: "Børn", odds: 120 },
    { id: "10816530721", label: "Unge", odds: 125 },
    { id: "10816530726", label: "Taknemmelighed", odds: 125 },
    { id: "10816530727", label: "Isabella", odds: 125 },
    { id: "10816530731", label: "Fred", odds: 125 },
    { id: "10816676499", label: "Ukraine", odds: 125 },
    { id: "10816703190", label: "Politiet", odds: 125 },
    { id: "10816530720", label: "Nytårsaften", odds: 130 },
    { id: "10816530738", label: "2026", odds: 130 },
    { id: "10816530716", label: "Dronning Margrethe", odds: 140 },
    { id: "10816530725", label: "Royal Run", odds: 140 },
    { id: "10816571305", label: "Soldater", odds: 140 },
    { id: "10816676500", label: "Australien", odds: 145 },
    { id: "10816530717", label: "Håb", odds: 150 },
    { id: "10816530718", label: "Sikkerhed", odds: 150 },
    { id: "10816530719", label: "Frihed", odds: 150 },
    { id: "10816530723", label: "Arbejde", odds: 150 },
    { id: "10816530737", label: "2027", odds: 150 },
    { id: "10816571364", label: "Kongeriget Danmark", odds: 150 },
    { id: "10816571367", label: "Nærmeste", odds: 150 },
    { id: "10816571368", label: "Særlig", odds: 150 },
    { id: "10816571349", label: "Kunstig intelligens", odds: 175 },
    { id: "10816571361", label: "NATO", odds: 175 },
    { id: "10816571362", label: "Generationer", odds: 175 },
    { id: "10816571363", label: "Mindretal", odds: 175 },
    { id: "10816571365", label: "Fællesskabet", odds: 175 },
    { id: "10816571366", label: "Forpligtet", odds: 175 },
    { id: "10816571360", label: "Commonwealth", odds: 180 },
    { id: "10816571354", label: "Traditioner", odds: 185 },
    { id: "10816571356", label: "Sommer", odds: 185 },
    { id: "10816571357", label: "Forskellige", odds: 185 },
    { id: "10816571358", label: "Klima", odds: 185 },
    { id: "10816571359", label: "Ansvar", odds: 185 },
    { id: "10816530724", label: "Zelenskyy", odds: 200 },
    { id: "10816571341", label: "Prinsesse Mary", odds: 200 },
    { id: "10816571345", label: "Tillid", odds: 200 },
    { id: "10816571351", label: "Mor", odds: 200 },
    { id: "10816571352", label: "Kærlighed", odds: 200 },
    { id: "10816571353", label: "Ungdommen", odds: 200 },
    { id: "10816571355", label: "Arktisk", odds: 200 },
    { id: "10816796736", label: "Respekt", odds: 245 },
    { id: "10816530722", label: "Time", odds: 250 },
    { id: "10816571334", label: "Studenter", odds: 250 },
    { id: "10816571336", label: "Jorden", odds: 250 },
    { id: "10816571337", label: "Pleje", odds: 250 },
    { id: "10816571338", label: "Opgaver", odds: 250 },
    { id: "10816571339", label: "Frankrig", odds: 250 },
    { id: "10816571342", label: "Norge", odds: 250 },
    { id: "10816571343", label: "Fødselsdag(e)", odds: 250 },
    { id: "10816571344", label: "Demokrati", odds: 250 },
    { id: "10816571346", label: "Hverdag", odds: 250 },
    { id: "10816571347", label: "Befolkning", odds: 250 },
    { id: "10816571350", label: "Nord", odds: 250 },
    { id: "10816571369", label: "Frivillige", odds: 250 },
    { id: "10816796739", label: "Muligheder", odds: 250 },
    { id: "10816571327", label: "Nordatlanten", odds: 300 },
    { id: "10816571328", label: "Medmennesker", odds: 300 },
    { id: "10816571329", label: "Konflikt", odds: 300 },
    { id: "10816571330", label: "Josephine", odds: 300 },
    { id: "10816571331", label: "Israel", odds: 300 },
    { id: "10816571332", label: "Den Europæiske Union / EU", odds: 300 },
    { id: "10816571333", label: "Skole(r)", odds: 300 },
    { id: "10816571340", label: "Natur", odds: 300 },
    { id: "11076749647", label: "Belgien", odds: 300 },
    { id: "10816571348", label: "Allierede", odds: 375 },
    { id: "10816571304", label: "Global", odds: 400 },
    { id: "10816571311", label: "Udsatte", odds: 400 },
    { id: "10816571312", label: "Terror", odds: 400 },
    { id: "10816571313", label: "Støtte", odds: 400 },
    { id: "10816571314", label: "Livredder", odds: 400 },
    { id: "10816571315", label: "Medfølelse", odds: 400 },
    { id: "10816571316", label: "Teknologi", odds: 400 },
    { id: "10816571317", label: "Skærm", odds: 400 },
    { id: "10816571318", label: "Kultur", odds: 400 },
    { id: "10816571319", label: "Jul", odds: 400 },
    { id: "10816571320", label: "Ensomhed", odds: 400 },
    { id: "10816571321", label: "Kongeskibet", odds: 400 },
    { id: "10816571322", label: "Klimaændringer", odds: 400 },
    { id: "10816571323", label: "Atleter", odds: 400 },
    { id: "10816571324", label: "Afstand", odds: 400 },
    { id: "10816571325", label: "Hjerte", odds: 400 },
    { id: "10816571326", label: "Statsministeren", odds: 400 },
    { id: "10816796740", label: "Minder", odds: 400 },
    { id: "11073256123", label: "Vietnam", odds: 400 },
    { id: "10816571303", label: "Krise(r)", odds: 500 },
    { id: "10816571306", label: "Udlændinge", odds: 500 },
    { id: "10816571307", label: "Tilstedeværelse", odds: 500 },
    { id: "10816571308", label: "Tilbageblik", odds: 500 },
    { id: "10816571309", label: "Online", odds: 500 },
    { id: "10816571310", label: "USA", odds: 500 },
    { id: "10816725530", label: "Kongehuset", odds: 500 },
    { id: "10816530730", label: "Fredsaftale", odds: 550 },
    { id: "10816571285", label: "Juletræ", odds: 600 },
    { id: "10816571370", label: "Frivilligt arbejde", odds: 600 },
    { id: "10816737895", label: "Juleaften", odds: 600 },
    { id: "10816796741", label: "Sundhed", odds: 600 },
    { id: "10816571293", label: "Håndbold", odds: 800 },
    { id: "10816571294", label: "Gaza", odds: 800 },
    { id: "10816571295", label: "Fejring", odds: 800 },
    { id: "10816571296", label: "Tolerence", odds: 800 },
    { id: "10816571297", label: "Sorg", odds: 800 },
    { id: "10816571298", label: "Værdig", odds: 800 },
    { id: "10816571299", label: "Lærere", odds: 800 },
    { id: "10816571300", label: "Paris", odds: 800 },
    { id: "10816571301", label: "Samfundssind", odds: 800 },
    { id: "10816571302", label: "Sygeplejersker", odds: 800 },
    { id: "10816571287", label: "Global opvarming", odds: 1000 },
    { id: "10816571288", label: "Palestine", odds: 1000 },
    { id: "10816571289", label: "Jubilæum", odds: 1000 },
    { id: "10816571290", label: "Penge", odds: 1000 },
    { id: "10816571291", label: "Elbiler", odds: 1000 },
    { id: "10816571292", label: "Kyiv", odds: 1000 },
    { id: "10816571280", label: "Beskæftigelse / Besættelse", odds: 1200 },
    { id: "10816571281", label: "Negativ", odds: 1200 },
    { id: "10816571282", label: "Told", odds: 1200 },
    { id: "10816571283", label: "Kreativitet", odds: 1200 },
    { id: "10816571284", label: "Krone", odds: 1200 },
    { id: "10816571278", label: "Kram", odds: 1500 },
    { id: "10816717403", label: "Nordsøen", odds: 1500 },
    { id: "10816796737", label: "Folk på søen", odds: 1800 },
    { id: "10816571276", label: "Datacentre", odds: 2000 },
    { id: "10816571277", label: "DNA", odds: 2000 },
    { id: "10816571279", label: "Island", odds: 2000 },
    { id: "10816571286", label: "Influencers", odds: 2000 },
    { id: "10816847373", label: "Swipe", odds: 2000 },
    { id: "10816847374", label: "Ulve", odds: 2000 },
    { id: "10816847375", label: "Pokemon kort", odds: 2000 },
    { id: "10816847380", label: "Youtube", odds: 2000 },
    { id: "10816571272", label: "Store Bededag", odds: 2500 },
    { id: "10816571274", label: "Fake News", odds: 2500 },
    { id: "10816571275", label: "Adventskalender", odds: 2500 },
    { id: "10816796735", label: "Vi er danskerne", odds: 2500 },
    { id: "10816796738", label: "Udkants Danmark", odds: 2500 },
    { id: "10816796744", label: "Familier som vores", odds: 2500 },
    { id: "10816847377", label: "Økologi", odds: 2500 },
    { id: "10816847378", label: "Toldkrig", odds: 2500 },
    { id: "10816847379", label: "MeToo", odds: 2500 },
    { id: "10816571266", label: "Vågn op", odds: 5000 },
    { id: "10816571268", label: "Aura farming", odds: 5000 },
    { id: "10816571269", label: "Maxxing", odds: 5000 },
    { id: "10816571270", label: "Six Seven", odds: 5000 },
    { id: "10816571271", label: "Skibidi", odds: 5000 },
    { id: "10816571273", label: "Deepfake", odds: 5000 },
    { id: "10816847376", label: "Mors dreng", odds: 5000 },
    { id: "10816571267", label: "Goat", odds: 8000 },
    { id: "10816571264", label: "Betano", odds: 25000 }
  ];
  const STORAGE_KEY = "kongens-nytaarstale-betano-2026-12-30-v1";
  const wordsById = new Map(WORDS.map((word) => [word.id, word]));
  const numberFormat = new Intl.NumberFormat("da-DK", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const nameKey = (name) => name.toLocaleLowerCase("da-DK");
  const formatOdds = (value) => numberFormat.format(value / 100);
  const form = document.getElementById("player-form");
  const nameInput = document.getElementById("player-name");
  const formStatus = document.getElementById("form-status");
  const storageStatus = document.getElementById("storage-status");
  const wordList = document.getElementById("word-list");
  const searchInput = document.getElementById("word-query");
  const leaderboard = document.getElementById("leaderboard");
  const startButton = document.getElementById("start-game");
  const selected = new Set();
  const wordButtons = new Map();
  let state = { version: 1, started: false, players: [], spoken: [] };

  function showStatus(message, isError = false) {
    formStatus.textContent = message;
    formStatus.classList.toggle("error", isError);
  }

  function storageWarning(message, error) {
    storageStatus.textContent = message;
    storageStatus.hidden = false;
    console.error(message, error);
  }

  function validState(value) {
    if (!value || value.version !== 1 || typeof value.started !== "boolean" ||
        !Array.isArray(value.players) || !Array.isArray(value.spoken)) return false;
    const knownWords = (ids) => Array.isArray(ids) && new Set(ids).size === ids.length &&
      ids.every((id) => typeof id === "string" && wordsById.has(id));
    if (!knownWords(value.spoken) || (!value.started && value.spoken.length > 0) ||
        (value.started && value.players.length === 0)) return false;
    const names = new Set();
    return value.players.every((player) => {
      if (!player || typeof player.name !== "string" || !player.name.trim() ||
          player.name !== player.name.trim() || player.name.length > 40 ||
          !knownWords(player.picks) || player.picks.length !== 3) return false;
      const key = nameKey(player.name);
      if (names.has(key)) return false;
      names.add(key);
      return true;
    });
  }

  function load() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === null) return;
      const parsed = JSON.parse(saved);
      if (!validState(parsed)) throw new Error("Gemte spildata har et ugyldigt format.");
      state = {
        version: 1,
        started: parsed.started,
        players: parsed.players.map((player) => ({ name: player.name, picks: [...player.picks] })),
        spoken: [...parsed.spoken]
      };
    } catch (error) {
      storageWarning("Det gemte spil kunne ikke indlæses. Et tomt spil vises; dine gamle data overskrives først, når du ændrer spillet. Browserlagring kan være blokeret.", error);
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      storageStatus.hidden = true;
    } catch (error) {
      storageWarning("Spillet kunne ikke gemmes i browseren. I kan fortsætte her, men ændringerne kan gå tabt, når siden lukkes eller genindlæses.", error);
    }
  }

  function getRoundWords() {
    const chosen = new Set(state.players.flatMap((player) => player.picks));
    return { chosen, spokenCount: state.spoken.filter((id) => chosen.has(id)).length };
  }

  function getPlayerScore(player) {
    const hitOdds = player.picks
      .filter((id) => state.spoken.includes(id))
      .map((id) => wordsById.get(id).odds);
    if (hitOdds.length === 0) return 0;
    const product = hitOdds.reduce((total, odds) => total * odds, 1);
    const divisor = Math.pow(100, hitOdds.length - 1);
    return Math.floor((product + divisor / 2) / divisor);
  }

  function updateWords() {
    const round = getRoundWords();
    const query = nameKey(searchInput.value.trim());
    let visibleCount = 0;
    for (const word of WORDS) {
      const button = wordButtons.get(word.id);
      button.hidden = state.started ? !round.chosen.has(word.id) : !nameKey(word.label).includes(query);
      if (!button.hidden) visibleCount++;
      const active = state.started ? state.spoken.includes(word.id) : selected.has(word.id);
      button.setAttribute("aria-pressed", String(active));
      button.disabled = !state.started && selected.size === 3 && !active;
      button.setAttribute("aria-label", `${word.label}, odds ${formatOdds(word.odds)}${state.started ? (active ? ", sagt i talen" : ", ikke sagt endnu") : ""}`);
    }
    wordList.hidden = visibleCount === 0;
    document.getElementById("search-status").textContent = visibleCount === 0
      ? "Ingen ord matcher din søgning."
      : `${visibleCount} af ${WORDS.length} ord`;
    document.getElementById("selection-count").textContent = state.started
      ? `${round.spokenCount} / ${round.chosen.size} sagt`
      : `${selected.size} / 3 valgt`;
  }

  function getRankedPlayers() {
    const players = state.players.map((player) => ({
      name: player.name,
      picks: player.picks.map((id) => ({
        label: wordsById.get(id).label,
        odds: wordsById.get(id).odds,
        hit: state.spoken.includes(id)
      })),
      score: getPlayerScore(player)
    })).sort((a, b) => b.score - a.score || a.name.localeCompare(b.name, "da-DK"));
    let rank = 0;
    players.forEach((player, index) => {
      if (index === 0 || player.score !== players[index - 1].score) rank = index + 1;
      player.rank = rank;
    });
    return players;
  }

  function renderLeaderboard() {
    leaderboard.replaceChildren();
    document.getElementById("empty-players").hidden = state.players.length > 0;
    document.getElementById("player-count").textContent = `${state.players.length} ${state.players.length === 1 ? "spiller" : "spillere"}`;
    const ranked = getRankedPlayers();
    ranked.forEach((player) => {
      const item = document.createElement("li");
      item.className = "player-card";
      const heading = document.createElement("div");
      heading.className = "player-heading";
      const place = document.createElement("span");
      place.className = "rank";
      place.textContent = `${player.rank}.`;
      const name = document.createElement("h3");
      name.className = "player-name";
      name.textContent = player.name;
      const score = document.createElement("span");
      score.className = "score";
      score.textContent = `${formatOdds(player.score)} point`;
      heading.append(place, name, score);
      const picks = document.createElement("ul");
      picks.className = "picks";
      picks.setAttribute("aria-label", `Gæt for ${player.name}`);
      for (const word of player.picks) {
        const pick = document.createElement("li");
        pick.className = word.hit ? "pick hit" : "pick";
        pick.textContent = `${word.hit ? "✓ " : ""}${word.label} · ${formatOdds(word.odds)}`;
        picks.append(pick);
      }
      item.append(heading, picks);
      if (!state.started) {
        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "text-button remove-player";
        remove.textContent = "Fjern spiller";
        remove.setAttribute("aria-label", `Fjern ${player.name}`);
        remove.addEventListener("click", () => {
          state.players = state.players.filter((entry) => entry.name !== player.name);
          save();
          render();
          showStatus(`${player.name} er fjernet.`);
        });
        item.append(remove);
      }
      leaderboard.append(item);
    });
    document.getElementById("score-status").textContent = state.started
      ? `${getRoundWords().spokenCount} ord markeret. ${ranked.filter((player) => player.score === ranked[0].score).map((player) => player.name).join(", ")} fører med ${formatOdds(ranked[0].score)} point.`
      : "";
  }

  function render() {
    document.getElementById("phase").textContent = state.started ? "SPILLET ER I GANG" : "FØR TALEN";
    document.getElementById("round-status").textContent = state.started
      ? "Gættene er låst. Markér ordene, når de bliver sagt."
      : "Tilføj spillerne, før I starter.";
    document.getElementById("words-title").textContent = state.started ? "Hvilke ord bliver sagt?" : "Vælg dine tre";
    document.getElementById("words-help").textContent = state.started
      ? "Kun spillernes valgte ord vises. Tryk på et ord, når det bliver sagt, og igen for at fjerne markeringen."
      : "Vælg præcis tre forskellige ord. Flere spillere må gerne vælge de samme ord.";
    document.getElementById("word-list-help").textContent = state.started
      ? "Hvert valgt ord vises én gang, også når flere spillere har valgt det. Spillelederen afgør, om ordet er sagt."
      : "155 ord og vendinger, gengivet som hos kilden. Søg eller rul i listen for at finde ord. Hvert valg giver kun point én gang. Spillelederen afgør, om det er sagt; aftal på forhånd, hvordan parenteser og skråstreger tæller.";
    document.getElementById("word-search").hidden = state.started;
    form.hidden = state.started;
    startButton.hidden = state.started;
    startButton.disabled = state.players.length === 0;
    updateWords();
    renderLeaderboard();
  }

  searchInput.addEventListener("input", () => {
    wordList.scrollTop = 0;
    updateWords();
  });

  for (const word of WORDS) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "word-button";
    const label = document.createElement("span");
    label.className = "word-label";
    label.textContent = word.label;
    const odds = document.createElement("span");
    odds.className = "word-odds";
    odds.textContent = `× ${formatOdds(word.odds)}`;
    button.append(label, odds);
    button.addEventListener("click", () => {
      if (state.started) {
        state.spoken = state.spoken.includes(word.id)
          ? state.spoken.filter((id) => id !== word.id)
          : [...state.spoken, word.id];
        save();
        renderLeaderboard();
      } else {
        if (selected.has(word.id)) selected.delete(word.id);
        else if (selected.size < 3) selected.add(word.id);
        showStatus(selected.size === 3 ? "Tre ord valgt. Skriv spillerens navn, og tilføj spilleren." : "Vælg præcis tre ord til spilleren.");
      }
      updateWords();
    });
    wordButtons.set(word.id, button);
    wordList.append(button);
  }

  nameInput.addEventListener("input", () => nameInput.setCustomValidity(""));
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (state.started) {
      showStatus("Spillet er startet. Gættene kan ikke ændres.", true);
      return;
    }
    const name = nameInput.value.trim();
    nameInput.setCustomValidity("");
    if (!name || name.length > 40) {
      nameInput.setCustomValidity("Skriv et navn på 1–40 tegn, ikke kun mellemrum.");
      nameInput.reportValidity();
      return;
    }
    if (selected.size !== 3) {
      showStatus("Vælg præcis tre forskellige ord, før du tilføjer spilleren.", true);
      return;
    }
    if (state.players.some((player) => nameKey(player.name) === nameKey(name))) {
      showStatus("Navnet er allerede i brug. Vælg et andet navn.", true);
      return;
    }
    state.players.push({ name, picks: [...selected] });
    selected.clear();
    nameInput.value = "";
    searchInput.value = "";
    save();
    render();
    showStatus(`${name} er tilføjet med tre gæt. Klar til næste spiller.`);
    nameInput.focus();
  });

  startButton.addEventListener("click", () => {
    if (state.started || state.players.length === 0) return;
    if (selected.size > 0 || nameInput.value.trim()) {
      showStatus("Tilføj den igangværende spiller, eller ryd navn og valgte ord, før du starter.", true);
      return;
    }
    state.started = true;
    searchInput.value = "";
    save();
    render();
    showStatus("God fornøjelse! Spillelederen kan nu markere de ord, der bliver sagt.");
    wordList.querySelector("button:not([hidden])").focus();
  });

  document.getElementById("reset-game").addEventListener("click", () => {
    if (!window.confirm("Vil du slette alle spillere, gæt og markeringer og starte forfra?")) return;
    state = { version: 1, started: false, players: [], spoken: [] };
    selected.clear();
    nameInput.value = "";
    searchInput.value = "";
    nameInput.setCustomValidity("");
    save();
    render();
    showStatus("Spillet er nulstillet. Tilføj spillerne til en ny runde.");
  });

  load();
  render();
  if (state.started) showStatus("Det gemte spil er indlæst. Fortsæt med at markere ordene fra talen.");
})();
