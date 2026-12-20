const FINDOM_PALETTE = [
  { color: "#C2185B", textColor: "#fff" },
  { color: "#B39DDB", textColor: "#fff" },
  { color: "#E1BEE7", textColor: "#333" },
  { color: "#F06292", textColor: "#fff" },
  { color: "#E91E63", textColor: "#fff" },
  { color: "#FCE4EC", textColor: "#333" },
  { color: "#880E4F", textColor: "#fff" },
  { color: "#EC407A", textColor: "#fff" },
  { color: "#C51162", textColor: "#fff" },
  { color: "#7B1FA2", textColor: "#fff" },
  { color: "#651FFF", textColor: "#fff" },
  { color: "#FCE4EC", textColor: "#333" }
];

function findomSegment(value, index) {
  const palette = FINDOM_PALETTE[index % FINDOM_PALETTE.length];
  const isDon = value === "Don libre";
  const label = String(value);
  const resultLabel = isDon ? "Don libre" : label + " €";
  const   hint = isDon
  ? "Tu choisis le montant — mais tu paies maintenant en cagnotte."
  : resultLabel + " en cagnotte. Maintenant. Tu me remercies après.";

  return {
    label,
    resultLabel,
    color: palette.color,
    textColor: palette.textColor,
    textMode: isDon ? "radial" : "number",
    hint
  };
}

window.WHEELS = {
  "action-verite": {
    price: "7,00 €",
    title: "Miss Kenza<br>Action ou vérité",
    titleClass: "title-soumis",
    infoTitle: "Miss Kenza décide",
    infoText: "Action ou vérité. Une réponse, une preuve, zéro excuse. Tu fais ce que la roue choisit pour toi.",
    segments: [
      { label: "ACTION — queue serrée", color: "#ef6c86", hint: "À genoux, queue serrée dans le string. Photo nette, nom marqué.", textMode: "radial", textColor: "#fff" },
      { label: "VÉRITÉ — ton secret honteux", color: "#b39ddb", hint: "Tu avoues ta honte exacte. Sans détour, sans mensonge.", textMode: "radial", textColor: "#3a1f5a" },
      { label: "ACTION — vocal brutal", color: "#5c6bc0", hint: "Vocal sur Snap : je suis ton chien, tu me prends pour ta pute.", textMode: "radial", textColor: "#fff" },
      { label: "VÉRITÉ — ce qui te durcit", color: "#42a5f5", hint: "Tu décris précisément ce que tu baves d'acheter.", textMode: "radial", textColor: "#fff" },
      { label: "ACTION — photo ouverte", color: "#ec407a", hint: "Queue ou cul visible, bouche ouverte, preuve envoyée maintenant.", textMode: "radial", textColor: "#fff" },
      { label: "VÉRITÉ — ton vice réel", color: "#ab47bc", hint: "Tu avoues le vice qui te fait obéir, bander ou payer.", textMode: "radial", textColor: "#fff" },
      { label: "ACTION — queue en main", color: "#26a69a", hint: "À genoux, queue en main. Photo frontale, puis halte sur feu vert.", textMode: "radial", textColor: "#fff" },
      { label: "VÉRITÉ — ton fantasme interdit", color: "#7e57c2", hint: "Tu exposes le fantasme que tu n'as jamais osé écrire.", textMode: "radial", textColor: "#fff" },
      { label: "ACTION — message nu", color: "#f06292", hint: "Nu, à genoux, tu écris « Miss Kenza » sur ton torse.", textMode: "radial", textColor: "#fff" },
      { label: "VÉRITÉ — ton tribut", color: "#ff7043", hint: "Tu dis combien tu es prêt à sortir pour mériter mon attention.", textMode: "radial", textColor: "#fff" },
      { label: "ACTION — selfie excité", color: "#8d6e63", hint: "Ton visage excité, la queue visible, preuve immédiate.", textMode: "radial", textColor: "#fff" },
      { label: "VÉRITÉ — ce que tu veux subir", color: "#78909c", hint: "Tu nommes la scène sale que tu veux subir jusqu'au bout.", textMode: "radial", textColor: "#fff" }
    ],
    showEmoji: false,
    accent: "soumis",
    theme: "soumis",
    spinLabel: "Action ou vérité"
  },
  punitions: {
    price: "10,00 €",
    title: "Miss Kenza<br>Punitions",
    titleClass: "title-punitions",
    infoTitle: "Roue des punitions Miss Kenza",
    infoText: "Je lance. Tu encaisses. Pas de discussion, pas de négociation, preuve exigée.",
    segments: [
      { label: "BOUCHE SALE", color: "#ffb6b1", emoji: "🩲", hint: "Tu nettoies l'objet que je décide, visage serré et preuve en vidéo.", textMode: "arc", textColor: "#111" },
      { label: "PINCES SERVILES", color: "#ffb347", emoji: "📎", hint: "Pinces placées comme je les veux. Tu tiens 10 minutes.", textMode: "arc", textColor: "#111" },
      { label: "CIRE HUMILIANTE", color: "#ffe066", emoji: "🕯️", hint: "Cire chaude sur la zone que j'impose. Tu encaisse sans gémir.", textMode: "arc", textColor: "#111" },
      { label: "BROSSE À CHIOTTES", color: "#7dce82", emoji: "🚽", hint: "Brosse WC sur ta bite ou ton cul. Photo ou vidéo comme preuve.", textMode: "arc", textColor: "#111" },
      { label: "CAROTTE BIEN PLACÉE", color: "#5ecfc3", emoji: "🥕", hint: "Carotte placée comme je l'ordonne. Tu tiens jusqu'au feu vert.", textMode: "arc", textColor: "#111" },
      { label: "GLAÇONS DURS", color: "#87ceeb", emoji: "🧊", hint: "Glaçons sur bite, couilles ou trou. Tu comptes, tu encaisses.", textMode: "arc", textColor: "#111" },
      { label: "CHIENS À QUATRE PATTES", color: "#7b9fd4", emoji: "🐶", hint: "Quatre pattes, aboiements, gamelle. Tu prouves que tu obéis.", textMode: "arc", textColor: "#111" },
      { label: "OFFRANDE 10€", color: "#c8a2e0", emoji: "💶", hint: "10€ en cagnotte. Tu paies, tu prends ta photo, tu me remercies.", textMode: "arc", textColor: "#111" }
    ],
    showEmoji: true,
    accent: "punitions",
    theme: "punitions",
    spinLabel: "Tourner la roue"
  },
  findom: {
    price: "10,00 €",
    title: "Miss Kenza<br>Dépouille",
    titleClass: "title-findom",
    infoTitle: "Roue de la dépouille Miss Kenza",
    infoText: "Je tourne, tu paies. Ton argent va là où je décide. Pas de recul.",
    segments: [5, 10, 15, 50, 100, 20, "Don libre", 10, 15, 5, "Don libre", 50].map(findomSegment),
    showEmoji: false,
    accent: "findom",
    theme: "findom",
    spinLabel: "Tourner la roue",
    resultEmoji: "🎡"
  },
};

