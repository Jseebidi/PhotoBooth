/**
 * PrismBooth — Studio Console Controller
 */

(function () {
  const { WORLDS, FILM_STOCKS, LAYOUTS, STRIP_STYLES, getWorld, getFilm, getLayout } = window.BOOTH_DATA;
  const AudioFX = window.BoothAudio;
  const Renderer = window.BoothRenderer;
  const GifEncoder = window.BoothGif;
  const Templates = window.BoothTemplates;

  const STORAGE_KEY = "prism_booth_settings_v2";

  // Ids that older links may still use in the address
  const THEME_ALIASES = { purikura: "tokyo" };

  const SHUTTER_TIMES = [0, 2, 3, 5, 10];
  const SHOT_PAUSES = ["short", "normal", "timer"];

  const state = {
    worldId: "bauhaus",
    filmId: "natural",
    layoutId: "strip4",
    stripIndex: 0,
    grain: true,
    leak: false,
    grid: true,
    mirror: true,
    flash: true,
    hostAutosave: false,
    autoWipe: true,
    countdownSeconds: 3,
    shotPause: "short",
    eventName: "Party Time",
    eventSub: formatToday(),
    cameraId: "default",
    customPalette: {
      backdrop: "#eef1ff",
      accent: "#a8553a",
      strip: "#ffffff",
      ink: "#141416",
    },
    sessionNo: 1,
    sourceMode: "none",
    stream: null,
    isCapturing: false,
    photos: [],
    stickers: [],
    doodles: [],
    selectedSticker: null,
    doodleMode: false,
    activeDoodleStroke: null,
    wipeSecondsLeft: 120,
    wipeInterval: null,
    virtualAnimId: null,
    virtualPoseSeed: 0,
    template: {
      templateId: "y2k-sticker",
      printMode: "single",
      presetId: "pink-gingham",
      bgColor: "#ff9ebb",
      borderColor: "#ffffff",
      textColor: "#ffffff",
      stickers: {
        sparkles: true,
        smiley: true,
        vinyl: true,
        lightning: true,
        daisy: true,
        mushroom: true,
        bubble: true,
        heart: true,
      },
      title: "",
      scriptOverlay: "",
      bubbleTag: "",
      date: "",
      time: "",
      row: "",
      seat: "",
      admission: "",
      tagline: "",
      brand: "",
      subbrand: "",
      fontFamily: "'Shrikhand', cursive",
      fxBold: true,
      fxOutline: true,
      fxCurved: true,
      fontScale: 1,
    },
  };

  // Strip styling kept between visits. Captions are left out so the next guest starts blank.
  const SAVED_TEMPLATE_KEYS = [
    "templateId", "printMode", "presetId", "bgColor", "borderColor", "textColor",
    "stickers", "fontFamily", "fxBold", "fxOutline", "fxCurved", "fontScale",
  ];

  const el = {
    irisStage: document.getElementById("iris-stage"),
    flashOverlay: document.getElementById("flash-overlay"),
    worldPills: document.getElementById("world-pills"),
    plaqueSub: document.getElementById("plaque-sub"),
    statusLed: document.getElementById("status-led"),
    statusText: document.getElementById("status-text"),
    sessionCounter: document.getElementById("session-counter"),
    btnMirror: document.getElementById("btn-mirror"),
    mirrorLabel: document.getElementById("mirror-label"),
    viewfinderScreen: document.getElementById("viewfinder-screen"),
    cameraVideo: document.getElementById("camera-video"),
    virtualCanvas: document.getElementById("virtual-camera-canvas"),
    vfFxLayer: document.getElementById("vf-fx-layer"),
    vfLeakLayer: document.getElementById("vf-leak-layer"),
    vfGridOverlay: document.getElementById("vf-grid-overlay"),
    vfRec: document.getElementById("vf-rec"),
    vfFilmBadge: document.getElementById("vf-film-badge"),
    countdownOverlay: document.getElementById("countdown-overlay"),
    countdownNum: document.getElementById("countdown-num"),
    countdownPose: document.getElementById("countdown-pose"),
    cameraFallback: document.getElementById("camera-fallback"),
    filmstripFrames: document.getElementById("filmstrip-frames"),
    btnSwitchVirtual: document.getElementById("btn-switch-virtual"),
    autoWipePill: document.getElementById("auto-wipe-pill"),
    wipeCountdown: document.getElementById("wipe-countdown"),

    filmGrid: document.getElementById("film-grid"),
    toggleGrain: document.getElementById("toggle-grain"),
    toggleLeak: document.getElementById("toggle-leak"),
    toggleGrid: document.getElementById("toggle-grid"),
    layoutPills: document.getElementById("layout-pills"),
    stripStyleName: document.getElementById("strip-style-name"),
    stripStyleDesc: document.getElementById("strip-style-desc"),
    btnCustomColors: document.getElementById("btn-custom-colors"),
    templateCategories: document.getElementById("template-categories"),
    templateTabs: document.getElementById("template-tabs"),
    printModeRow: document.getElementById("print-mode-row"),
    tplPresetsWrap: document.getElementById("tpl-presets-wrap"),
    tplPresetSwatches: document.getElementById("tpl-preset-swatches"),
    tplColorBg: document.getElementById("tpl-color-bg"),
    tplColorBorder: document.getElementById("tpl-color-border"),
    tplColorText: document.getElementById("tpl-color-text"),
    tplStickersWrap: document.getElementById("tpl-stickers-wrap"),
    tplStickerToggles: document.getElementById("tpl-sticker-toggles"),
    classicFormatControls: document.getElementById("classic-format-controls"),
    tplTitle: document.getElementById("tpl-title"),
    tplScriptOverlay: document.getElementById("tpl-script-overlay"),
    tplBubbleTag: document.getElementById("tpl-bubble-tag"),
    tplDate: document.getElementById("tpl-date"),
    tplTime: document.getElementById("tpl-time"),
    tplRow: document.getElementById("tpl-row"),
    tplSeat: document.getElementById("tpl-seat"),
    tplAdmission: document.getElementById("tpl-admission"),
    tplTagline: document.getElementById("tpl-tagline"),
    tplBrand: document.getElementById("tpl-brand"),
    tplSubbrand: document.getElementById("tpl-subbrand"),
    tplFont: document.getElementById("tpl-font"),
    tplFontScale: document.getElementById("tpl-font-scale"),
    tplFontScaleValue: document.getElementById("tpl-font-scale-value"),
    tplFxBold: document.getElementById("tpl-fx-bold"),
    tplFxOutline: document.getElementById("tpl-fx-outline"),
    tplFxCurved: document.getElementById("tpl-fx-curved"),
    btnShutter: document.getElementById("btn-shutter-release"),
    btnInstantSnap: document.getElementById("btn-instant-snap"),
    btnCancelCapture: document.getElementById("btn-cancel-capture"),
    shutterTimerPills: document.getElementById("shutter-timer-pills"),
    shotPausePills: document.getElementById("shot-pause-pills"),

    // Live Proofing & Darkroom
    proofModeTitle: document.getElementById("proof-mode-title"),
    btnNewSession: document.getElementById("btn-new-session"),
    liveProofCanvas: document.getElementById("live-proof-canvas"),
    proofPreNote: document.getElementById("proof-pre-note"),
    darkroomTools: document.getElementById("darkroom-tools"),
    retakeChips: document.getElementById("retake-chips"),
    stickerPalette: document.getElementById("sticker-palette"),
    btnToggleDoodle: document.getElementById("btn-toggle-doodle"),
    doodleHint: document.getElementById("doodle-hint"),

    // Header / Modals
    btnSound: document.getElementById("btn-sound"),
    modalPreview: document.getElementById("modal-preview"),
    modalStripCanvas: document.getElementById("modal-strip-canvas"),
    modalStripLabel: document.getElementById("modal-strip-label"),
    modalSettings: document.getElementById("modal-settings"),
    modalInfo: document.getElementById("modal-info"),
    modalInfoTitle: document.getElementById("modal-info-title"),
    modalInfoBody: document.getElementById("modal-info-body"),
    modalSavePrint: document.getElementById("modal-save-print"),
    modalSaveTitle: document.getElementById("modal-save-title"),
    saveModalHint: document.getElementById("save-modal-hint"),
    savePreviewImg: document.getElementById("save-preview-img"),
    saveDirectLink: document.getElementById("save-direct-link"),
    btnModalShare: document.getElementById("btn-modal-share"),
    toast: document.getElementById("toast"),

    // Settings
    settingEventName: document.getElementById("setting-event-name"),
    settingEventSub: document.getElementById("setting-event-sub"),
    settingCamera: document.getElementById("setting-camera"),
    settingMirror: document.getElementById("setting-mirror"),
    settingFlash: document.getElementById("setting-flash"),
    settingHostAutosave: document.getElementById("setting-host-autosave"),
    settingAutoWipe: document.getElementById("setting-auto-wipe"),
    colorBackdrop: document.getElementById("color-backdrop"),
    colorAccent: document.getElementById("color-accent"),
    colorStrip: document.getElementById("color-strip"),
    colorInk: document.getElementById("color-ink"),
  };

  function formatToday() {
    try {
      return new Date().toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
    } catch {
      return "2026";
    }
  }

  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => {
      el.toast.hidden = true;
    }, 2500);
  }

  function isDarkroomOpen() {
    return !el.darkroomTools.hidden;
  }

  // =========================================================================
  // Settings Persistence
  // =========================================================================

  function loadSettings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (typeof saved.eventName === "string") state.eventName = saved.eventName;
      if (typeof saved.eventSub === "string") state.eventSub = saved.eventSub;
      if (typeof saved.countdownSeconds === "number") {
        // Older visits could save any length from 1 to 10; move those up to the next option
        state.countdownSeconds = SHUTTER_TIMES.find((t) => t >= saved.countdownSeconds) ?? 10;
      }
      if (SHOT_PAUSES.includes(saved.shotPause)) state.shotPause = saved.shotPause;
      if (typeof saved.mirror === "boolean") state.mirror = saved.mirror;
      if (typeof saved.flash === "boolean") state.flash = saved.flash;
      if (typeof saved.hostAutosave === "boolean") state.hostAutosave = saved.hostAutosave;
      if (typeof saved.autoWipe === "boolean") state.autoWipe = saved.autoWipe;
      if (typeof saved.grain === "boolean") state.grain = saved.grain;
      if (typeof saved.leak === "boolean") state.leak = saved.leak;
      if (typeof saved.grid === "boolean") state.grid = saved.grid;
      if (typeof saved.sessionNo === "number") state.sessionNo = saved.sessionNo;
      if (WORLDS.some((w) => w.id === saved.themeId)) state.worldId = saved.themeId;
      if (saved.customPalette) {
        state.customPalette = { ...state.customPalette, ...saved.customPalette };
        // The old bright default, never changed by the visitor
        if (saved.customPalette.backdrop === "#eef1ff" && saved.customPalette.accent === "#ff4d1c") {
          state.customPalette.accent = "#a8553a";
        }
      }
      if (saved.template && TEMPLATE_IDS.includes(saved.template.templateId)) {
        for (const key of SAVED_TEMPLATE_KEYS) {
          if (typeof saved.template[key] === typeof state.template[key]) state.template[key] = saved.template[key];
        }
      }
    } catch {
      // Ignore
    }
  }

  function saveSettings() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          eventName: state.eventName,
          eventSub: state.eventSub,
          countdownSeconds: state.countdownSeconds,
          shotPause: state.shotPause,
          mirror: state.mirror,
          flash: state.flash,
          hostAutosave: state.hostAutosave,
          autoWipe: state.autoWipe,
          grain: state.grain,
          leak: state.leak,
          grid: state.grid,
          sessionNo: state.sessionNo,
          themeId: state.worldId,
          customPalette: state.customPalette,
          template: Object.fromEntries(SAVED_TEMPLATE_KEYS.map((key) => [key, state.template[key]])),
        })
      );
    } catch {
      // Ignore
    }
  }

  // =========================================================================
  // Worlds, Films, Formats & Proofing
  // =========================================================================

  /** Dark or white text, whichever contrasts more with a hex background. */
  function readableInk(hex) {
    const [r, g, b] = [1, 3, 5].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.19 ? "#10162f" : "#ffffff";
  }

  function applyCustomCssVars() {
    const root = document.documentElement;
    root.style.setProperty("--custom-backdrop", state.customPalette.backdrop);
    root.style.setProperty("--custom-accent", state.customPalette.accent);
    root.style.setProperty("--custom-backdrop-text", readableInk(state.customPalette.backdrop));
    root.style.setProperty("--custom-accent-text", readableInk(state.customPalette.accent));
  }

  /** Theme named in the address, if any. */
  function themeFromHash() {
    const id = window.location.hash.replace("#", "").toLowerCase();
    const themeId = THEME_ALIASES[id] || id;
    return WORLDS.some((w) => w.id === themeId) ? themeId : null;
  }

  function selectWorld(worldId, applyDefaults = true) {
    const world = getWorld(worldId);
    state.worldId = world.id;
    document.documentElement.setAttribute("data-theme", world.id);
    if (window.location.hash !== `#${world.id}`) {
      history.replaceState(null, "", `#${world.id}`);
    }

    el.plaqueSub.textContent = state.eventName || "Party Time";
    el.btnCustomColors.hidden = world.id !== "custom";

    if (applyDefaults) {
      state.filmId = world.defaultFilm;
      if (!isDarkroomOpen()) state.layoutId = world.defaultLayout;
      state.stripIndex = world.defaultStripIndex ?? 0;
    }

    applyCustomCssVars();
    renderWorldPills();
    renderFilmGrid();
    renderLayoutPills();
    renderStickerPalette();
    updateViewfinderLook();
    renderFilmstripTray();
    renderProofWall();
    // The Virtual Studio repaints on the next frame, so the print needs its new backdrop then
    if (state.sourceMode === "virtual") requestAnimationFrame(renderProofWall);
    saveSettings();
  }

  function renderWorldPills() {
    if (!el.worldPills.childElementCount) {
      WORLDS.forEach((w) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "world-pill";
        btn.dataset.theme = w.id;
        btn.setAttribute("role", "tab");
        btn.innerHTML = `<span class="world-swatch" style="background: linear-gradient(135deg, ${w.swatchA} 50%, ${w.swatchB} 50%);"></span><span>${w.name}</span>`;
        btn.addEventListener("click", () => selectWorld(w.id, true));
        el.worldPills.appendChild(btn);
      });
    }
    [...el.worldPills.children].forEach((btn) => {
      const active = btn.dataset.theme === state.worldId;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
      if (active) {
        const track = el.worldPills;
        track.scrollTo({ left: btn.offsetLeft - (track.clientWidth - btn.offsetWidth) / 2, behavior: "smooth" });
      }
    });
  }

  /** Stand-in portraits so film and strip choices show a picture before any photo exists. */
  let samplePhotos = null;
  function getSamplePhotos() {
    samplePhotos ??= ["#ffc928", "#7fc8f8", "#ff9bb8", "#9ad9a5"].map((color, i) => {
      const c = document.createElement("canvas");
      c.width = 480;
      c.height = 360;
      const ctx = c.getContext("2d");
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.scale(0.5, 0.5);
      drawBoothCharacter(ctx, 340 + (i % 2) * 30, 490 - i * 8, 1, "#ffd8be", "#18191d", i * 1.7, 0);
      drawBoothCharacter(ctx, 620 - (i % 2) * 30, 500 + i * 6, 0.94, "#c98d66", "#2046ff", i * 1.7, 1);
      return c;
    });
    return samplePhotos;
  }

  function renderStripThumb(tplId) {
    const canvas = el.templateTabs.querySelector(`[data-template="${tplId}"] canvas`);
    const shared = {
      filmStock: getFilm("natural"),
      useGrain: false,
      useLeak: false,
      photos: getSamplePhotos(),
      fallbackSource: null,
    };
    if (tplId === "classic") {
      Renderer.renderPrint(canvas, {
        ...buildClassicRenderOptions(0.25),
        ...shared,
        layoutId: "strip4",
        stripStyle: STRIP_STYLES[0],
        fontScale: 1,
        stickers: [],
        doodles: [],
      });
      return;
    }
    Templates.renderTemplate(canvas, {
      ...state.template,
      templateId: tplId,
      ...getTemplateDefaults(tplId),
      ...shared,
      printMode: "single",
      stickersOverlay: [],
      doodles: [],
      fontScale: 1,
      scale: 0.25,
    });
  }

  function renderTemplateThumbs() {
    if (!Templates) return;
    TEMPLATE_IDS.forEach((tplId) => {
      renderStripThumb(tplId);
      loadTemplateFonts(tplId, () => renderStripThumb(tplId));
    });
  }

  function renderFilmGrid() {
    el.filmGrid.innerHTML = "";
    FILM_STOCKS.forEach((f) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "film-chip" + (f.id === state.filmId ? " is-active" : "");
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", String(f.id === state.filmId));
      const thumb = document.createElement("canvas");
      thumb.width = 160;
      thumb.height = 120;
      Renderer.drawFilmPhoto(thumb.getContext("2d"), getSamplePhotos()[0], { x: 0, y: 0, w: 160, h: 120 }, f, false, false);
      const name = document.createElement("span");
      name.textContent = f.name;
      btn.append(thumb, name);
      btn.addEventListener("click", () => {
        state.filmId = f.id;
        renderFilmGrid();
        updateViewfinderLook();
        renderProofWall();
      });
      el.filmGrid.appendChild(btn);
    });
  }

  function renderLayoutPills() {
    el.layoutPills.innerHTML = "";
    LAYOUTS.forEach((l) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "layout-pill" + (l.id === state.layoutId ? " is-active" : "");
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", String(l.id === state.layoutId));
      btn.textContent = l.name;
      btn.title = l.desc;
      btn.addEventListener("click", () => {
        state.layoutId = l.id;
        renderLayoutPills();
        renderFilmstripTray();
        renderProofWall();
      });
      el.layoutPills.appendChild(btn);
    });
  }

  function updateViewfinderLook() {
    const film = getFilm(state.filmId);
    el.cameraVideo.style.filter = film.cssFilter;
    el.virtualCanvas.style.filter = film.cssFilter;
    el.vfFilmBadge.textContent = film.short;
    el.vfFxLayer.classList.toggle("has-scanlines", Boolean(film.scanlines));
    el.vfFxLayer.style.backgroundColor = film.tint || "transparent";
    el.vfLeakLayer.hidden = !state.leak;
    el.vfGridOverlay.hidden = !state.grid;

    el.viewfinderScreen.classList.toggle("is-mirrored", state.mirror);
    el.mirrorLabel.textContent = state.mirror ? "Mirrored" : "Normal";
  }

  function getActiveShotCount() {
    const tpl = state.template.templateId;
    const libraryTemplate = Templates?.getLibraryTemplate(tpl);
    if (libraryTemplate) return libraryTemplate.photoCount;
    if (tpl === "archive-ticket" || tpl === "boarding-pass") return 3;
    if (tpl === "classic") return getLayout(state.layoutId).shots;
    return 4;
  }

  function loadSingleFileIntoSlot(file, slotIndex) {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement("canvas");
        c.width = 960;
        c.height = 720;
        const ctx = c.getContext("2d");
        const srcRatio = img.width / img.height;
        const dstRatio = c.width / c.height;
        let dw, dh, ox, oy;
        if (srcRatio > dstRatio) {
          dh = c.height;
          dw = dh * srcRatio;
          ox = (c.width - dw) / 2;
          oy = 0;
        } else {
          dw = c.width;
          dh = dw / srcRatio;
          ox = 0;
          oy = (c.height - dh) / 2;
        }
        ctx.drawImage(img, ox, oy, dw, dh);
        state.photos[slotIndex] = c;
        renderFilmstripTray();
        renderProofWall();
        const total = getActiveShotCount();
        const filled = state.photos.filter(Boolean).length;
        if (filled >= total && !isDarkroomOpen()) {
          enterDarkroomMode();
        }
        showToast(`Photo loaded into slot #0${slotIndex + 1}`);
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  function renderFilmstripTray() {
    const shots = getActiveShotCount();
    el.filmstripFrames.innerHTML = "";
    el.filmstripFrames.style.setProperty("--shots", shots);
    for (let i = 0; i < shots; i++) {
      const slot = document.createElement("div");
      slot.className = "film-slot" + (state.photos[i] ? " is-filled" : "");
      slot.title = `Click or drop image to fill slot #0${i + 1}`;
      if (state.photos[i]) {
        const img = document.createElement("img");
        img.src = state.photos[i].toDataURL("image/jpeg", 0.72);
        img.alt = `Frame ${i + 1}`;
        slot.appendChild(img);
        const badge = document.createElement("span");
        badge.className = "slot-badge";
        badge.textContent = String(i + 1);
        slot.appendChild(badge);
      } else {
        slot.textContent = String(i + 1);
      }

      slot.addEventListener("click", () => {
        const picker = document.createElement("input");
        picker.type = "file";
        picker.accept = "image/*";
        picker.onchange = (e) => {
          const f = e.target.files?.[0];
          if (f) loadSingleFileIntoSlot(f, i);
        };
        picker.click();
      });

      slot.addEventListener("dragover", (e) => {
        e.preventDefault();
        slot.classList.add("is-drop-hover");
      });
      slot.addEventListener("dragleave", () => slot.classList.remove("is-drop-hover"));
      slot.addEventListener("drop", (e) => {
        e.preventDefault();
        slot.classList.remove("is-drop-hover");
        const f = e.dataTransfer?.files?.[0];
        if (f) loadSingleFileIntoSlot(f, i);
      });

      el.filmstripFrames.appendChild(slot);
    }
  }

  function getActiveSourceElement() {
    if (state.sourceMode === "camera" && el.cameraVideo.readyState >= 2) return el.cameraVideo;
    if (state.sourceMode === "virtual") return el.virtualCanvas;
    return null;
  }

  function buildTemplateRenderOptions(scale, template = state.template) {
    return {
      ...template,
      filmStock: getFilm(state.filmId),
      useGrain: state.grain,
      useLeak: state.leak,
      photos: state.photos,
      fallbackSource: isDarkroomOpen() ? null : getActiveSourceElement(),
      stickersOverlay: state.stickers,
      doodles: state.doodles,
      scale,
    };
  }

  function buildClassicRenderOptions(scale) {
    return {
      layoutId: state.layoutId,
      stripStyle: STRIP_STYLES[state.stripIndex] || STRIP_STYLES[0],
      filmStock: getFilm(state.filmId),
      useGrain: state.grain,
      useLeak: state.leak,
      photos: state.photos,
      fallbackSource: isDarkroomOpen() ? null : getActiveSourceElement(),
      eventName: state.eventName,
      eventSub: state.eventSub,
      sessionNo: state.sessionNo,
      customPalette: state.customPalette,
      stickers: state.stickers,
      doodles: state.doodles,
      fontScale: state.template.fontScale,
      scale,
    };
  }

  // Preview while a colour or slider is dragged: at most one redraw per frame, reusing filtered photos
  let dragPreviewFrame = 0;
  let dragPreviewCache = null;

  function scheduleDragPreview() {
    cancelAnimationFrame(dragPreviewFrame);
    dragPreviewFrame = requestAnimationFrame(() => {
      dragPreviewFrame = 0;
      dragPreviewCache ??= new Map();
      if (state.template.templateId === "classic" || !Templates) {
        Renderer.renderPrint(el.liveProofCanvas, {
          ...buildClassicRenderOptions(0.62),
          photoCache: dragPreviewCache,
        });
        return;
      }
      Templates.renderTemplate(el.liveProofCanvas, {
        ...buildTemplateRenderOptions(0.34),
        photoCache: dragPreviewCache,
      });
    });
  }

  function endDragPreview() {
    cancelAnimationFrame(dragPreviewFrame);
    dragPreviewFrame = 0;
    dragPreviewCache = null;
  }

  function renderProofWall() {
    // A full render replaces any drag preview and drops its cached photos
    endDragPreview();
    const tplId = state.template.templateId;
    if (tplId !== "classic" && Templates) {
      Templates.renderTemplate(el.liveProofCanvas, buildTemplateRenderOptions(0.34));
      renderProofModal();
      return;
    }

    const stripStyle = STRIP_STYLES[state.stripIndex] || STRIP_STYLES[0];
    el.stripStyleName.textContent = stripStyle.name;
    el.stripStyleDesc.textContent = stripStyle.desc;

    Renderer.renderPrint(el.liveProofCanvas, buildClassicRenderOptions(0.62));
    renderProofModal();
  }

  // =========================================================================
  // Full-Scale Proof modal: browse templates, commit only on "Use this frame"
  // =========================================================================

  // The template cards define which templates exist and their order
  const TEMPLATE_IDS = [...el.templateTabs.querySelectorAll(".tpl-tab")].map((btn) => btn.dataset.template);
  let proofIndex = 0;

  function openProofModal() {
    proofIndex = Math.max(0, TEMPLATE_IDS.indexOf(state.template.templateId));
    openModal(el.modalPreview);
    renderProofModal();
  }

  function renderProofModal() {
    if (el.modalPreview.hidden) return;
    const tplId = TEMPLATE_IDS[proofIndex];
    if (tplId === "classic" || !Templates) {
      Renderer.renderPrint(el.modalStripCanvas, buildClassicRenderOptions(0.56));
    } else {
      // The applied template keeps the guest's edits; others show their defaults
      const template =
        tplId === state.template.templateId
          ? state.template
          : { ...state.template, templateId: tplId, ...getTemplateDefaults(tplId) };
      Templates.renderTemplate(el.modalStripCanvas, buildTemplateRenderOptions(0.3, template));
    }
    el.modalStripLabel.textContent = `300 DPI — ${tplId.toUpperCase()}`;
  }

  function cycleProofTemplate(delta) {
    proofIndex = (proofIndex + delta + TEMPLATE_IDS.length) % TEMPLATE_IDS.length;
    renderProofModal();
    loadTemplateFonts(TEMPLATE_IDS[proofIndex], renderProofModal);
  }

  function useProofTemplate() {
    const tplId = TEMPLATE_IDS[proofIndex];
    closeModal(el.modalPreview);
    if (tplId !== state.template.templateId) applyTemplateDefaults(tplId);
  }

  function cycleStripStyle(delta) {
    state.stripIndex = (state.stripIndex + delta + STRIP_STYLES.length) % STRIP_STYLES.length;
    renderProofWall();
  }

  // =========================================================================
  // Camera & Virtual Studio
  // =========================================================================

  async function refreshCameraList() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return;
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const cams = devices.filter((d) => d.kind === "videoinput");
      el.settingCamera.innerHTML = '<option value="default">Default Webcam</option>';
      cams.forEach((cam, idx) => {
        const opt = document.createElement("option");
        opt.value = cam.deviceId;
        opt.textContent = cam.label || `Camera ${idx + 1}`;
        if (cam.deviceId === state.cameraId) opt.selected = true;
        el.settingCamera.appendChild(opt);
      });
    } catch {
      // Ignore
    }
  }

  async function startRealCamera() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showToast("Webcam API unavailable — launching Virtual Studio!");
      startVirtualStudio();
      return;
    }
    try {
      stopCameraStream();
      const videoConstraint =
        state.cameraId && state.cameraId !== "default"
          ? { deviceId: { exact: state.cameraId }, width: { ideal: 1280 }, height: { ideal: 960 } }
          : { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 960 } };

      const stream = await navigator.mediaDevices.getUserMedia({ video: videoConstraint, audio: false });
      state.stream = stream;
      state.sourceMode = "camera";
      stopVirtualStudio();
      el.cameraVideo.srcObject = stream;
      await el.cameraVideo.play();
      el.viewfinderScreen.classList.remove("is-virtual");
      el.cameraFallback.hidden = true;
      el.vfRec.textContent = "Webcam";
      el.btnSwitchVirtual.textContent = "Use Virtual Studio";
      await refreshCameraList();
      renderProofWall();
      showToast("Webcam active!");
    } catch {
      showToast("Camera blocked or unavailable — try Virtual Studio or Import!");
    }
  }

  function stopCameraStream() {
    if (state.stream) {
      state.stream.getTracks().forEach((t) => t.stop());
      state.stream = null;
    }
  }

  function startVirtualStudio() {
    stopCameraStream();
    state.sourceMode = "virtual";
    el.viewfinderScreen.classList.add("is-virtual");
    el.cameraFallback.hidden = true;
    el.vfRec.textContent = "Virtual Studio";
    el.btnSwitchVirtual.textContent = "Connect Webcam";

    if (state.virtualAnimId) return;
    const ctx = el.virtualCanvas.getContext("2d");

    function drawFrame(now) {
      const t = now * 0.001;
      const w = el.virtualCanvas.width;
      const h = el.virtualCanvas.height;
      const world = getWorld(state.worldId);

      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, world.swatchA);
      grad.addColorStop(1, world.swatchB);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Geometric Bauhaus shapes in studio background
      ctx.fillStyle = "rgba(255,255,255,0.12)";
      for (let i = 0; i < 6; i++) {
        const bx = ((Math.sin(t * 0.5 + i * 1.3) + 1) * 0.5) * w;
        const by = ((Math.cos(t * 0.4 + i * 1.8) + 1) * 0.5) * h;
        ctx.beginPath();
        ctx.arc(bx, by, 32 + (i % 3) * 20, 0, Math.PI * 2);
        ctx.fill();
      }

      const bounceA = Math.sin(t * 2.6 + state.virtualPoseSeed) * 10;
      const bounceB = Math.cos(t * 2.2 + state.virtualPoseSeed) * 10;
      drawBoothCharacter(ctx, w * 0.36, h * 0.68 + bounceA, 1.0, "#ffd8be", "#18191d", t, 0);
      drawBoothCharacter(ctx, w * 0.64, h * 0.70 + bounceB, 0.94, "#f4c2a1", "#2046ff", t, 1);

      ctx.font = "44px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(world.stickers[0], w * 0.16, h * 0.26 + Math.sin(t * 3) * 10);
      ctx.fillText(world.stickers[3], w * 0.84, h * 0.24 + Math.cos(t * 2.7) * 10);

      state.virtualAnimId = requestAnimationFrame(drawFrame);
    }

    state.virtualAnimId = requestAnimationFrame(drawFrame);
    renderProofWall();
  }

  function drawBoothCharacter(ctx, cx, cy, scale, skin, outfit, t, variant) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    ctx.fillStyle = outfit;
    ctx.beginPath();
    ctx.ellipse(0, 145, 115, 110, 0, Math.PI, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = skin;
    ctx.beginPath();
    ctx.arc(0, -10, 74, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = variant === 0 ? "#18161a" : "#6b331d";
    ctx.beginPath();
    ctx.arc(0, -28, 76, Math.PI * 0.95, Math.PI * 2.05);
    ctx.fill();

    if (variant === 0) {
      ctx.fillStyle = "#16161a";
      ctx.fillRect(-52, -26, 44, 24);
      ctx.fillRect(8, -26, 44, 24);
      ctx.fillRect(-8, -18, 16, 5);
    } else {
      ctx.fillStyle = "#1a1518";
      ctx.beginPath();
      ctx.arc(-24, -14, 7, 0, Math.PI * 2);
      ctx.arc(24, -14, 7, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = "#5c2529";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(0, 8, 22, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();

    const wave = Math.sin(t * 3.5 + variant * 2) * 0.15;
    ctx.save();
    ctx.translate(variant === 0 ? -95 : 95, 45);
    ctx.rotate(wave);
    ctx.fillStyle = skin;
    ctx.beginPath();
    ctx.arc(0, 0, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(-10, -34, 7, 26);
    ctx.fillRect(3, -34, 7, 26);
    ctx.restore();

    ctx.restore();
  }

  function stopVirtualStudio() {
    if (state.virtualAnimId) {
      cancelAnimationFrame(state.virtualAnimId);
      state.virtualAnimId = null;
    }
  }

  function handleUploadedFiles(fileList) {
    const files = Array.from(fileList || []).filter((f) => f.type.startsWith("image/"));
    if (!files.length) return;
    cancelCapture();

    const maxNeeded = getActiveShotCount();
    const loaded = [];
    let remaining = Math.min(files.length, maxNeeded);

    files.slice(0, maxNeeded).forEach((file, idx) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const c = document.createElement("canvas");
          c.width = 960;
          c.height = 720;
          const ctx = c.getContext("2d");
          const srcRatio = img.width / img.height;
          const dstRatio = c.width / c.height;
          let dw, dh, ox, oy;
          if (srcRatio > dstRatio) {
            dh = c.height;
            dw = dh * srcRatio;
            ox = (c.width - dw) / 2;
            oy = 0;
          } else {
            dw = c.width;
            dh = dw / srcRatio;
            ox = 0;
            oy = (c.height - dh) / 2;
          }
          ctx.drawImage(img, ox, oy, dw, dh);
          loaded[idx] = c;
          remaining--;
          if (remaining === 0) {
            state.photos = [];
            for (let i = 0; i < maxNeeded; i++) {
              state.photos.push(loaded[i % loaded.length]);
            }
            renderFilmstripTray();
            enterDarkroomMode();
            showToast(`Loaded ${loaded.length} photo(s) onto print sheet!`);
          }
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  // =========================================================================
  // Capture Sequence & Single-Frame Retake
  // =========================================================================

  function setBusyStatus(busy, text) {
    el.statusLed.classList.toggle("is-busy", busy);
    el.statusText.textContent = text;
  }

  function triggerFlash() {
    if (!state.flash) return;
    el.flashOverlay.classList.add("is-flashing");
    requestAnimationFrame(() => {
      setTimeout(() => el.flashOverlay.classList.remove("is-flashing"), 90);
    });
  }

  function captureSingleCanvasFrame() {
    const src = getActiveSourceElement();
    if (!src) return null;
    const c = document.createElement("canvas");
    c.width = 960;
    c.height = 720;
    const ctx = c.getContext("2d");

    // Preserve aspect ratio with center-crop (object-fit: cover) so portrait mobile cameras aren't stretched wide
    const srcW = src.videoWidth || src.width || c.width;
    const srcH = src.videoHeight || src.height || c.height;
    const srcRatio = srcW / srcH;
    const dstRatio = c.width / c.height;
    let sx = 0, sy = 0, sw = srcW, sh = srcH;
    if (srcRatio > dstRatio) {
      sw = srcH * dstRatio;
      sx = (srcW - sw) / 2;
    } else if (srcRatio < dstRatio) {
      sh = srcW / dstRatio;
      sy = (srcH - sh) / 2;
    }

    ctx.save();
    if (state.mirror) {
      ctx.translate(c.width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(src, sx, sy, sw, sh, 0, 0, c.width, c.height);
    ctx.restore();
    state.virtualPoseSeed += 1.7;
    return c;
  }

  // Aborting this stops the running sequence and clears whichever timeout it is waiting on
  let captureController = null;

  function sleep(ms, signal) {
    return new Promise((resolve, reject) => {
      const onAbort = () => {
        clearTimeout(timer);
        reject(signal.reason);
      };
      const timer = setTimeout(() => {
        signal?.removeEventListener("abort", onAbort);
        resolve();
      }, ms);
      signal?.addEventListener("abort", onAbort, { once: true });
    });
  }

  function setCapturing(capturing) {
    state.isCapturing = capturing;
    el.btnShutter.disabled = capturing;
    el.btnInstantSnap.hidden = capturing;
    el.btnCancelCapture.hidden = !capturing;
    if (!capturing) el.countdownOverlay.hidden = true;
    syncTimerPills();
  }

  function syncTimerPills() {
    const sync = (group, value) => {
      group.querySelectorAll(".timer-pill").forEach((pill) => {
        const active = pill.dataset.value === String(value);
        pill.classList.toggle("is-active", active);
        pill.setAttribute("aria-pressed", String(active));
        pill.disabled = state.isCapturing;
      });
    };
    sync(el.shutterTimerPills, state.countdownSeconds);
    sync(el.shotPausePills, state.shotPause);
  }

  function getShotPauseMs() {
    if (state.shotPause === "normal") return 2000;
    // An instant timer still needs a moment between frames, or they would all be the same pose
    if (state.shotPause === "timer") return Math.max(1, state.countdownSeconds) * 1000;
    return 1000;
  }

  function cancelCapture() {
    if (!captureController) return;
    const controller = captureController;
    captureController = null;
    setCapturing(false);
    controller.abort();
  }

  /** Runs a capture with the controls locked. Resolves to false if it was canceled. */
  async function runCapture(statusText, work) {
    const controller = new AbortController();
    const { signal } = controller;
    captureController = controller;
    setCapturing(true);
    setBusyStatus(true, statusText);
    stopPrivacyTimer();
    try {
      if (!getActiveSourceElement()) {
        startVirtualStudio();
        await sleep(160, signal);
      }
      await work(signal);
      return true;
    } catch (err) {
      if (signal.aborted) return false;
      throw err;
    } finally {
      if (captureController === controller) {
        captureController = null;
        setCapturing(false);
      }
    }
  }

  function showCountdownNumber(text) {
    el.countdownNum.textContent = text;
    el.countdownNum.classList.remove("is-pulsing");
    void el.countdownNum.offsetWidth; // Restarts the animation for each number
    el.countdownNum.classList.add("is-pulsing");
  }

  async function runCountdownAndShoot(poseLabel, signal) {
    if (state.countdownSeconds > 0) {
      el.countdownPose.textContent = poseLabel;
      el.countdownOverlay.hidden = false;
      for (let sec = state.countdownSeconds; sec >= 1; sec--) {
        showCountdownNumber(String(sec));
        AudioFX.playTick(sec);
        await sleep(1000, signal);
      }
    }

    el.countdownOverlay.hidden = true;
    AudioFX.playShutter();
    triggerFlash();
    return captureSingleCanvasFrame();
  }

  async function pauseBeforeShot(poseLabel, signal) {
    el.countdownNum.textContent = "";
    el.countdownPose.textContent = poseLabel;
    el.countdownOverlay.hidden = false;
    await sleep(getShotPauseMs(), signal);
  }

  async function startPhotoSession(singleShot = false) {
    if (state.isCapturing) return;

    const totalShots = singleShot ? 1 : getActiveShotCount();
    if (singleShot && state.template.templateId === "classic" && state.layoutId !== "instant1") {
      state.layoutId = "instant1";
      renderLayoutPills();
    }

    state.photos = [];
    state.stickers = [];
    state.doodles = [];
    renderFilmstripTray();
    renderProofWall();

    const completed = await runCapture("Taking photos", async (signal) => {
      for (let i = 0; i < totalShots; i++) {
        if (i > 0) await pauseBeforeShot(`Next: photo ${i + 1} of ${totalShots}`, signal);
        const frame = await runCountdownAndShoot(`Photo ${i + 1} of ${totalShots}`, signal);
        if (frame) state.photos[i] = frame;
        renderFilmstripTray();
        renderProofWall();
      }
    });

    if (!completed) {
      state.photos = [];
      exitDarkroomMode();
      renderFilmstripTray();
      renderProofWall();
      setBusyStatus(false, "Ready to shoot");
      return;
    }

    setBusyStatus(false, "Print ready");
    enterDarkroomMode();
  }

  async function retakeSingleSlot(slotIndex) {
    if (state.isCapturing) return;

    const completed = await runCapture(`Retaking photo ${slotIndex + 1}`, async (signal) => {
      const frame = await runCountdownAndShoot(`Retake photo ${slotIndex + 1}`, signal);
      if (frame) state.photos[slotIndex] = frame;
      renderFilmstripTray();
      renderProofWall();
    });

    if (completed) setBusyStatus(false, "Photo replaced");
    else setBusyStatus(false, state.photos.length ? "Print ready" : "Ready to shoot");
    startPrivacyTimer();
  }

  // =========================================================================
  // Darkroom Mode, Stickers, Doodles & Export
  // =========================================================================

  function enterDarkroomMode() {
    el.proofModeTitle.textContent = "Finish your print";
    el.proofPreNote.hidden = true;
    el.darkroomTools.hidden = false;
    el.btnNewSession.hidden = false;
    AudioFX.playPrintSlide();
    renderRetakeChips();
    renderStickerPalette();
    renderProofWall();
    startPrivacyTimer();

    if (state.hostAutosave) {
      setTimeout(() => downloadPngPrint(true), 250);
    }
  }

  function exitDarkroomMode() {
    el.proofModeTitle.textContent = "Your print";
    el.proofPreNote.hidden = false;
    el.darkroomTools.hidden = true;
    el.btnNewSession.hidden = true;
    el.doodleHint.hidden = true;
    el.btnToggleDoodle.setAttribute("aria-pressed", "false");
  }

  function renderRetakeChips() {
    el.retakeChips.innerHTML = "";
    state.photos.forEach((_, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "micro-btn";
      btn.textContent = `Photo ${idx + 1}`;
      btn.addEventListener("click", () => retakeSingleSlot(idx));
      el.retakeChips.appendChild(btn);
    });
  }

  function renderStickerPalette() {
    const world = getWorld(state.worldId);
    el.stickerPalette.innerHTML = "";
    world.stickers.forEach((emoji) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sticker-btn" + (state.selectedSticker === emoji && !state.doodleMode ? " is-selected" : "");
      btn.textContent = emoji;
      btn.addEventListener("click", () => {
        state.doodleMode = false;
        el.btnToggleDoodle.setAttribute("aria-pressed", "false");
        el.doodleHint.hidden = true;
        state.selectedSticker = state.selectedSticker === emoji ? null : emoji;
        renderStickerPalette();
        if (state.selectedSticker) showToast(`Tap print canvas to stamp ${emoji}`);
      });
      el.stickerPalette.appendChild(btn);
    });
  }

  function getNormalizedCanvasPos(canvas, clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: Math.max(0, Math.min(1, (clientX - rect.left) / rect.width)),
      y: Math.max(0, Math.min(1, (clientY - rect.top) / rect.height)),
    };
  }

  function setupPrintCanvasInteraction() {
    el.liveProofCanvas.addEventListener("pointerdown", (e) => {
      if (!isDarkroomOpen()) return;
      if (state.doodleMode) {
        const pt = getNormalizedCanvasPos(el.liveProofCanvas, e.clientX, e.clientY);
        const stripStyle = STRIP_STYLES[state.stripIndex] || STRIP_STYLES[0];
        const strokeColor = stripStyle.usesCustomPalette ? state.customPalette.accent : stripStyle.ink;
        state.activeDoodleStroke = { color: strokeColor, width: 6, points: [pt] };
        state.doodles.push(state.activeDoodleStroke);
        el.liveProofCanvas.setPointerCapture(e.pointerId);
        renderProofWall();
        return;
      }

      if (state.selectedSticker) {
        const pt = getNormalizedCanvasPos(el.liveProofCanvas, e.clientX, e.clientY);
        state.stickers.push({
          emoji: state.selectedSticker,
          x: pt.x,
          y: pt.y,
          rot: (Math.random() - 0.5) * 0.45,
          size: 62,
        });
        renderProofWall();
      }
    });

    el.liveProofCanvas.addEventListener("pointermove", (e) => {
      if (!state.activeDoodleStroke) return;
      const pt = getNormalizedCanvasPos(el.liveProofCanvas, e.clientX, e.clientY);
      state.activeDoodleStroke.points.push(pt);
      renderProofWall();
    });

    el.liveProofCanvas.addEventListener("pointerup", () => {
      state.activeDoodleStroke = null;
    });
  }

  function buildFullResExportCanvas(overrides = {}) {
    const out = document.createElement("canvas");
    if (state.template.templateId !== "classic" && Templates) {
      Templates.renderTemplate(out, {
        ...buildTemplateRenderOptions(1),
        fallbackSource: null,
        ...overrides,
      });
      return out;
    }
    Renderer.renderPrint(out, {
      ...buildClassicRenderOptions(1),
      fallbackSource: null,
      ...overrides,
    });
    return out;
  }

  function isMobileDevice() {
    return (
      (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) ||
      /iPad|iPhone|iPod|Android/i.test(navigator.userAgent || "")
    );
  }

  function dataUrlToBlob(dataUrl) {
    const parts = dataUrl.split(",");
    const mimeMatch = parts[0].match(/:(.*?);/);
    const mime = mimeMatch ? mimeMatch[1] : "image/png";
    const bin = atob(parts[1]);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    return new Blob([bytes], { type: mime });
  }

  let activeSaveBlob = null;
  let activeSaveFilename = "prismbooth.png";
  let activeSaveObjectUrl = null;

  function triggerBlobDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }

  function openSavePrintModal(previewSrc, blob, filename) {
    if (activeSaveObjectUrl) {
      URL.revokeObjectURL(activeSaveObjectUrl);
      activeSaveObjectUrl = null;
    }
    activeSaveBlob = blob;
    activeSaveFilename = filename;
    const dlUrl = URL.createObjectURL(blob);
    activeSaveObjectUrl = dlUrl;

    el.savePreviewImg.src = previewSrc;
    el.saveDirectLink.href = dlUrl;
    el.saveDirectLink.download = filename;

    const canNativeShare = Boolean(
      navigator.canShare &&
      navigator.canShare({ files: [new File([blob], filename, { type: blob.type })] })
    );
    el.btnModalShare.hidden = !canNativeShare;

    const kind = blob.type === "image/gif" ? "GIF" : "photo";
    el.modalSaveTitle.textContent = `Save your ${kind}`;
    el.saveDirectLink.textContent = `Download ${kind}`;
    el.btnModalShare.textContent = `Share or save ${kind}`;
    el.savePreviewImg.alt = kind === "GIF" ? "Animated preview of your photostrip" : "Your finished photostrip";
    el.saveModalHint.textContent = canNativeShare
      ? `Tap “Share or save ${kind}”, or press and hold the picture to save it.`
      : `Tap “Download ${kind}”, or press and hold the picture to save it.`;
    openModal(el.modalSavePrint);
  }

  async function shareFileWithSheet(blob, filename) {
    const file = new File([blob], filename, { type: blob.type || "image/png" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        // Only the file: added text can stop iOS offering to save it to Photos
        await navigator.share({ files: [file] });
        showToast("Shared!");
        return true;
      } catch (err) {
        if (err && err.name === "AbortError") return true;
      }
    }
    return false;
  }

  function downloadPngPrint(silent = false) {
    if (!state.photos.length) return;
    const out = buildFullResExportCanvas();
    const dataUrl = out.toDataURL("image/png");
    const blob = dataUrlToBlob(dataUrl);
    const slug = (state.eventName || "prismbooth").toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const filename = `${slug}-${String(state.sessionNo).padStart(3, "0")}.png`;

    if (isMobileDevice() && !silent) {
      openSavePrintModal(dataUrl, blob, filename);
      return;
    }

    triggerBlobDownload(blob, filename);
    if (!silent) showToast("High-res PNG downloaded!");
  }

  /** Same print as the PNG export, filled in photo by photo. */
  function buildAnimatedGif() {
    const slots = [];
    const finished = buildFullResExportCanvas({ blankEmptySlots: true, onSlot: (slot) => slots.push(slot) });
    const empty = buildFullResExportCanvas({ blankEmptySlots: true, photos: [] });
    const order = [...new Set(slots.map((slot) => slot.index))].filter((index) => state.photos[index]);
    const frames = Renderer.buildStripGifFrames(finished, empty, slots, order);
    const blob = GifEncoder.encodeFrames(frames);
    console.info(`PrismBooth GIF: ${frames.length} frames, ${Math.round(blob.size / 1024)} KB, ${blob.type}`);
    // Phones cap total canvas memory, so give it back now rather than waiting for cleanup
    for (const canvas of [finished, empty, ...frames.map((frame) => frame.canvas)]) canvas.width = canvas.height = 0;
    return blob;
  }

  async function downloadAnimatedGif() {
    if (!state.photos.length) return;
    showToast("Creating GIF…");
    // Let the message appear before the encoder takes over the page
    await sleep(50);
    try {
      const blob = buildAnimatedGif();
      const slug = (state.eventName || "prismbooth").toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const filename = `${slug}-${String(state.sessionNo).padStart(3, "0")}.gif`;

      if (isMobileDevice()) {
        const gifUrl = URL.createObjectURL(blob);
        openSavePrintModal(gifUrl, blob, filename);
        return;
      }

      triggerBlobDownload(blob, filename);
      showToast("Animated GIF exported!");
    } catch (err) {
      console.error("PrismBooth GIF failed", err);
      showToast("Could not make the GIF. Please try again.");
    }
  }

  async function sharePrint() {
    if (!state.photos.length) return;
    const out = buildFullResExportCanvas();
    const dataUrl = out.toDataURL("image/png");
    const blob = dataUrlToBlob(dataUrl);
    const slug = (state.eventName || "prismbooth").toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const filename = `${slug}-${String(state.sessionNo).padStart(3, "0")}.png`;

    const shared = await shareFileWithSheet(blob, filename);
    if (shared) return;

    if (isMobileDevice()) {
      openSavePrintModal(dataUrl, blob, filename);
    } else {
      triggerBlobDownload(blob, filename);
      showToast("High-res PNG downloaded!");
    }
  }

  // =========================================================================
  // Privacy Auto-Wipe & Iris Reset
  // =========================================================================

  function stopPrivacyTimer() {
    clearInterval(state.wipeInterval);
    state.wipeInterval = null;
    el.autoWipePill.hidden = true;
  }

  function startPrivacyTimer() {
    stopPrivacyTimer();
    if (!state.autoWipe || !state.photos.length) return;
    state.wipeSecondsLeft = 120;
    el.autoWipePill.hidden = false;
    updateWipeDisplay();

    state.wipeInterval = setInterval(() => {
      state.wipeSecondsLeft--;
      updateWipeDisplay();
      if (state.wipeSecondsLeft <= 0) wipeBoothAndReset(true);
    }, 1000);
  }

  function updateWipeDisplay() {
    const mins = String(Math.floor(state.wipeSecondsLeft / 60)).padStart(2, "0");
    const secs = String(state.wipeSecondsLeft % 60).padStart(2, "0");
    el.wipeCountdown.textContent = `${mins}:${secs}`;
  }

  function wipeBoothAndReset(animateIris = true) {
    cancelCapture();
    stopPrivacyTimer();
    state.photos = [];
    state.stickers = [];
    state.doodles = [];
    state.selectedSticker = null;
    state.doodleMode = false;
    state.sessionNo += 1;
    el.sessionCounter.textContent = `REEL #${String(state.sessionNo).padStart(3, "0")}`;
    saveSettings();

    const finishReset = () => {
      exitDarkroomMode();
      renderFilmstripTray();
      renderProofWall();
      setBusyStatus(false, "Ready to shoot");
    };

    if (animateIris) {
      el.irisStage.classList.add("is-closed");
      setTimeout(() => {
        finishReset();
        setTimeout(() => el.irisStage.classList.remove("is-closed"), 220);
      }, 580);
    } else {
      finishReset();
    }
  }

  // =========================================================================
  // Modals & Events
  // =========================================================================

  function openModal(modalEl) {
    modalEl.hidden = false;
  }

  function closeModal(modalEl) {
    modalEl.hidden = true;
  }

  function syncSettingsInputs() {
    el.settingEventName.value = state.eventName;
    el.settingEventSub.value = state.eventSub;
    el.settingMirror.checked = state.mirror;
    el.settingFlash.checked = state.flash;
    el.settingHostAutosave.checked = state.hostAutosave;
    el.settingAutoWipe.checked = state.autoWipe;
    el.colorBackdrop.value = state.customPalette.backdrop;
    el.colorAccent.value = state.customPalette.accent;
    el.colorStrip.value = state.customPalette.strip;
    el.colorInk.value = state.customPalette.ink;
  }

  function openInfoModal(kind) {
    if (kind === "privacy") {
      el.modalInfoTitle.textContent = "Local Darkroom Privacy";
      el.modalInfoBody.innerHTML = `
        <p><strong>Zero servers. Zero uploads.</strong></p>
        <p>All webcam frames, film simulations, light leaks, stickers, PNG prints, and animated GIFs are computed locally inside your browser.</p>
        <p>Clicking <strong>Done, wipe my photos</strong> clears captured frames from memory and cycles the reel counter for the next guest.</p>
      `;
    } else if (kind === "shortcuts") {
      el.modalInfoTitle.textContent = "Keyboard Shortcuts";
      el.modalInfoBody.innerHTML = `
        <p><kbd>Space</kbd> — Trigger shutter sequence</p>
        <p><kbd>M</kbd> — Toggle mirror mode</p>
        <p><kbd>F</kbd> — Cycle film emulsions</p>
        <p><kbd>G</kbd> — Toggle 3×3 viewfinder grid</p>
        <p><kbd>←</kbd> / <kbd>→</kbd> — Switch print border styles, or templates in the Full-Scale Proof</p>
        <p><kbd>Esc</kbd> — Close the open window, or cancel the countdown</p>
      `;
    } else {
      el.modalInfoTitle.textContent = "How it works";
      el.modalInfoBody.innerHTML = `
        <p><strong>1. Set up your strip.</strong> Pick a booth theme and a strip design, then adjust its colors, film and text. The print on the side shows the result.</p>
        <p><strong>2. Take your photos.</strong> Press the shutter button or <kbd>Space</kbd>. The <strong>Shutter Timer</strong> sets how long you have before each photo.</p>
        <p><strong>3. Finish and save.</strong> Retake any single photo, add stickers or draw on the print, then download it or save it as a GIF.</p>
      `;
    }
    openModal(el.modalInfo);
  }

  const TEMPLATE_DEFAULTS = {
    "y2k-sticker": {
      presetId: "pink-gingham",
      bgColor: "#ff9ebb",
      borderColor: "#ffffff",
      textColor: "#ffffff",
      fontFamily: "'Shrikhand', cursive",
      fxBold: true,
      fxOutline: true,
      fxCurved: true,
    },
    "vintage-cinema": {
      presetId: "navy-cinema",
      bgColor: "#254673",
      borderColor: "#fcf6ea",
      textColor: "#7a2323",
      fontFamily: "'Shrikhand', cursive",
      fxBold: true,
      fxOutline: false,
      fxCurved: true,
    },
    "archive-ticket": {
      presetId: "forest-archive",
      bgColor: "#396148",
      borderColor: "#f5f2dc",
      textColor: "#f4b6c8",
      fontFamily: "'Fraunces', serif",
      fxBold: true,
      fxOutline: false,
      fxCurved: false,
    },
    "receipt-note": {
      presetId: "thermal-white",
      bgColor: "#f9f8f3",
      borderColor: "#ffffff",
      textColor: "#1c1c1e",
      fontFamily: "'JetBrains Mono', monospace",
      fxBold: true,
      fxOutline: false,
      fxCurved: false,
    },
    "black-film": {
      presetId: "black-film",
      bgColor: "#111214",
      borderColor: "#f2efe6",
      textColor: "#f6b93b",
      fontFamily: "'Great Vibes', cursive",
      fxBold: false,
      fxOutline: false,
      fxCurved: false,
    },
    "korean-4cut": {
      presetId: "bubble-pink",
      bgColor: "#ffd6e4",
      borderColor: "#ffffff",
      textColor: "#d13f6e",
      fontFamily: "'Pacifico', cursive",
      fxBold: false,
      fxOutline: false,
      fxCurved: false,
    },
    "y2k-chrome": {
      presetId: "ice-chrome",
      bgColor: "#e1e9f2",
      borderColor: "#ffffff",
      textColor: "#2c3d59",
      fontFamily: "'Space Grotesk', sans-serif",
      fxBold: true,
      fxOutline: true,
      fxCurved: false,
    },
    "boarding-pass": {
      presetId: "denim-pass",
      bgColor: "#2e4d7a",
      borderColor: "#fbf9f4",
      textColor: "#1c2d4a",
      fontFamily: "'Space Grotesk', sans-serif",
      fxBold: true,
      fxOutline: false,
      fxCurved: false,
    },
    "holiday-lights": {
      presetId: "starry-navy",
      bgColor: "#121f3d",
      borderColor: "#fffdf8",
      textColor: "#ffe7a3",
      fontFamily: "'Great Vibes', cursive",
      fxBold: false,
      fxOutline: false,
      fxCurved: false,
    },
  };

  /** Starting look of a template; empty for "classic", which has its own controls. */
  function getTemplateDefaults(tplId) {
    return Templates?.getLibraryDefaults(tplId) || TEMPLATE_DEFAULTS[tplId] || {};
  }

  /** Canvas text does not wait for web fonts, so redraw once they arrive. */
  function loadTemplateFonts(tplId, redraw) {
    const libraryTemplate = Templates?.getLibraryTemplate(tplId);
    const pending = libraryTemplate
      ? window.PhotostripLibrary.loadTemplateFonts(libraryTemplate)
      : document.fonts.load(`40px ${getTemplateDefaults(tplId).fontFamily || "sans-serif"}`);
    pending.then(redraw).catch(() => {});
  }

  function applyTemplateDefaults(tplId) {
    Object.assign(state.template, { templateId: tplId }, getTemplateDefaults(tplId));
    loadTemplateFonts(tplId, renderProofWall);
    syncTemplateEditorUI();
    showTemplateCategory(templateCard(tplId).dataset.category);
    renderFilmstripTray();
    renderProofWall();
    saveSettings();
  }

  function templateCard(tplId) {
    return el.templateTabs.querySelector(`[data-template="${tplId}"]`);
  }

  function showTemplateCategory(category) {
    el.templateCategories.querySelectorAll(".category-chip").forEach((chip) => {
      const active = chip.dataset.category === category;
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", String(active));
    });
    el.templateTabs.querySelectorAll(".tpl-tab").forEach((card) => {
      card.hidden = card.dataset.category !== category;
    });
  }

  /** Sets a style value, redraws the print and remembers the look. */
  function commitTemplateStyle(changes) {
    Object.assign(state.template, changes);
    renderProofWall();
    saveSettings();
  }

  function syncTemplateEditorUI() {
    const t = state.template;
    const isClassic = t.templateId === "classic";
    const isLibrary = Boolean(Templates?.getLibraryTemplate(t.templateId));

    el.templateTabs.querySelectorAll(".tpl-tab").forEach((btn) => {
      const active = btn.dataset.template === t.templateId;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-checked", String(active));
    });

    el.printModeRow.hidden = isClassic;
    el.printModeRow.querySelectorAll(".mode-chip").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.printMode === t.printMode);
    });

    el.tplPresetsWrap.hidden = isClassic;
    el.tplStickersWrap.hidden = t.templateId !== "y2k-sticker";
    el.classicFormatControls.hidden = !isClassic;

    document.querySelectorAll("[data-slot-for]").forEach((node) => {
      const allowed = node.getAttribute("data-slot-for").split(" ");
      node.hidden = isClassic || !allowed.includes(isLibrary ? "library" : t.templateId);
    });

    document.querySelectorAll("[data-hide-for-classic]").forEach((node) => {
      node.hidden = isClassic;
    });

    // Preset swatches
    if (!isClassic && Templates) {
      const presets = Templates.getPresetsForTemplate(t.templateId);
      el.tplPresetSwatches.innerHTML = "";
      presets.forEach((p) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "preset-swatch-btn" + (t.presetId === p.id ? " is-active" : "");
        const swA = p.swatchA || p.bg;
        const swB = p.swatchB || p.border || p.bg;
        btn.innerHTML = `<span class="preset-dot" style="background:linear-gradient(135deg,${swA} 50%,${swB} 50%)"></span><span>${p.name}</span>`;
        btn.addEventListener("click", () => {
          commitTemplateStyle({
            presetId: p.id,
            bgColor: p.bg,
            borderColor: p.border || t.borderColor,
            textColor: p.text || t.textColor,
          });
          syncTemplateEditorUI();
        });
        el.tplPresetSwatches.appendChild(btn);
      });

      // Sticker toggles
      el.tplStickerToggles.innerHTML = "";
      Templates.STICKER_LIST.forEach((st) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "sticker-toggle-chip";
        chip.title = st.hint || st.name;
        chip.setAttribute("aria-label", st.name);
        chip.setAttribute("aria-pressed", String(Boolean(t.stickers[st.id])));
        chip.textContent = st.emoji;
        chip.addEventListener("click", () => {
          const on = !t.stickers[st.id];
          chip.setAttribute("aria-pressed", String(on));
          commitTemplateStyle({ stickers: { ...t.stickers, [st.id]: on } });
        });
        el.tplStickerToggles.appendChild(chip);
      });
    }

    el.tplColorBg.value = t.bgColor;
    el.tplColorBorder.value = t.borderColor;
    el.tplColorText.value = t.textColor;
    el.tplTitle.value = t.title;
    el.tplScriptOverlay.value = t.scriptOverlay;
    el.tplBubbleTag.value = t.bubbleTag;
    el.tplDate.value = t.date;
    el.tplTime.value = t.time;
    el.tplRow.value = t.row;
    el.tplSeat.value = t.seat;
    el.tplAdmission.value = t.admission;
    el.tplTagline.value = t.tagline;
    el.tplBrand.value = t.brand;
    el.tplSubbrand.value = t.subbrand;
    el.tplFont.value = t.fontFamily;
    syncFontScale();
    el.tplFxBold.checked = t.fxBold;
    el.tplFxOutline.checked = t.fxOutline;
    el.tplFxCurved.checked = t.fxCurved;
  }

  function syncFontScale() {
    const percent = `${Math.round(state.template.fontScale * 100)}%`;
    el.tplFontScale.value = String(Math.round(state.template.fontScale * 100));
    el.tplFontScale.setAttribute("aria-valuetext", percent);
    el.tplFontScaleValue.textContent = percent;
  }

  function bindTemplateEvents() {
    el.templateCategories.querySelectorAll(".category-chip").forEach((chip) => {
      chip.addEventListener("click", () => showTemplateCategory(chip.dataset.category));
    });

    const setAllStickers = (on) => {
      commitTemplateStyle({ stickers: Object.fromEntries(Templates.STICKER_LIST.map((st) => [st.id, on])) });
      syncTemplateEditorUI();
    };
    document.getElementById("btn-stickers-all").addEventListener("click", () => setAllStickers(true));
    document.getElementById("btn-stickers-none").addEventListener("click", () => setAllStickers(false));

    el.templateTabs.querySelectorAll(".tpl-tab").forEach((btn) => {
      btn.addEventListener("click", () => applyTemplateDefaults(btn.dataset.template));
    });

    el.printModeRow.querySelectorAll(".mode-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        commitTemplateStyle({ printMode: btn.dataset.printMode });
        syncTemplateEditorUI();
      });
    });

    const bindTplColor = (input, key) => {
      // Dragging only repaints the live preview; "change" does the full render
      input.addEventListener("input", () => {
        state.template[key] = input.value;
        scheduleDragPreview();
      });
      input.addEventListener("change", () => commitTemplateStyle({ [key]: input.value }));
    };
    bindTplColor(el.tplColorBg, "bgColor");
    bindTplColor(el.tplColorBorder, "borderColor");
    bindTplColor(el.tplColorText, "textColor");

    const bindTplInput = (input, key) => {
      input.addEventListener("input", () => {
        state.template[key] = input.value;
        renderProofWall();
      });
    };
    bindTplInput(el.tplTitle, "title");
    bindTplInput(el.tplScriptOverlay, "scriptOverlay");
    bindTplInput(el.tplBubbleTag, "bubbleTag");
    bindTplInput(el.tplDate, "date");
    bindTplInput(el.tplTime, "time");
    bindTplInput(el.tplRow, "row");
    bindTplInput(el.tplSeat, "seat");
    bindTplInput(el.tplAdmission, "admission");
    bindTplInput(el.tplTagline, "tagline");
    bindTplInput(el.tplBrand, "brand");
    bindTplInput(el.tplSubbrand, "subbrand");

    el.tplFont.addEventListener("change", () => {
      commitTemplateStyle({ fontFamily: el.tplFont.value });
      document.fonts.load(`40px ${el.tplFont.value}`).then(renderProofWall).catch(() => {});
    });
    el.tplFontScale.addEventListener("input", () => {
      state.template.fontScale = Number(el.tplFontScale.value) / 100;
      syncFontScale();
      scheduleDragPreview();
    });
    el.tplFontScale.addEventListener("change", () => commitTemplateStyle({ fontScale: Number(el.tplFontScale.value) / 100 }));
    const bindTplCheck = (input, key) => {
      input.addEventListener("change", () => commitTemplateStyle({ [key]: input.checked }));
    };
    bindTplCheck(el.tplFxBold, "fxBold");
    bindTplCheck(el.tplFxOutline, "fxOutline");
    bindTplCheck(el.tplFxCurved, "fxCurved");
  }

  function bindPanelTabs() {
    const tabs = [...document.querySelectorAll("#panel-tabs .panel-tab")];
    const select = (tab) => {
      tabs.forEach((t) => {
        const active = t === tab;
        t.setAttribute("aria-selected", String(active));
        t.tabIndex = active ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden = !active;
      });
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => select(tab));
      tab.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        // Keep the global arrow shortcut (frame style) from firing too
        e.preventDefault();
        e.stopPropagation();
        const next = tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
        select(next);
        next.focus();
      });
    });
  }

  function bindEvents() {
    el.btnSound.addEventListener("click", () => {
      const next = !AudioFX.isMuted();
      AudioFX.setMuted(next);
      el.btnSound.setAttribute("aria-pressed", String(!next));
    });

    document.getElementById("btn-fullscreen").addEventListener("click", () => {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
      else document.exitFullscreen?.().catch(() => {});
    });

    el.btnMirror.addEventListener("click", () => {
      state.mirror = !state.mirror;
      el.settingMirror.checked = state.mirror;
      updateViewfinderLook();
      saveSettings();
    });

    el.toggleGrain.checked = state.grain;
    el.toggleGrain.addEventListener("change", () => {
      state.grain = el.toggleGrain.checked;
      saveSettings();
      renderProofWall();
    });

    el.toggleLeak.checked = state.leak;
    el.toggleLeak.addEventListener("change", () => {
      state.leak = el.toggleLeak.checked;
      saveSettings();
      updateViewfinderLook();
      renderProofWall();
    });

    el.toggleGrid.checked = state.grid;
    el.toggleGrid.addEventListener("change", () => {
      state.grid = el.toggleGrid.checked;
      saveSettings();
      updateViewfinderLook();
    });

    document.getElementById("btn-enable-camera").addEventListener("click", startRealCamera);
    document.getElementById("btn-virtual-studio").addEventListener("click", startVirtualStudio);
    el.btnSwitchVirtual.addEventListener("click", () => {
      if (state.sourceMode === "virtual") startRealCamera();
      else startVirtualStudio();
    });

    document.getElementById("input-upload-photos").addEventListener("change", (e) => handleUploadedFiles(e.target.files));
    document.getElementById("input-upload-inline").addEventListener("change", (e) => handleUploadedFiles(e.target.files));

    document.getElementById("btn-strip-prev").addEventListener("click", () => cycleStripStyle(-1));
    document.getElementById("btn-strip-next").addEventListener("click", () => cycleStripStyle(1));
    document.getElementById("modal-strip-prev").addEventListener("click", () => cycleProofTemplate(-1));
    document.getElementById("modal-strip-next").addEventListener("click", () => cycleProofTemplate(1));

    document.getElementById("btn-enlarge-strip").addEventListener("click", openProofModal);
    document.getElementById("btn-use-this-strip").addEventListener("click", useProofTemplate);

    el.btnShutter.addEventListener("click", () => {
      AudioFX.playLever();
      startPhotoSession(false);
    });
    el.btnInstantSnap.addEventListener("click", () => {
      AudioFX.playLever();
      startPhotoSession(true);
    });

    el.btnCancelCapture.addEventListener("click", cancelCapture);

    const bindTimerPills = (group, apply) => {
      group.addEventListener("click", (e) => {
        const pill = e.target.closest(".timer-pill");
        if (!pill || state.isCapturing) return;
        apply(pill.dataset.value);
        syncTimerPills();
        saveSettings();
      });
    };
    bindTimerPills(el.shutterTimerPills, (value) => {
      state.countdownSeconds = Number(value);
    });
    bindTimerPills(el.shotPausePills, (value) => {
      state.shotPause = value;
    });
    syncTimerPills();

    el.btnNewSession.addEventListener("click", () => wipeBoothAndReset(false));
    document.getElementById("btn-done-wipe").addEventListener("click", () => wipeBoothAndReset(true));

    document.getElementById("btn-undo-sticker").addEventListener("click", () => {
      if (state.doodleMode && state.doodles.length) state.doodles.pop();
      else if (state.stickers.length) state.stickers.pop();
      else if (state.doodles.length) state.doodles.pop();
      renderProofWall();
    });

    document.getElementById("btn-clear-stickers").addEventListener("click", () => {
      state.stickers = [];
      state.doodles = [];
      renderProofWall();
    });

    el.btnToggleDoodle.addEventListener("click", () => {
      state.doodleMode = !state.doodleMode;
      if (state.doodleMode) state.selectedSticker = null;
      el.btnToggleDoodle.setAttribute("aria-pressed", String(state.doodleMode));
      el.doodleHint.hidden = !state.doodleMode;
      renderStickerPalette();
    });

    document.getElementById("btn-download-png").addEventListener("click", () => downloadPngPrint(false));
    document.getElementById("btn-download-gif").addEventListener("click", downloadAnimatedGif);
    document.getElementById("btn-share-print").addEventListener("click", sharePrint);
    el.btnModalShare.addEventListener("click", async () => {
      if (!activeSaveBlob) return;
      const shared = await shareFileWithSheet(activeSaveBlob, activeSaveFilename);
      if (!shared) triggerBlobDownload(activeSaveBlob, activeSaveFilename);
    });
    setupPrintCanvasInteraction();

    const openSettings = () => {
      syncSettingsInputs();
      openModal(el.modalSettings);
    };
    document.getElementById("btn-settings").addEventListener("click", openSettings);
    document.getElementById("btn-edit-event").addEventListener("click", openSettings);
    el.btnCustomColors.addEventListener("click", openSettings);

    el.settingEventName.addEventListener("input", () => {
      state.eventName = el.settingEventName.value || "Party Time";
      el.plaqueSub.textContent = state.eventName;
      saveSettings();
      renderProofWall();
    });

    el.settingEventSub.addEventListener("input", () => {
      state.eventSub = el.settingEventSub.value;
      saveSettings();
      renderProofWall();
    });

    el.settingCamera.addEventListener("change", () => {
      state.cameraId = el.settingCamera.value;
      if (state.sourceMode === "camera") startRealCamera();
    });

    el.settingMirror.addEventListener("change", () => {
      state.mirror = el.settingMirror.checked;
      saveSettings();
      updateViewfinderLook();
    });

    el.settingFlash.addEventListener("change", () => {
      state.flash = el.settingFlash.checked;
      saveSettings();
    });

    el.settingHostAutosave.addEventListener("change", () => {
      state.hostAutosave = el.settingHostAutosave.checked;
      saveSettings();
    });

    el.settingAutoWipe.addEventListener("change", () => {
      state.autoWipe = el.settingAutoWipe.checked;
      saveSettings();
      if (state.autoWipe && isDarkroomOpen()) startPrivacyTimer();
      else stopPrivacyTimer();
    });

    const bindColor = (input, key) => {
      input.addEventListener("input", () => {
        state.customPalette[key] = input.value;
        applyCustomCssVars();
        scheduleDragPreview();
      });
      input.addEventListener("change", () => {
        state.customPalette[key] = input.value;
        applyCustomCssVars();
        saveSettings();
        renderProofWall();
      });
    };
    bindColor(el.colorBackdrop, "backdrop");
    bindColor(el.colorAccent, "accent");
    bindColor(el.colorStrip, "strip");
    bindColor(el.colorInk, "ink");

    document.getElementById("btn-reset-settings").addEventListener("click", () => {
      state.eventName = "Party Time";
      state.eventSub = formatToday();
      if (!state.isCapturing) {
        state.countdownSeconds = 3;
        state.shotPause = "short";
        syncTimerPills();
      }
      state.mirror = true;
      state.flash = true;
      state.hostAutosave = false;
      state.autoWipe = true;
      state.customPalette = { backdrop: "#eef1ff", accent: "#a8553a", strip: "#ffffff", ink: "#141416" };
      syncSettingsInputs();
      applyCustomCssVars();
      saveSettings();
      selectWorld(state.worldId, false);
      showToast("Settings reset");
    });

    document.getElementById("btn-how").addEventListener("click", () => openInfoModal("how"));
    document.getElementById("btn-footer-how").addEventListener("click", () => openInfoModal("how"));
    document.getElementById("btn-footer-privacy").addEventListener("click", () => openInfoModal("privacy"));
    document.getElementById("btn-footer-shortcuts").addEventListener("click", () => openInfoModal("shortcuts"));
    document.getElementById("btn-footer-iris").addEventListener("click", () => {
      el.irisStage.classList.add("is-closed");
      setTimeout(() => el.irisStage.classList.remove("is-closed"), 720);
    });

    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.getAttribute("data-close-modal"));
        if (target) closeModal(target);
      });
    });
    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal(backdrop);
      });
    });

    document.addEventListener("keydown", (e) => {
      if (!el.modalPreview.hidden && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
        e.preventDefault();
        cycleProofTemplate(e.key === "ArrowLeft" ? -1 : 1);
        return;
      }

      if (e.key === "Escape") {
        const openModals = document.querySelectorAll(".modal-backdrop:not([hidden])");
        if (openModals.length) openModals.forEach((m) => closeModal(m));
        else cancelCapture();
        return;
      }

      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (document.querySelector(".modal-backdrop:not([hidden])")) return;

      if (e.code === "Space") {
        // Space opens and closes a focused section instead of taking photos
        if (tag === "SUMMARY") return;
        e.preventDefault();
        if (!isDarkroomOpen() && !state.isCapturing) {
          AudioFX.playLever();
          startPhotoSession(false);
        }
      } else if (e.key.toLowerCase() === "m") {
        el.btnMirror.click();
      } else if (e.key.toLowerCase() === "g") {
        el.toggleGrid.click();
      } else if (e.key.toLowerCase() === "f") {
        const idx = FILM_STOCKS.findIndex((f) => f.id === state.filmId);
        state.filmId = FILM_STOCKS[(idx + 1) % FILM_STOCKS.length].id;
        renderFilmGrid();
        updateViewfinderLook();
        renderProofWall();
      } else if (e.key === "ArrowLeft") {
        cycleStripStyle(-1);
      } else if (e.key === "ArrowRight") {
        cycleStripStyle(1);
      }
    });

    window.addEventListener("hashchange", () => {
      const themeId = themeFromHash();
      if (themeId) selectWorld(themeId, true);
    });
  }

  function init() {
    loadSettings();
    el.sessionCounter.textContent = `REEL #${String(state.sessionNo).padStart(3, "0")}`;

    bindEvents();
    bindTemplateEvents();
    bindPanelTabs();
    syncTemplateEditorUI();
    showTemplateCategory(templateCard(state.template.templateId).dataset.category);
    loadTemplateFonts(state.template.templateId, renderProofWall);
    selectWorld(themeFromHash() || state.worldId, true);
    renderTemplateThumbs();

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => renderProofWall());
    }

    requestAnimationFrame(() => {
      setTimeout(() => {
        el.irisStage.classList.remove("is-closed");
      }, 220);
    });
  }

  init();
})();
