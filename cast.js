"use strict";

(() => {
  // Register receiver.html as a Custom Receiver, then paste its application ID here.
  const RECEIVER_APPLICATION_ID = "";
  const NAMESPACE = "urn:x-cast:dk.kongensnytaarstale.score";

  window.createScoreCaster = (getScoreboard) => {
    const button = document.getElementById("cast-score");
    const stopButton = document.getElementById("stop-cast");
    const status = document.getElementById("cast-status");
    let context = null;
    let session = null;
    let connecting = false;
    let sending = false;
    let pending = false;
    let revision = 0;
    let awaitingRevision = 0;
    let ackTimeout = null;

    function showStatus(message, isError = false) {
      status.textContent = message;
      status.classList.toggle("error", isError);
    }

    function clearAck() {
      clearTimeout(ackTimeout);
      awaitingRevision = 0;
    }

    function updateControls() {
      const noDevices = context.getCastState() === cast.framework.CastState.NO_DEVICES_AVAILABLE;
      button.disabled = connecting || (noDevices && !session);
      button.textContent = session ? "Send stilling igen" : "Cast stillingen";
      stopButton.hidden = !session;
      if (!session && !connecting) {
        showStatus(noDevices
          ? "Ingen Cast-enheder fundet. Brug en Cast-kompatibel Chrome-browser og samme netværk som dit tv."
          : "Klar til at sende stillingen til dit tv. Hold denne fane åben under spillet.");
      }
    }

    function receiveMessage(namespace, message) {
      let data;
      try {
        data = typeof message === "string" ? JSON.parse(message) : message;
      } catch (error) {
        showStatus("Tv'et svarede med et ugyldigt svar. Kontrollér receiver-versionen.", true);
        console.error("Invalid Cast response:", error);
        return;
      }
      if (!data || data.version !== 1 || !["ack", "error"].includes(data.type)) {
        showStatus("Tv'ets receiver bruger en ukendt protokol. Opdatér receiver-siden.", true);
        return;
      }
      if (data.revision !== awaitingRevision) return;
      clearAck();
      showStatus(data.type === "ack"
        ? `Stillingen vises på ${session.getCastDevice().friendlyName}. Ændringer sendes automatisk.`
        : "Tv'et kunne ikke vise stillingen. Opdatér receiver-siden, og send stillingen igen.", data.type === "error");
    }

    async function flush() {
      if (!session || sending || !pending) return;
      const activeSession = session;
      pending = false;
      sending = true;
      const message = { type: "scoreboard", version: 1, revision: ++revision, ...getScoreboard() };
      try {
        // Cast limits custom messages to 64 KiB; leave room for protocol overhead.
        if (new TextEncoder().encode(JSON.stringify(message)).length > 60 * 1024) {
          throw new Error("Stillingen er for stor til én Cast-besked.");
        }
        clearAck();
        awaitingRevision = message.revision;
        showStatus("Sender stillingen til dit tv …");
        ackTimeout = setTimeout(() => {
          clearAck();
          showStatus("Tv'et har ikke bekræftet stillingen. Kontrollér receiver-adressen og forbindelsen, og tryk Send stilling igen.", true);
        }, 10000);
        await activeSession.sendMessage(NAMESPACE, message);
      } catch (error) {
        if (session !== activeSession) return;
        clearAck();
        showStatus("Stillingen kunne ikke sendes. Kontrollér forbindelsen og antallet af spillere, og tryk Send stilling igen.", true);
        console.error("Cast scoreboard send failed:", error);
      } finally {
        if (session === activeSession) {
          sending = false;
          if (pending) flush();
        }
      }
    }

    function update() {
      pending = true;
      flush();
    }

    function syncSession() {
      const current = context.getCurrentSession();
      const next = current && [
        cast.framework.SessionState.SESSION_STARTED,
        cast.framework.SessionState.SESSION_RESUMED
      ].includes(current.getSessionState()) ? current : null;
      if (session !== next) {
        if (session) session.removeMessageListener(NAMESPACE, receiveMessage);
        clearAck();
        session = next;
        sending = false;
        if (session) {
          session.addMessageListener(NAMESPACE, receiveMessage);
          update();
        }
      }
      updateControls();
    }

    button.addEventListener("click", async () => {
      if (session) {
        update();
        return;
      }
      connecting = true;
      updateControls();
      showStatus("Vælg det tv, der skal vise stillingen …");
      try {
        await context.requestSession();
        syncSession();
      } catch (error) {
        const code = typeof error === "string" ? error : error && error.code;
        showStatus(code === "cancel"
          ? "Valg af Cast-enhed blev annulleret."
          : "Kunne ikke starte scorevisningen. Kontrollér receiver-ID, registrering og netværk.", code !== "cancel");
        if (code !== "cancel") console.error("Cast connection failed:", error);
      } finally {
        connecting = false;
        button.disabled = context.getCastState() === cast.framework.CastState.NO_DEVICES_AVAILABLE && !session;
      }
    });

    stopButton.addEventListener("click", () => {
      try {
        showStatus("Stopper casting …");
        context.endCurrentSession(true);
      } catch (error) {
        showStatus("Casting kunne ikke stoppes. Prøv igen eller afslut via dit tv.", true);
        console.error("Cast disconnect failed:", error);
      }
    });

    function loadSdk() {
      const timeout = setTimeout(() => {
        showStatus("Google Cast svarede ikke. Genindlæs siden, og kontrollér browser og forbindelse.", true);
      }, 15000);
      window.__onGCastApiAvailable = (available) => {
        clearTimeout(timeout);
        if (!available) {
          showStatus("Google Cast er ikke tilgængelig. Brug en Cast-kompatibel Chrome-browser.", true);
          return;
        }
        try {
          context = cast.framework.CastContext.getInstance();
          context.setOptions({
            receiverApplicationId: RECEIVER_APPLICATION_ID,
            autoJoinPolicy: chrome.cast.AutoJoinPolicy.TAB_AND_ORIGIN_SCOPED
          });
          context.addEventListener(cast.framework.CastContextEventType.CAST_STATE_CHANGED, syncSession);
          context.addEventListener(cast.framework.CastContextEventType.SESSION_STATE_CHANGED, (event) => {
            syncSession();
            if (event.sessionState === cast.framework.SessionState.SESSION_START_FAILED) {
              showStatus("Receiveren kunne ikke startes. Kontrollér app-ID og registrering i Cast Developer Console.", true);
            }
          });
          syncSession();
        } catch (error) {
          button.disabled = true;
          showStatus("Google Cast kunne ikke initialiseres. Kontrollér konfigurationen, og genindlæs siden.", true);
          console.error("Cast initialization failed:", error);
        }
      };
      const script = document.createElement("script");
      script.src = "https://www.gstatic.com/cv/js/sender/v1/cast_sender.js?loadCastFramework=1";
      script.async = true;
      script.onerror = () => {
        clearTimeout(timeout);
        showStatus("Google Cast kunne ikke indlæses. Kontrollér forbindelse og indholdsblokering.", true);
      };
      document.head.append(script);
    }

    if (!RECEIVER_APPLICATION_ID) {
      showStatus("Cast kræver opsætning: registrér receiver.html hos Google, og indsæt app-ID i cast.js. Se README.");
    } else if (!/^[0-9a-f]{8}$/i.test(RECEIVER_APPLICATION_ID)) {
      showStatus("Receiver-ID i cast.js er ugyldigt. Brug app-ID'et fra Cast Developer Console.", true);
    } else if (!window.isSecureContext) {
      showStatus("Google Cast kræver HTTPS eller localhost. Åbn siden via GitHub Pages.", true);
    } else {
      showStatus("Indlæser Google Cast …");
      loadSdk();
    }
    return { update };
  };
})();