window.WheelEngine = (function () {
  const CX = 200, CY = 200, R = 198;

  function polar(angleDeg, radius) {
    const rad = (angleDeg - 90) * Math.PI / 180;
    return { x: CX + radius * Math.cos(rad), y: CY + radius * Math.sin(rad) };
  }

  function arcPath(startDeg, endDeg) {
    const start = polar(startDeg, R);
    const end = polar(endDeg, R);
    const large = endDeg - startDeg > 180 ? 1 : 0;
    return `M ${CX} ${CY} L ${start.x} ${start.y} A ${R} ${R} 0 ${large} 1 ${end.x} ${end.y} Z`;
  }

  function buildWheel(svgEl, config, svgId) {
    svgEl.innerHTML = "";
    const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
    const segments = config.segments;
    const slice = 360 / segments.length;

    segments.forEach((seg, i) => {
      const start = i * slice;
      const end = start + slice;
      const mid = start + slice / 2;

      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", arcPath(start, end));
      path.setAttribute("fill", seg.color);
      path.setAttribute("stroke", "#fff");
      path.setAttribute("stroke-width", "1.5");
      group.appendChild(path);

      if (seg.textMode === "arc") {
        const textPathId = `${svgId}-tp-${i}`;
        const arcRadius = R - 28;
        const tStart = polar(start + 3, arcRadius);
        const tEnd = polar(end - 3, arcRadius);
        const textArc = document.createElementNS("http://www.w3.org/2000/svg", "path");
        textArc.setAttribute("id", textPathId);
        textArc.setAttribute("d", `M ${tStart.x} ${tStart.y} A ${arcRadius} ${arcRadius} 0 0 1 ${tEnd.x} ${tEnd.y}`);
        textArc.setAttribute("fill", "none");
        group.appendChild(textArc);

        const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
        text.setAttribute("fill", seg.textColor);
        text.setAttribute("font-size", seg.label.length > 14 ? "9" : "11");
        text.setAttribute("font-weight", "800");
        text.setAttribute("font-family", "Montserrat, Arial, sans-serif");
        const textPath = document.createElementNS("http://www.w3.org/2000/svg", "textPath");
        textPath.setAttribute("href", `#${textPathId}`);
        textPath.setAttribute("startOffset", "50%");
        textPath.setAttribute("text-anchor", "middle");
        textPath.textContent = seg.label;
        text.appendChild(textPath);
        group.appendChild(text);
      } else if (seg.textMode === "number") {
        const pos = polar(mid, R * 0.72);
        const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
        text.setAttribute("x", pos.x);
        text.setAttribute("y", pos.y);
        text.setAttribute("fill", seg.textColor);
        text.setAttribute("font-size", seg.label.length > 2 ? "16" : "24");
        text.setAttribute("font-weight", "800");
        text.setAttribute("font-family", "Montserrat, Arial, sans-serif");
        text.setAttribute("text-anchor", "middle");
        text.setAttribute("dominant-baseline", "central");
        text.setAttribute("transform", `rotate(${mid}, ${pos.x}, ${pos.y})`);
        text.textContent = seg.label;
        group.appendChild(text);
      } else {
        const pos = polar(mid, R * 0.62);
        const len = seg.label.length;
        const fontSize = len > 12 ? "6.5" : len > 8 ? "7" : len > 5 ? "7.5" : "8.5";
        const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
        text.setAttribute("x", pos.x);
        text.setAttribute("y", pos.y);
        text.setAttribute("fill", seg.textColor);
        text.setAttribute("font-size", fontSize);
        text.setAttribute("font-weight", "700");
        text.setAttribute("font-family", "Montserrat, Arial, sans-serif");
        text.setAttribute("text-anchor", "middle");
        text.setAttribute("transform", `rotate(${mid}, ${pos.x}, ${pos.y})`);
        text.textContent = seg.label;
        group.appendChild(text);
      }

      if (config.showEmoji && seg.emoji) {
        const iconPos = polar(mid, R * 0.52);
        const icon = document.createElementNS("http://www.w3.org/2000/svg", "text");
        icon.setAttribute("x", iconPos.x);
        icon.setAttribute("y", iconPos.y);
        icon.setAttribute("text-anchor", "middle");
        icon.setAttribute("dominant-baseline", "central");
        icon.setAttribute("font-size", "34");
        icon.textContent = seg.emoji;
        group.appendChild(icon);
      }
    });

    const hub = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    hub.setAttribute("cx", CX);
    hub.setAttribute("cy", CY);
    hub.setAttribute("r", "14");
    hub.setAttribute("fill", "#fff");
    group.appendChild(hub);
    svgEl.appendChild(group);
  }

  function winningIndex(angle, count) {
    const slice = 360 / count;
    const normalized = ((angle % 360) + 360) % 360;
    const pointerAngle = (360 - normalized) % 360;
    return Math.floor(pointerAngle / slice) % count;
  }

  function spinToIndex(svgEl, currentRotation, index, count) {
    const slice = 360 / count;
    const extra = 5 + Math.floor(Math.random() * 4);
    const jitter = (Math.random() - 0.5) * (slice * 0.55);
    const targetAngle = -(index * slice + slice / 2 + jitter);
    const currentNormalized = ((currentRotation % 360) + 360) % 360;
    const targetNormalized = ((targetAngle % 360) + 360) % 360;
    const delta = (targetNormalized - currentNormalized + 360) % 360;
    const rotation = currentRotation + extra * 360 + delta;
    svgEl.style.transform = `rotate(${rotation}deg)`;
    return rotation;
  }

  function randomSpin(svgEl, currentRotation, config) {
    const index = Math.floor(Math.random() * config.segments.length);
    const rotation = spinToIndex(svgEl, currentRotation, index, config.segments.length);
    return { index, rotation, segment: config.segments[index] };
  }

  return { buildWheel, winningIndex, randomSpin, spinDuration: 4900 };
})();

