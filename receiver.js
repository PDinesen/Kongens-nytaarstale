"use strict";

(() => {
  const NAMESPACE = "urn:x-cast:dk.kongensnytaarstale.score";
  const PAGE_SIZE = 6;
  const format = new Intl.NumberFormat("da-DK", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const list = document.getElementById("tv-players");
  const empty = document.getElementById("tv-empty");
  const status = document.getElementById("tv-status");
  let scoreboard = null;
  let page = 0;

  function showStatus(message, isError = false) {
    status.textContent = message;
    status.classList.toggle("error", isError);
  }

  function validScoreboard(data) {
    if (!data || data.type !== "scoreboard" || data.version !== 1 ||
        !Number.isSafeInteger(data.revision) || data.revision < 1 ||
        typeof data.started !== "boolean" ||
        !Number.isSafeInteger(data.totalWords) || data.totalWords < 1 ||
        !Number.isSafeInteger(data.spokenCount) || data.spokenCount < 0 ||
        data.spokenCount > data.totalWords || !Array.isArray(data.players)) return false;
    return data.players.every((player) => {
      if (!player || typeof player.name !== "string" || !player.name.trim() || player.name.length > 40 ||
          !Number.isSafeInteger(player.rank) || player.rank < 1 || player.rank > data.players.length ||
          !Number.isSafeInteger(player.score) || player.score < 0 ||
          !Array.isArray(player.picks) || player.picks.length !== 3) return false;
      if (!player.picks.every((pick) => pick && typeof pick.label === "string" &&
          pick.label.length > 0 && pick.label.length <= 100 && typeof pick.hit === "boolean" &&
          Number.isSafeInteger(pick.odds) && pick.odds > 0)) return false;
      return player.score === player.picks.reduce((total, pick) => total + (pick.hit ? pick.odds : 0), 0);
    });
  }

  function render() {
    list.replaceChildren();
    const count = scoreboard.players.length;
    list.hidden = count === 0;
    empty.hidden = count > 0;
    empty.textContent = "Spillet er tilsluttet. Tilføj spillere på din telefon eller computer.";
    document.getElementById("tv-phase").textContent = scoreboard.started ? "Spillet er i gang · gæt låst" : "Før talen · spillerne vælger ord";
    document.getElementById("tv-count").textContent = `${count} spillere · ${scoreboard.spokenCount} / ${scoreboard.totalWords} ord sagt`;
    const pages = Math.max(1, Math.ceil(count / PAGE_SIZE));
    page = Math.min(page, pages - 1);
    document.getElementById("tv-page").textContent = pages > 1 ? `Side ${page + 1} / ${pages} · skifter automatisk` : "";
    for (const player of scoreboard.players.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE)) {
      const item = document.createElement("li");
      item.className = "tv-player";
      const rank = document.createElement("span");
      rank.className = "tv-rank";
      rank.textContent = `${player.rank}.`;
      const name = document.createElement("h2");
      name.className = "tv-name";
      name.textContent = player.name;
      const score = document.createElement("span");
      score.className = "tv-score";
      score.textContent = `${format.format(player.score / 100)} point`;
      const picks = document.createElement("div");
      picks.className = "tv-picks";
      for (const pick of player.picks) {
        const label = document.createElement("span");
        label.classList.toggle("tv-hit", pick.hit);
        label.textContent = `${pick.hit ? "✓ " : ""}${pick.label} · ${format.format(pick.odds / 100)}`;
        picks.append(label);
      }
      item.append(rank, name, score, picks);
      list.append(item);
    }
  }

  setInterval(() => {
    if (!scoreboard || scoreboard.players.length <= PAGE_SIZE) return;
    page = (page + 1) % Math.ceil(scoreboard.players.length / PAGE_SIZE);
    render();
  }, 10000);

  function initialize() {
    try {
      const context = cast.framework.CastReceiverContext.getInstance();
      context.addCustomMessageListener(NAMESPACE, (event) => {
        const data = event.data;
        if (!validScoreboard(data)) {
          showStatus("Modtog ugyldige spildata. Opdatér spilsiden og receiveren.", true);
          context.sendCustomMessage(NAMESPACE, event.senderId, { type: "error", version: 1, revision: data && data.revision });
          return;
        }
        scoreboard = data;
        render();
        showStatus(`Live stilling · opdateret ${new Date().toLocaleTimeString("da-DK")}`);
        context.sendCustomMessage(NAMESPACE, event.senderId, { type: "ack", version: 1, revision: data.revision });
      });
      context.addEventListener(cast.framework.system.EventType.SENDER_DISCONNECTED, () => {
        if (context.getSenders().length === 0) {
          showStatus("Spilsiden er afbrudt. Viser den sidst modtagne stilling; tilslut igen for at opdatere.", true);
        }
      });
      context.start({
        disableIdleTimeout: true,
        skipPlayersLoad: true,
        customNamespaces: { [NAMESPACE]: cast.framework.system.MessageType.JSON },
        statusText: "Kongens nytårstale · Stillingen"
      });
      showStatus("Venter på stillingen fra spillet …");
    } catch (error) {
      showStatus("Receiveren kunne ikke starte. Den skal åbnes på en Cast-enhed via det registrerede app-ID.", true);
      console.error("Score receiver initialization failed:", error);
    }
  }

  const sdkTimeout = setTimeout(() => {
    showStatus("Google Cast Receiver SDK svarede ikke. Kontrollér netværket, og start casting igen.", true);
  }, 15000);
  const sdk = document.createElement("script");
  sdk.src = "https://www.gstatic.com/cast/sdk/libs/caf_receiver/v3/cast_receiver_framework.js";
  sdk.onload = () => {
    clearTimeout(sdkTimeout);
    initialize();
  };
  sdk.onerror = () => {
    clearTimeout(sdkTimeout);
    showStatus("Google Cast Receiver SDK kunne ikke indlæses. Kontrollér netværket.", true);
  };
  document.head.append(sdk);
})();
