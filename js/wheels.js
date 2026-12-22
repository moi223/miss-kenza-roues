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
  let hint;

  if (isDon) {
    hint = "Tu choisis ton montant toi-même, sale tirelire chaude. Prends celui que tu peux assumer, paie maintenant et garde ton caleçon serré.";
  } else if (label === "5") {
    hint = "5 € en cagnotte. Petite somme, petite preuve : tu paies avec la queue dure, puis tu me remercies comme mon petit chien.";
  } else if (label === "10") {
    hint = "10 € en cagnotte. Tu aimes sentir ton portefeuille se vider pendant que je te fais bander : paie vite et reste à genoux.";
  } else if (label === "15") {
    hint = "15 € en cagnotte. Tu as osé tirer ce montant avec ta queue en feu : paie vite, sans négocier, puis remercie-moi bien.";
  } else if (label === "20") {
    hint = "20 € en cagnotte. Tu commences à comprendre ton rôle : verse pendant que je te fais attendre, puis reste à disposition.";
  } else if (label === "50") {
    hint = "50 € en cagnotte. Je viens de te coûter cher et ta queue aime ça : tu paies sans hésiter, puis tu attends mon prochain ordre.";
  } else if (label === "100") {
    hint = "100 € en cagnotte. Gros lot. Ton portefeuille vient de me choisir et ta queue vient de durcir : verse maintenant, prends ta preuve et remercie-moi comme il faut.";
  }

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
    title: "Miss Kenza<br>Action ou vérité",
    titleClass: "title-findom",
    infoTitle: "Miss Kenza décide",
    infoText: "Une action ou une vérité. Zéro excuse.",
    segments: [
      { label: "ACTION", color: "#ef6c86", hint: "Action. J'envoie l'ordre.", textMode: "radial", textColor: "#fff" },
      { label: "VÉRITÉ", color: "#b39ddb", hint: "Vérité. J'envoie les questions.", textMode: "radial", textColor: "#3a1f5a" },
      { label: "ACTION", color: "#5c6bc0", hint: "Action. J'envoie l'ordre.", textMode: "radial", textColor: "#fff" },
      { label: "VÉRITÉ", color: "#42a5f5", hint: "Vérité. J'envoie les questions.", textMode: "radial", textColor: "#fff" },
      { label: "ACTION", color: "#ec407a", hint: "Action. J'envoie l'ordre.", textMode: "radial", textColor: "#fff" },
      { label: "VÉRITÉ", color: "#ab47bc", hint: "Vérité. J'envoie les questions.", textMode: "radial", textColor: "#fff" },
      { label: "ACTION", color: "#26a69a", hint: "Action. J'envoie l'ordre.", textMode: "radial", textColor: "#fff" },
      { label: "VÉRITÉ", color: "#7e57c2", hint: "Vérité. J'envoie les questions.", textMode: "radial", textColor: "#fff" },
      { label: "ACTION", color: "#f06292", hint: "Action. J'envoie l'ordre.", textMode: "radial", textColor: "#fff" },
      { label: "VÉRITÉ", color: "#ff7043", hint: "Vérité. J'envoie les questions.", textMode: "radial", textColor: "#fff" },
      { label: "ACTION", color: "#8d6e63", hint: "Action. J'envoie l'ordre.", textMode: "radial", textColor: "#fff" },
      { label: "VÉRITÉ", color: "#78909c", hint: "Vérité. J'envoie les questions.", textMode: "radial", textColor: "#fff" }
    ],
    showEmoji: false,
    accent: "findom",
    theme: "findom",
    spinLabel: "Action ou vérité"
  },
  punitions: {
    title: "Miss Kenza<br>Punitions",
    titleClass: "title-findom",
    infoTitle: "Roue des punitions Miss Kenza",
    infoText: "Je lance. Tu encaisses. Pas de discussion, pas de négociation, preuve exigée.",
    segments: [
      { label: "PINCES", color: "#ffb347", emoji: "📎", hint: "Gage pinces. J'envoie l'ordre exact.", textMode: "arc", textColor: "#111" },
      { label: "CIRE", color: "#ffe066", emoji: "🕯️", hint: "Gage cire. J'envoie les détails.", textMode: "arc", textColor: "#111" },
      { label: "BOUCHE", color: "#ffb6b1", emoji: "🩲", hint: "Gage bouche. J'envoie la consigne.", textMode: "arc", textColor: "#111" },
      { label: "OBJET", color: "#5ecfc3", emoji: "🥕", hint: "Gage objet. J'envoie les détails.", textMode: "arc", textColor: "#111" },
      { label: "GLAÇONS", color: "#87ceeb", emoji: "🧊", hint: "Gage glaçons. J'envoie l'ordre.", textMode: "arc", textColor: "#111" },
      { label: "BRUSHAGE", color: "#7dce82", emoji: "🚽", hint: "Gage brosse. J'envoie la consigne.", textMode: "arc", textColor: "#111" },
      { label: "À QUATRE PATTES", color: "#7b9fd4", emoji: "🐶", hint: "Gage chien. J'envoie la posture exacte.", textMode: "arc", textColor: "#111" },
      { label: "OFFRANDE", color: "#c8a2e0", emoji: "💶", hint: "Gage offrande. J'envoie le montant.", textMode: "arc", textColor: "#111" }
    ],
    showEmoji: true,
    accent: "findom",
    theme: "punitions",
    spinLabel: "Tourner la roue"
  },
  findom: {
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
  moneyslave: {
    price: "7,00 €",
    title: "Roue<br>moneyslave",
    titleClass: "title-findom",
    infoTitle: "Roue moneyslave",
    infoText: "La roue décide combien tu te fais dépouiller. Exécution immédiate.",
    segments: [5, 10, 15, 5, 10, 15, 5, 10, 15, 5, 10, 15].map(findomSegment),
    showEmoji: false,
    accent: "findom",
    theme: "findom",
    spinLabel: "Tourner la roue",
    resultEmoji: "💵"
  },
  "moneyslave-hard": {
    price: "7,00 €",
    title: "Roue moneyslave<br>hard",
    titleClass: "title-findom",
    infoTitle: "Roue moneyslave hard",
    infoText: "Montants hauts. Pour les pigeons qui assument. Pas de pitié.",
    segments: [50, 150, 100, 50, 100, 150, 100, 50, 150, 50, 100, 50].map(findomSegment),
    showEmoji: false,
    accent: "findom",
    theme: "findom",
    spinLabel: "Tourner la roue",
    resultEmoji: "💰"
  },
  soumis: {
    price: "7,00 €",
    title: "La roue Du Soumis",
    titleClass: "title-soumis",
    infoTitle: "La roue du soumis",
    infoText: "14 cases. Ordres, snaps, cagnotte. Tu obéis au tirage.",
    segments: [
      { label: "1 photo fuck de moi", color: "#e53935", hint: "Photo qui te domine. Tu obéis.", textMode: "radial", textColor: "#fff" },
      { label: "1 ordre vocal sur snap", color: "#8e24aa", hint: "Vocal snap. Exécution immédiate.", textMode: "radial", textColor: "#fff" },
      { label: "1 ordre écrit sur snap", color: "#1a237e", hint: "Ordre écrit snap. Pas de ghost.", textMode: "radial", textColor: "#fff" },
      { label: "Snap à 4 pattes chien", color: "#3949ab", hint: "À quatre pattes. Maintenant.", textMode: "radial", textColor: "#fff" },
      { label: "15 € dans ma cagnotte", color: "#43a047", hint: "15€ cagnotte. Merci Madame.", textMode: "radial", textColor: "#fff" },
      { label: "5 € dans ma cagnotte", color: "#fb8c00", hint: "5€ cagnotte. Tu paies.", textMode: "radial", textColor: "#fff" },
      { label: "Assume ta taxe du soumis", color: "#d32f2f", hint: "Taxe du soumis. Sans négocier.", textMode: "radial", textColor: "#fff" },
      { label: "1 photo fuck de moi", color: "#ec407a", hint: "Photo. Tu supplies.", textMode: "radial", textColor: "#fff" },
      { label: "1 ordre vocal sur snap", color: "#7b1fa2", hint: "Vocal snap.", textMode: "radial", textColor: "#fff" },
      { label: "1 ordre écrit sur snap", color: "#283593", hint: "Ordre écrit snap.", textMode: "radial", textColor: "#fff" },
      { label: "Snap à 4 pattes chien", color: "#5c6bc0", hint: "Quatre pattes. Chien.", textMode: "radial", textColor: "#fff" },
      { label: "15 € dans ma cagnotte", color: "#26a69a", hint: "15€ cagnotte.", textMode: "radial", textColor: "#fff" },
      { label: "5 € dans ma cagnotte", color: "#66bb6a", hint: "5€ cagnotte.", textMode: "radial", textColor: "#fff" },
      { label: "Assume ta taxe du soumis", color: "#ff9800", hint: "Taxe du soumis.", textMode: "radial", textColor: "#fff" }
    ],
    showEmoji: false,
    accent: "soumis",
    theme: "soumis",
    spinLabel: "Je commande !"
  },
  roulette: {
    price: "6,92 €",
    title: "La roulette<br>de Kenza",
    titleClass: "title-findom",
    infoTitle: "La roulette de Kenza",
    infoText: "8 cases. Des lots… et des pièges. Tu assumes où ça tombe.",
    segments: [
      { label: "Perdu", color: "#880E4F", hint: "Perdu. Merci pour ton fric.", textMode: "radial", textColor: "#fff" },
      { label: "Paie mon café", color: "#F06292", hint: "Tu me paies mon café. Maintenant.", textMode: "radial", textColor: "#fff" },
      { label: "1 ordre écrit", color: "#7B1FA2", hint: "1 ordre écrit. Tu exécutes.", textMode: "radial", textColor: "#fff" },
      { label: "1 photo", color: "#EC407A", hint: "1 photo de moi. Tu mates et tu remercies.", textMode: "radial", textColor: "#fff" },
      { label: "Note ta bite", color: "#C2185B", hint: "Je note ta bite. Envoie.", textMode: "radial", textColor: "#fff" },
      { label: "Vocal humiliant (1 min)", color: "#FF82BE", hint: "1 min de vocal humiliant.", textMode: "radial", textColor: "#111" },
      { label: "5 min d'échange écrit", color: "#4A148C", hint: "5 min d'échange écrit avec moi.", textMode: "radial", textColor: "#fff" },
      { label: "1 vidéo Studio", color: "#E91E63", hint: "1 vidéo Studio au choix parmi ma sélection.", textMode: "radial", textColor: "#fff" }
    ],
    showEmoji: false,
    accent: "findom",
    theme: "findom",
    spinLabel: "Tourner la roue",
    resultEmoji: "🎰"
  }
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