window.RoomSync = (function () {
  let db = null;
  let roomRef = null;

  function isReady() {
    return !!(window.FIREBASE_CONFIG && window.FIREBASE_CONFIG.enabled && db && roomRef);
  }

  function init(roomId) {
    const cfg = window.FIREBASE_CONFIG;
    if (!cfg || !cfg.enabled) return false;
    if (!firebase.apps.length) firebase.initializeApp(cfg);
    db = firebase.database();
    roomRef = db.ref("rooms/" + roomId);
    return true;
  }

  function onRoom(callback) {
    if (!roomRef) return () => {};
    roomRef.on("value", snap => callback(snap.val() || {}));
    return () => roomRef.off("value");
  }

  function setRoom(data) {
    if (!roomRef) return Promise.resolve();
    return roomRef.update({ ...data, updatedAt: Date.now() });
  }

  function arm(wheelId) {
    return setRoom({ wheel: wheelId, armed: true, spinning: false, status: "waiting" });
  }

  function disarm() {
    return setRoom({ armed: false, status: "idle" });
  }

  function publishSpin(wheelId, segment, index) {
    return setRoom({
      wheel: wheelId,
      armed: false,
      spinning: false,
      status: "result",
      lastSpin: {
        wheel: wheelId,
        label: segment.resultLabel || segment.label,
        hint: segment.hint || "",
        emoji: segment.emoji || "",
        index,
        at: Date.now()
      }
    });
  }

  function setSpinning() {
    return setRoom({ spinning: true, status: "spinning" });
  }

  function resetRoom(wheelId) {
    return setRoom({ wheel: wheelId, armed: false, spinning: false, status: "idle", lastSpin: null });
  }

  function generateRoomId() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let id = "";
    for (let i = 0; i < 6; i++) id += chars[Math.floor(Math.random() * chars.length)];
    return id;
  }

  return { isReady, init, onRoom, arm, disarm, publishSpin, setSpinning, resetRoom, generateRoomId };
})();

window.AppUtils = {
  STORAGE_KEY: "mk_site_url",

  getParam(name) {
    return new URLSearchParams(location.search).get(name);
  },

  normalizeSiteUrl(url) {
    if (!url || typeof url !== "string") return "";
    let u = url.trim().replace(/\/+$/, "");
    if (!u) return "";
    if (!/^https:\/\//i.test(u)) return "";
    return u;
  },

  autoDetectFromLocation() {
    if (location.protocol !== "http:" && location.protocol !== "https:") return "";
    const path = location.pathname.replace(/\/[^/]*$/, "");
    return this.normalizeSiteUrl((location.origin + path).replace(/\/+$/, ""));
  },

  getConfiguredSiteUrl() {
    const fromFile = window.SITE_CONFIG && window.SITE_CONFIG.siteUrl;
    const fromStorage = localStorage.getItem(this.STORAGE_KEY);
    const fromLocation = this.autoDetectFromLocation();
    return this.normalizeSiteUrl(fromFile) || this.normalizeSiteUrl(fromStorage) || fromLocation || "";
  },

  bootstrapSiteUrl() {
    const existing = this.normalizeSiteUrl(window.SITE_CONFIG && window.SITE_CONFIG.siteUrl)
      || this.normalizeSiteUrl(localStorage.getItem(this.STORAGE_KEY));
    if (existing) return existing;

    const detected = this.autoDetectFromLocation();
    if (detected) {
      this.saveSiteUrl(detected);
      return detected;
    }
    return "";
  },

  saveSiteUrl(url) {
    const clean = this.normalizeSiteUrl(url);
    if (clean) localStorage.setItem(this.STORAGE_KEY, clean);
    else localStorage.removeItem(this.STORAGE_KEY);
    if (window.SITE_CONFIG) window.SITE_CONFIG.siteUrl = clean;
    return clean;
  },

  getSiteBase() {
    const configured = this.getConfiguredSiteUrl();
    if (configured) return configured;

    if (location.protocol === "http:" || location.protocol === "https:") {
      const path = location.pathname.replace(/\/[^/]*$/, "");
      return (location.origin + path).replace(/\/+$/, "");
    }

    return "";
  },

  hasPublicUrl() {
    return !!this.getSiteBase();
  },

  buildSubUrl(roomId, wheelId) {
    const base = this.getSiteBase();
    if (!base) return "";
    return `${base}/index.html?room=${encodeURIComponent(roomId)}&roue=${encodeURIComponent(wheelId)}&mode=soumis`;
  },

  buildKenzaUrl(roomId) {
    const base = this.getSiteBase();
    if (!base) return "";
    return `${base}/kenza.html?room=${encodeURIComponent(roomId)}`;
  },

  formatTime(ts) {
    if (!ts) return "—";
    return new Date(ts).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  }
};
