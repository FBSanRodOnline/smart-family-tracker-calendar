// KinHearth v1 — Sandbox Demo Mode + Clean-Slate Production + Firebase Auth/DB, Google Calendar Sync & AI Event Analyzer
const STORAGE_KEY = "kinhearth_live_v1";
const GCAL_TOKEN_KEY = "kinhearth_gcal_token_v1";

function createSamplePhotoSVG(title, subtitle, c1, c2) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="800" fill="url(#g)"/>
    <circle cx="960" cy="180" r="110" fill="rgba(255,255,255,0.18)"/>
    <path d="M0 620 Q320 470 640 590 T1200 540 L1200 800 L0 800 Z" fill="rgba(15,23,42,0.22)"/>
    <text x="70" y="690" fill="#ffffff" font-family="system-ui, sans-serif" font-size="44" font-weight="700">${title}</text>
    <text x="70" y="742" fill="rgba(255,255,255,0.88)" font-family="system-ui, sans-serif" font-size="24">${subtitle}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

// Strictly fictional placeholder data isolated to Demo Mode
const DEMO_SEED = {
  householdName: "The Miller Family",
  adminEmails: [],
  guestCode: "DEMO2026",
  notepadText: "Welcome to KinHearth! Use this space for quick reminders, dinner plans, or sitter notes.",
  widgetGrid: {},
  widgetOrder: ["calendar", "photos", "whiteboard", "notepad", "chores", "groceries"],
  photos: [
    {
      id: "ph1",
      name: "Sample Mountain Sunset",
      dataUrl: createSamplePhotoSVG("Sample Family Album", "Tap + Upload on the widget to add photos from your phone or PC", "#c2410c", "#1e293b")
    },
    {
      id: "ph2",
      name: "Sample Meadow Morning",
      dataUrl: createSamplePhotoSVG("Idle Screensaver Ready", "Automatically turns into a full-screen photo frame after inactivity", "#15803d", "#0f172a")
    }
  ],
  screensaverMinutes: 5,
  slideIntervalSeconds: 8,
  events: [
    {
      id: "ev1",
      type: "Birthday Party",
      title: "Sample Birthday Party",
      date: "2026-12-20",
      time: "14:00",
      person: "Sample Child Profile",
      category: "Child",
      locationName: "Sample Community Playspace",
      address: "500 Park Lane, Sample City",
      link: "https://example.com/party-rsvp",
      notes: "Pizza and cake provided. Bring socks for the indoor play zone.",
      shared: true,
      registry: [
        { item: "https://example.com/building-block-set", claimedBy: "Relative A" },
        { item: "Tabletop Art Easel", claimedBy: null },
        { item: "Winter Boots (Sample Size)", claimedBy: null }
      ]
    },
    {
      id: "ev2",
      type: "Dr. Appointment",
      title: "Routine Checkup (Private)",
      date: "2026-12-22",
      time: "09:30",
      person: "Sample Parent Profile",
      category: "Parents",
      locationName: "Sample Family Clinic",
      address: "400 Health Way, Sample City",
      link: "",
      notes: "Arrive 15 minutes early for check-in; bring insurance card.",
      shared: false,
      registry: []
    },
    {
      id: "ev3",
      type: "Dinner",
      title: "Weekend Family Dinner",
      date: "2026-12-24",
      time: "18:00",
      person: "Family",
      category: "Family",
      locationName: "Grandparents' House",
      address: "250 Oak Avenue, Sample City",
      link: "",
      notes: "Bringing roasted vegetables and dessert.",
      shared: true,
      registry: []
    }
  ],
  chores: [
    { id: "c1", text: "Feed the family pet", done: true },
    { id: "c2", text: "Empty dishwasher before dinner", done: false },
    { id: "c3", text: "Pack lunchboxes", done: false }
  ],
  groceries: [
    { id: "g1", text: "Milk", done: false },
    { id: "g2", text: "Bananas & apples", done: false },
    { id: "g3", text: "Coffee beans", done: true }
  ],
  parents: [
    {
      id: "p1",
      name: "Sample Parent Profile",
      photo: "",
      phonePersonal: "(555) 010-1001",
      phoneWork: "(555) 010-2002",
      workName: "Sample Workplace Inc.",
      workAddress: "100 Main Street, Sample City"
    }
  ],
  kids: [
    {
      id: "k1",
      name: "Sample Child Profile",
      birthday: "2021-06-15",
      photo: "",
      allergies: "Sample Allergy Note (e.g., Peanuts)",
      favorites: "Pasta, sliced fruit, tacos",
      dislikes: "Mushrooms",
      clothingSize: "5T",
      shoeSize: "Kids 11"
    }
  ],
  dependents: [
    {
      id: "d1",
      type: "Pet / Dog",
      name: "Buddy (Sample Dog)",
      birthday: "2022-04-10",
      photo: "",
      medical: "Monthly heartworm chewable on the 1st; chicken sensitivity",
      diet: "1 cup dry kibble at 7:00 AM & 6:00 PM (no table scraps)",
      routine: "20-minute evening walk; sleeps in living room crate",
      caregiver: "Oak Street Vet Clinic — (555) 010-4444"
    },
    {
      id: "d2",
      type: "Parent / Elder",
      name: "Grandma Rose (Sample)",
      birthday: "1948-09-12",
      photo: "",
      medical: "Morning blood pressure pill with breakfast; penicillin allergy",
      diet: "Low-sodium meals; prefers herbal tea in the afternoon",
      routine: "Uses walker on stairs; physical therapy Tuesdays at 10 AM",
      caregiver: "Dr. Patel (Primary Care) — (555) 010-5555"
    }
  ],
  contacts: [
    { id: "ct1", category: "Family", name: "Grandparents (Sample)", phone: "(555) 010-0001", address: "250 Oak Avenue, Sample City", note: "Sample contact note" },
    { id: "ct2", category: "Medical", name: "Family Clinic (Sample)", phone: "(555) 010-0002", address: "400 Health Way, Sample City", note: "Nurse line ext. 4" },
    { id: "ct3", category: "Emergency", name: "Neighbor / Emergency Contact", phone: "(555) 010-0003", address: "", note: "Spare key holder" }
  ],
  linkedCircles: [
    {
      id: "circle_demo",
      name: "Sample Relative Household",
      events: [
        {
          id: "sev1",
          type: "School / Sports / Activity",
          title: "Winter School Recital",
          date: "2026-12-28",
          time: "16:00",
          person: "Child",
          category: "Child",
          locationName: "Sample Elementary Auditorium",
          address: "300 Schoolhouse Rd, Sample City",
          link: "",
          notes: "Doors open at 3:30 PM.",
          shared: true,
          registry: [{ item: "Flower Bouquet", claimedBy: null }]
        }
      ]
    }
  ]
};

// Blank slate template used after exiting Demo Mode / clean-slate reset
const BLANK_STATE = {
  householdName: "My Household",
  adminEmails: [],
  guestCode: "",
  cloudDbConfig: null,
  googleClientId: "",
  aiApiKey: "",
  notepadText: "",
  widgetGrid: {},
  widgetOrder: ["calendar", "photos", "whiteboard", "notepad", "chores", "groceries"],
  photos: [],
  screensaverMinutes: 5,
  slideIntervalSeconds: 8,
  events: [],
  chores: [],
  groceries: [],
  parents: [],
  kids: [],
  dependents: [],
  contacts: [],
  linkedCircles: []
};

const DEFAULT_WIDGET_GRID = {
  calendar: { cols: 8, rows: 3 },
  photos: { cols: 4, rows: 3 },
  whiteboard: { cols: 4, rows: 2 },
  notepad: { cols: 4, rows: 2 },
  chores: { cols: 4, rows: 2 },
  groceries: { cols: 4, rows: 2 }
};

const DEFAULT_WIDGET_ORDER = ["calendar", "photos", "whiteboard", "notepad", "chores", "groceries"];

const AI_EVENT_TYPES = [
  "Dr. Appointment",
  "Birthday Party",
  "Family Get Together",
  "Dinner",
  "School / Sports / Activity",
  "Vet / Pet Care",
  "Travel / Vacation",
  "Holiday / Celebration",
  "Miscellaneous"
];

let state = null;
let isDemoMode = true;
let isGuestView = false;
let activeCircle = "home";
let activeEventForRegistry = null;

// Firebase Cloud Sync & Admin Auth State
let firebaseDbRef = null;
let firebaseConnected = false;
let ignoreNextRemoteSnapshot = false;
let currentAuthUser = null;
let authListenerBound = false;

// Google Calendar API (GIS OAuth) State
let gcalTokenClient = null;
let gcalAccessToken = null;
let gcalTokenExpiresAt = 0;
let gcalEvents = [];
let gcalAutoSyncTimerId = null;
let gcalSyncInFlight = false;

// AI Event Analyzer State
let pendingAiImageDataUrl = "";
let pendingAiImageMime = "image/jpeg";

// Parent, Kid, Dependent, Contact & Event Modal State
let editingParentId = null;
let pendingParentPhoto = "";
let editingKidId = null;
let pendingKidPhoto = "";
let editingDependentId = null;
let pendingDependentPhoto = "";
let editingContactId = null;
let editingEventId = null;

// Calendar View State
let calViewMode = "month"; // "month" or "week"
let calCursorDate = new Date();
let selectedDateISO = null;

// Photo Gallery & Idle Screensaver State
let currentPhotoIndex = 0;
let galleryPaused = false;
let galleryTimerId = null;
let idleTimerId = null;
let screensaverClockId = null;
let isScreensaverActive = false;

// --- Admin Email Allowlist & Auth Helpers ---
function normalizeAdminEmails(raw) {
  if (Array.isArray(raw)) {
    return raw.map(e => String(e).trim().toLowerCase()).filter(Boolean);
  }
  if (typeof raw === "string") {
    return raw.split(",").map(e => e.trim().toLowerCase()).filter(Boolean);
  }
  return [];
}

function isApprovedAdminUser() {
  if (isDemoMode) return true;
  const allowlist = normalizeAdminEmails(state?.adminEmails);
  if (allowlist.length === 0) return true; // Local/unrestricted until admin emails are added
  if (!currentAuthUser || !currentAuthUser.email) return false;
  return allowlist.includes(currentAuthUser.email.trim().toLowerCase());
}

function isReadOnlyMode() {
  return isGuestView || (!isDemoMode && !isApprovedAdminUser());
}

function updateAdminAuthUI() {
  const statusEl = document.getElementById("admin-auth-status");
  const signInBtn = document.getElementById("btn-admin-signin");
  const signOutBtn = document.getElementById("btn-admin-signout");
  if (!statusEl || !signInBtn || !signOutBtn) return;

  const allowlist = normalizeAdminEmails(state?.adminEmails);
  if (currentAuthUser && currentAuthUser.email) {
    const approved = allowlist.length === 0 || allowlist.includes(currentAuthUser.email.toLowerCase());
    statusEl.innerHTML = approved
      ? `Signed in as <strong>${currentAuthUser.email}</strong> (<span style="color:#15803d;font-weight:600;">Approved Admin</span>).`
      : `Signed in as <strong>${currentAuthUser.email}</strong> (<span style="color:#b91c1c;font-weight:600;">View-Only — Not in Admin List</span>).`;
    signInBtn.classList.add("hidden");
    signOutBtn.classList.remove("hidden");
  } else {
    statusEl.innerHTML = allowlist.length > 0
      ? `Not signed in. Only approved admin emails (${allowlist.join(", ")}) can edit.`
      : `Not signed in. Add admin emails in the Setup Wizard and sign in with Google to lock editing to approved household admins.`;
    signInBtn.classList.remove("hidden");
    signOutBtn.classList.add("hidden");
  }
}

function signInAdminWithGoogle() {
  if (typeof firebase === "undefined" || !firebase.auth || !firebase.apps || firebase.apps.length === 0) {
    alert("Configure and save your Firebase Web Config JSON in the Setup Wizard first.");
    return;
  }
  const provider = new firebase.auth.GoogleAuthProvider();
  firebase.auth().signInWithPopup(provider).catch((err) => {
    console.error("Admin sign-in error:", err);
    alert("Google Sign-In failed. Ensure Google sign-in is enabled under Firebase Authentication.");
  });
}

function signOutAdmin() {
  if (typeof firebase !== "undefined" && firebase.auth && firebase.apps && firebase.apps.length > 0) {
    firebase.auth().signOut().catch((err) => console.error("Sign-out error:", err));
  }
  currentAuthUser = null;
  updateAdminAuthUI();
  renderAll();
}

// --- Guest Share Link Helper ---
function getGuestCodeFromUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("guest");
    if (q) return q.trim().toUpperCase();
    if (window.location.hash && window.location.hash.includes("guest=")) {
      const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ""));
      const h = hashParams.get("guest");
      if (h) return h.trim().toUpperCase();
    }
  } catch (_) {}
  return "";
}

function buildGuestShareUrl() {
  const code = (state.guestCode || "").trim().toUpperCase();
  const base = `${window.location.origin}${window.location.pathname}`;
  return code ? `${base}?guest=${encodeURIComponent(code)}` : base;
}

// --- Firebase Realtime Database Integration ---
function parseCloudConfig(raw) {
  if (!raw) return null;
  if (typeof raw === "object") return raw;
  try {
    return JSON.parse(raw);
  } catch (_) {
    return null;
  }
}

function getHouseholdDbPath() {
  const slug = (state.householdName || "default_household")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_|_$/g, "") || "default_household";
  return `kinhearth/households/${slug}`;
}

function updateConnectionStatusUI(message) {
  const el = document.getElementById("connection-status-text");
  if (el) el.innerHTML = message;
}

function initFirebaseSync(pullImmediately = true) {
  if (isDemoMode || typeof firebase === "undefined") return false;

  const cfg = parseCloudConfig(state.cloudDbConfig);
  if (!cfg || !cfg.apiKey || !cfg.databaseURL) {
    firebaseConnected = false;
    firebaseDbRef = null;
    updateConnectionStatusUI(
      `Connected to <strong>${state.householdName}</strong> (Local-Only Live Mode).`
    );
    return false;
  }

  try {
    if (!firebase.apps || firebase.apps.length === 0) {
      firebase.initializeApp(cfg);
    }

    if (firebase.auth && !authListenerBound) {
      authListenerBound = true;
      firebase.auth().onAuthStateChanged((user) => {
        currentAuthUser = user || null;
        updateAdminAuthUI();
        renderAll();
      });
    }

    const db = firebase.database();
    firebaseDbRef = db.ref(getHouseholdDbPath());
    firebaseConnected = true;

    updateConnectionStatusUI(
      `Connected to <strong>${state.householdName}</strong> — <span style="color:#15803d;font-weight:600;">Firebase Live Sync Active</span>.`
    );

    if (pullImmediately) {
      firebaseDbRef.off("value");
      firebaseDbRef.on("value", (snapshot) => {
        if (ignoreNextRemoteSnapshot) {
          ignoreNextRemoteSnapshot = false;
          return;
        }
        const remote = snapshot.val();
        if (remote && typeof remote === "object") {
          state = {
            ...structuredClone(BLANK_STATE),
            ...remote,
            cloudDbConfig: state.cloudDbConfig,
            googleClientId: state.googleClientId || remote.googleClientId || "",
            aiApiKey: state.aiApiKey || remote.aiApiKey || ""
          };
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
          renderAll();
        }
      });
    }
    return true;
  } catch (err) {
    firebaseConnected = false;
    updateConnectionStatusUI(
      `Firebase connection failed for <strong>${state.householdName}</strong>. Check your JSON config.`
    );
    console.error("Firebase init error:", err);
    return false;
  }
}

function pushStateToFirebase() {
  if (!firebaseConnected || !firebaseDbRef || isDemoMode || isReadOnlyMode()) return;
  try {
    const payload = { ...state };
    ignoreNextRemoteSnapshot = true;
    firebaseDbRef.set(payload).catch((err) => {
      ignoreNextRemoteSnapshot = false;
      console.error("Firebase write error:", err);
    });
  } catch (err) {
    ignoreNextRemoteSnapshot = false;
    console.error("Firebase payload error:", err);
  }
}

// --- Google Calendar API (Persistent Token + Auto-Sync + On-Calendar Reload) ---
function saveGcalToken(token, expiresInSeconds) {
  gcalAccessToken = token;
  const ttlMs = (Number(expiresInSeconds) || 3500) * 1000;
  gcalTokenExpiresAt = Date.now() + ttlMs - 60000; // Refresh 1 min early
  try {
    localStorage.setItem(
      GCAL_TOKEN_KEY,
      JSON.stringify({ token: gcalAccessToken, expiresAt: gcalTokenExpiresAt })
    );
  } catch (_) {}
}

function clearGcalToken() {
  gcalAccessToken = null;
  gcalTokenExpiresAt = 0;
  try {
    localStorage.removeItem(GCAL_TOKEN_KEY);
  } catch (_) {}
}

function loadSavedGcalToken() {
  try {
    const raw = localStorage.getItem(GCAL_TOKEN_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.token && parsed.expiresAt > Date.now()) {
      gcalAccessToken = parsed.token;
      gcalTokenExpiresAt = parsed.expiresAt;
      return true;
    }
    localStorage.removeItem(GCAL_TOKEN_KEY);
  } catch (_) {}
  return false;
}

function updateGcalStatusUI(msg) {
  const el = document.getElementById("gcal-status-text");
  if (el) el.innerHTML = msg;
  const discBtn = document.getElementById("btn-disconnect-gcal");
  if (discBtn) discBtn.classList.toggle("hidden", !gcalAccessToken);
}

function setCalendarSyncButtonState(isSyncing) {
  const btn = document.getElementById("btn-cal-sync");
  if (!btn) return;
  btn.disabled = isSyncing;
  btn.textContent = isSyncing ? "⏳ Syncing..." : "🔄 Sync";
}

function ensureGcalTokenClient() {
  const clientId = (state.googleClientId || "").trim();
  if (!clientId) return null;
  if (typeof google === "undefined" || !google.accounts || !google.accounts.oauth2) return null;

  if (!gcalTokenClient) {
    gcalTokenClient = google.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope: "https://www.googleapis.com/auth/calendar.readonly",
      callback: async (tokenResponse) => {
        if (tokenResponse.error) {
          updateGcalStatusUI("Google Calendar authorization failed or was canceled.");
          setCalendarSyncButtonState(false);
          return;
        }
        saveGcalToken(tokenResponse.access_token, tokenResponse.expires_in);
        updateGcalStatusUI('<span style="color:#15803d;font-weight:600;">Connected to Google Calendar.</span> Syncing events...');
        startGcalAutoSyncLoop();
        await fetchGoogleCalendarEvents({ silent: false });
      }
    });
  }
  return gcalTokenClient;
}

function connectGoogleCalendar(promptMode = "consent") {
  const clientId = (state.googleClientId || "").trim();
  if (!clientId) {
    alert("Add your Google OAuth 2.0 Web Client ID in the Setup Wizard first.");
    return;
  }
  const client = ensureGcalTokenClient();
  if (!client) {
    alert("Google Identity Services library is still loading. Please try again in a second.");
    return;
  }
  client.requestAccessToken({ prompt: promptMode });
}

async function fetchGoogleCalendarEvents({ silent = false, allowReconnect = false } = {}) {
  if (gcalSyncInFlight) return;

  if (!gcalAccessToken || Date.now() >= gcalTokenExpiresAt) {
    clearGcalToken();
    if (allowReconnect && (state.googleClientId || "").trim()) {
      connectGoogleCalendar("");
      return;
    }
    if (!silent) {
      connectGoogleCalendar("consent");
    } else {
      updateGcalStatusUI("Google Calendar session expired. Click Connect Google Calendar or 🔄 Sync on the calendar.");
    }
    return;
  }

  gcalSyncInFlight = true;
  setCalendarSyncButtonState(true);

  try {
    const timeMin = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
    const timeMax = new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString();
    const url = `https://www.googleapis.com/calendar/v3/calendars/primary/events?singleEvents=true&showDeleted=false&orderBy=startTime&timeMin=${encodeURIComponent(timeMin)}&timeMax=${encodeURIComponent(timeMax)}&maxResults=250`;

    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${gcalAccessToken}` }
    });

    if (res.status === 401) {
      clearGcalToken();
      gcalSyncInFlight = false;
      setCalendarSyncButtonState(false);
      if (allowReconnect) {
        connectGoogleCalendar("");
      } else {
        updateGcalStatusUI("Google Calendar session expired. Click 🔄 Sync or Connect Google Calendar.");
      }
      return;
    }

    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    // Filter out cancelled/deleted events so deletions on phone/web disappear immediately
    gcalEvents = (data.items || [])
      .filter(item => item.status !== "cancelled")
      .map(item => {
        const startDateTime = item.start?.dateTime || item.start?.date || "";
        const dateISO = startDateTime.slice(0, 10);
        const timeStr = item.start?.dateTime
          ? new Date(item.start.dateTime).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })
          : "";
        return {
          id: "gcal_" + item.id,
          type: "Google Calendar",
          title: `📅 ${item.summary || "(No Title)"}`,
          date: dateISO,
          time: timeStr,
          person: "Google",
          category: "Family",
          locationName: item.location || "",
          address: item.location || "",
          link: item.htmlLink || "",
          notes: item.description || "",
          shared: true,
          registry: [],
          fromGoogle: true
        };
      });

    const syncedTime = new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
    updateGcalStatusUI(`<span style="color:#15803d;font-weight:600;">Synced ${gcalEvents.length} events</span> (last updated ${syncedTime}).`);
    renderCalendar();
  } catch (err) {
    console.error("Google Calendar fetch error:", err);
    if (!silent) {
      updateGcalStatusUI("Could not load Google Calendar events. Try clicking 🔄 Sync again.");
    }
  } finally {
    gcalSyncInFlight = false;
    setCalendarSyncButtonState(false);
  }
}

function startGcalAutoSyncLoop() {
  if (gcalAutoSyncTimerId) {
    clearInterval(gcalAutoSyncTimerId);
    gcalAutoSyncTimerId = null;
  }
  gcalAutoSyncTimerId = setInterval(() => {
    if (!document.hidden && gcalAccessToken) {
      fetchGoogleCalendarEvents({ silent: true, allowReconnect: false });
    }
  }, 5 * 60 * 1000);
}

function initGoogleCalendarAutoSync() {
  if (isDemoMode || isGuestView) return;

  if (loadSavedGcalToken()) {
    updateGcalStatusUI('<span style="color:#15803d;font-weight:600;">Connected to Google Calendar.</span> Syncing latest events...');
    fetchGoogleCalendarEvents({ silent: true, allowReconnect: false });
    startGcalAutoSyncLoop();
  }

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && gcalAccessToken && !isDemoMode && !isGuestView) {
      fetchGoogleCalendarEvents({ silent: true, allowReconnect: false });
    }
  });
}

function disconnectGoogleCalendar() {
  if (gcalAutoSyncTimerId) {
    clearInterval(gcalAutoSyncTimerId);
    gcalAutoSyncTimerId = null;
  }
  if (gcalAccessToken && typeof google !== "undefined" && google.accounts?.oauth2) {
    google.accounts.oauth2.revoke(gcalAccessToken, () => {});
  }
  clearGcalToken();
  gcalEvents = [];
  updateGcalStatusUI("Disconnected from Google Calendar.");
  renderCalendar();
}

// --- AI Event Analyzer (Gemini API — On-Demand Single-Item Extraction) ---
function hasAiApiKey() {
  return Boolean((state?.aiApiKey || "").trim());
}

function updateAiAvailabilityUI() {
  const showAi = hasAiApiKey() && !isReadOnlyMode();
  const navLink = document.getElementById("nav-link-ai-analyzer");
  if (navLink) navLink.classList.toggle("hidden", !showAi);

  const openBtn = document.getElementById("btn-open-ai-analyzer-from-settings");
  if (openBtn) openBtn.classList.toggle("hidden", !showAi);

  const statusEl = document.getElementById("ai-key-status-text");
  if (statusEl) {
    statusEl.innerHTML = hasAiApiKey()
      ? `<span style="color:#15803d;font-weight:600;">AI API key saved.</span> <strong>✨ AI Event Analyzer</strong> is unlocked in your menu.`
      : `No AI API key configured yet. Paste a free Gemini key in the Setup Wizard to unlock it.`;
  }
}

function setAiStatus(msg, isError = false) {
  const el = document.getElementById("ai-analyzer-status");
  if (!el) return;
  el.style.color = isError ? "#b91c1c" : "";
  el.innerHTML = msg;
}

function switchActiveView(viewName) {
  document.querySelectorAll(".drawer-link").forEach(l => {
    l.classList.toggle("active", l.dataset.view === viewName);
  });
  document.querySelectorAll(".view").forEach(v => v.classList.add("hidden"));
  const target = document.getElementById(`view-${viewName}`);
  if (target) target.classList.remove("hidden");
  if (viewName === "ai-analyzer") {
    populatePersonSelectById("ai-ev-person");
  }
}

function resetAiAnalyzerForm() {
  pendingAiImageDataUrl = "";
  pendingAiImageMime = "image/jpeg";
  const imgInput = document.getElementById("ai-image-input");
  if (imgInput) imgInput.value = "";
  const textInput = document.getElementById("ai-text-input");
  if (textInput) textInput.value = "";
  const previewWrap = document.getElementById("ai-image-preview-wrap");
  if (previewWrap) previewWrap.classList.add("hidden");
  const previewImg = document.getElementById("ai-image-preview");
  if (previewImg) previewImg.src = "";
  const reviewCard = document.getElementById("ai-review-card");
  if (reviewCard) reviewCard.classList.add("hidden");
  setAiStatus("Ready. Tip: On the free Gemini tier, crop out sensitive personal details before uploading screenshots.");
}

function populateAiReviewCard(parsed) {
  populatePersonSelectById("ai-ev-person");

  const typeSelect = document.getElementById("ai-ev-type");
  const matchedType = AI_EVENT_TYPES.includes(parsed?.type) ? parsed.type : "Family Get Together";
  if (typeSelect) typeSelect.value = matchedType;

  document.getElementById("ai-ev-title").value = parsed?.title || "";
  document.getElementById("ai-ev-date").value = /^\d{4}-\d{2}-\d{2}$/.test(parsed?.date || "")
    ? parsed.date
    : toISODate(new Date());
  document.getElementById("ai-ev-time").value = /^\d{2}:\d{2}$/.test(parsed?.time || "")
    ? parsed.time
    : "12:00";
  document.getElementById("ai-ev-location-name").value = parsed?.locationName || "";
  document.getElementById("ai-ev-address").value = parsed?.address || "";
  document.getElementById("ai-ev-link").value = parsed?.link || "";
  document.getElementById("ai-ev-notes").value = parsed?.notes || "";
  document.getElementById("ai-ev-shared").checked = true;

  document.getElementById("ai-review-card").classList.remove("hidden");
}

async function runAiEventAnalysis() {
  if (isReadOnlyMode()) return;
  const apiKey = (state?.aiApiKey || "").trim();
  if (!apiKey) {
    setAiStatus("Add your Gemini API key in Setup & Integrations → Launch Clean-Slate Setup Wizard first.", true);
    return;
  }

  const pastedText = (document.getElementById("ai-text-input")?.value || "").trim();
  if (!pendingAiImageDataUrl && !pastedText) {
    setAiStatus("Upload a screenshot/photo or paste event text before clicking Analyze.", true);
    return;
  }

  const runBtn = document.getElementById("btn-run-ai-analyzer");
  if (runBtn) {
    runBtn.disabled = true;
    runBtn.textContent = "⏳ Analyzing...";
  }
  setAiStatus("Scanning event details with Gemini...");

  try {
    const todayISO = toISODate(new Date());
    const instruction = [
      `Today's date is ${todayISO}.`,
      "Extract event details from the provided image and/or text into strict JSON with these exact keys:",
      "title (string), type (one of: Dr. Appointment, Birthday Party, Family Get Together, Dinner, School / Sports / Activity, Vet / Pet Care, Travel / Vacation, Holiday / Celebration, Miscellaneous),",
      "date (YYYY-MM-DD, infer year from today if omitted), time (HH:MM in 24-hour format, or empty string if all-day/unknown),",
      "locationName (string), address (string), link (string URL if shown), notes (concise summary of extra details like cost, RSVP, dress code, or what to bring).",
      "If any field is missing, return an empty string for that field."
    ].join(" ");

    const parts = [{ text: instruction }];
    if (pastedText) {
      parts.push({ text: `Event text:\n${pastedText}` });
    }
    if (pendingAiImageDataUrl) {
      const base64Data = pendingAiImageDataUrl.split(",")[1];
      if (base64Data) {
        parts.push({
          inline_data: {
            mime_type: pendingAiImageMime || "image/jpeg",
            data: base64Data
          }
        });
      }
    }

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts }],
        generationConfig: {
          response_mime_type: "application/json",
          temperature: 0.1
        }
      })
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw new Error(`HTTP ${res.status}${errText ? ` — ${errText.slice(0, 140)}` : ""}`);
    }

    const data = await res.json();
    const rawJson = data?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
    const parsed = JSON.parse(rawJson);

    populateAiReviewCard(parsed);
    setAiStatus('<span style="color:#15803d;font-weight:600;">Event extracted!</span> Review and edit the fields on the right, then click <strong>Approve &amp; Add to Calendar</strong>.');
  } catch (err) {
    console.error("AI Event Analyzer error:", err);
    setAiStatus("Could not extract event details from that input. Try a clearer image or click <strong>+ Add Event Manually</strong> above.", true);
  } finally {
    if (runBtn) {
      runBtn.disabled = false;
      runBtn.textContent = "✨ Analyze With AI";
    }
  }
}

// --- Helpers ---
function toISODate(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function buildGoogleMapsHref(addressOrUrl) {
  if (!addressOrUrl) return "";
  const trimmed = addressOrUrl.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(trimmed)}`;
}

function normalizeExternalUrl(rawUrl) {
  if (!rawUrl) return "";
  const trimmed = rawUrl.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function formatLinkifiableText(text) {
  if (!text) return "";
  const urlPattern = /(https?:\/\/[^\s]+|www\.[^\s]+)/gi;
  return text.replace(urlPattern, (match) => {
    const href = normalizeExternalUrl(match);
    return `<a class="parent-link" href="${href}" target="_blank" rel="noopener noreferrer">${match}</a>`;
  });
}

function getEventTypeIcon(type) {
  switch (type) {
    case "Google Calendar":
      return "📅";
    case "Dr. Appointment":
      return "🩺";
    case "Birthday Party":
      return "🎂";
    case "Family Get Together":
      return "🏡";
    case "Dinner":
      return "🍽️";
    case "School / Sports / Activity":
      return "🎒";
    case "Vet / Pet Care":
      return "🐾";
    case "Travel / Vacation":
      return "✈️";
    case "Holiday / Celebration":
      return "🎉";
    default:
      return "📌";
  }
}

function getDependentIcon(type) {
  switch (type) {
    case "Pet / Dog":
      return "🐾";
    case "Parent / Elder":
      return "🧓";
    case "Sibling":
      return "🧑";
    case "Relative":
      return "🏡";
    default:
      return "💙";
  }
}

function formatBirthdayAndAge(birthdayISO) {
  if (!birthdayISO) return "";
  const [y, m, d] = birthdayISO.split("-").map(Number);
  if (!y || !m || !d) return "";

  const birthDate = new Date(y, m - 1, d);
  const today = new Date();

  let years = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    years--;
  }

  let ageLabel = "";
  if (years < 0) {
    ageLabel = "Upcoming";
  } else if (years < 2) {
    let totalMonths = (today.getFullYear() - birthDate.getFullYear()) * 12 + (today.getMonth() - birthDate.getMonth());
    if (today.getDate() < birthDate.getDate()) totalMonths--;
    totalMonths = Math.max(0, totalMonths);
    ageLabel = `${totalMonths} mo${totalMonths === 1 ? "" : "s"} old`;
  } else {
    ageLabel = `Age ${years}`;
  }

  const formattedDate = birthDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });

  return `${ageLabel} • ${formattedDate}`;
}

function getActiveEvents() {
  if (activeCircle === "home") {
    const base = isGuestView ? state.events.filter(e => e.shared) : state.events;
    return isGuestView ? base : [...base, ...gcalEvents];
  }
  const circle = state.linkedCircles.find(c => c.id === activeCircle);
  return circle ? circle.events : [];
}

function getEventCategory(ev) {
  if (ev.category) return ev.category;
  if (ev.person === "Parents") return "Parents";
  if (ev.person === "Family") return "Family";
  return "Child";
}

function resizeImageToDataURL(file, maxDim = 240, quality = 0.85) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read file"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image file"));
      img.onload = () => {
        const scale = Math.min(maxDim / img.width, maxDim / img.height, 1);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

// --- Rolling Photo Gallery & Full-Screen Idle Screensaver ---
function getGalleryPhotos() {
  return Array.isArray(state.photos) ? state.photos : [];
}

function showPhotoAtIndex(idx, animate = true) {
  const photos = getGalleryPhotos();
  const imgEl = document.getElementById("gallery-slide-img");
  const emptyEl = document.getElementById("gallery-empty-state");
  const barEl = document.getElementById("gallery-overlay-bar");
  const counterEl = document.getElementById("gallery-counter");
  const ssImg = document.getElementById("screensaver-img");

  if (photos.length === 0) {
    currentPhotoIndex = 0;
    imgEl.classList.add("hidden");
    imgEl.src = "";
    emptyEl.classList.remove("hidden");
    barEl.classList.add("hidden");
    if (isScreensaverActive) exitScreensaver();
    return;
  }

  currentPhotoIndex = ((idx % photos.length) + photos.length) % photos.length;
  const activePhoto = photos[currentPhotoIndex];

  emptyEl.classList.add("hidden");
  imgEl.classList.remove("hidden");
  barEl.classList.remove("hidden");
  counterEl.textContent = `${currentPhotoIndex + 1} / ${photos.length}`;

  if (animate) {
    imgEl.classList.add("is-fading");
    if (isScreensaverActive && ssImg) ssImg.classList.add("is-fading");
    setTimeout(() => {
      imgEl.src = activePhoto.dataUrl;
      imgEl.classList.remove("is-fading");
      if (isScreensaverActive && ssImg) {
        ssImg.src = activePhoto.dataUrl;
        ssImg.classList.remove("is-fading");
      }
    }, 180);
  } else {
    imgEl.src = activePhoto.dataUrl;
    if (isScreensaverActive && ssImg) ssImg.src = activePhoto.dataUrl;
  }
}

function restartGallerySlideshowTimer() {
  if (galleryTimerId) {
    clearInterval(galleryTimerId);
    galleryTimerId = null;
  }
  const photos = getGalleryPhotos();
  if (photos.length <= 1) return;
  if (galleryPaused && !isScreensaverActive) return;

  const intervalMs = Math.max(3, Number(state.slideIntervalSeconds) || 8) * 1000;
  galleryTimerId = setInterval(() => {
    showPhotoAtIndex(currentPhotoIndex + 1, true);
  }, intervalMs);
}

function renderPhotoGallery() {
  const toggleBtn = document.getElementById("btn-gallery-toggle");
  if (toggleBtn) toggleBtn.textContent = galleryPaused ? "▶" : "⏸";
  showPhotoAtIndex(currentPhotoIndex, false);
  restartGallerySlideshowTimer();
}

function renderPhotoManagerModal() {
  const grid = document.getElementById("photo-manager-grid");
  if (!grid) return;
  const photos = getGalleryPhotos();

  if (photos.length === 0) {
    grid.innerHTML = `<p class="subtitle" style="grid-column:1/-1; margin-top:0.5rem;">Your album is empty. Tap "+ Add More Photos" above to upload pictures from your phone or computer.</p>`;
    return;
  }

  grid.innerHTML = photos.map((p, idx) => `
    <div class="photo-thumb-card">
      <img src="${p.dataUrl}" alt="${p.name || `Photo ${idx + 1}`}" />
      <button type="button" class="photo-delete-btn" data-delete-photo="${p.id}" title="Remove photo">✕</button>
    </div>
  `).join("");

  grid.querySelectorAll("[data-delete-photo]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (isReadOnlyMode()) return;
      state.photos = getGalleryPhotos().filter(item => item.id !== btn.dataset.deletePhoto);
      saveState();
      renderPhotoGallery();
      renderPhotoManagerModal();
    });
  });
}

async function handleBatchPhotoUpload(fileList) {
  if (isReadOnlyMode() || !fileList || fileList.length === 0) return;
  if (!Array.isArray(state.photos)) state.photos = [];

  const files = Array.from(fileList).filter(f => f.type.startsWith("image/"));
  for (const file of files) {
    try {
      const compressedUrl = await resizeImageToDataURL(file, 1280, 0.82);
      state.photos.push({
        id: "ph_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        name: file.name,
        dataUrl: compressedUrl
      });
    } catch (_) {
      // Skip unreadable image file
    }
  }

  try {
    saveState();
  } catch (err) {
    alert("Browser storage limit reached—some photos could not be saved. Try removing older photos in Manage.");
  }

  currentPhotoIndex = Math.max(0, state.photos.length - files.length);
  renderPhotoGallery();
  if (!document.getElementById("modal-photos").classList.contains("hidden")) {
    renderPhotoManagerModal();
  }
}

function updateScreensaverClock() {
  const now = new Date();
  const clockEl = document.getElementById("screensaver-clock");
  const dateEl = document.getElementById("screensaver-date");
  if (clockEl) {
    clockEl.textContent = now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  }
  if (dateEl) {
    dateEl.textContent = now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  }
}

function enterScreensaver(manual = false) {
  const photos = getGalleryPhotos();
  if (photos.length === 0) {
    if (manual) {
      alert("Upload at least one photo to the Family Photo Gallery first to use the photo screensaver.");
    }
    return;
  }

  isScreensaverActive = true;
  const overlay = document.getElementById("screensaver-overlay");
  const ssImg = document.getElementById("screensaver-img");
  ssImg.src = photos[currentPhotoIndex % photos.length].dataUrl;
  overlay.classList.remove("hidden");

  updateScreensaverClock();
  if (screensaverClockId) clearInterval(screensaverClockId);
  screensaverClockId = setInterval(updateScreensaverClock, 15000);
  restartGallerySlideshowTimer();
}

function exitScreensaver() {
  if (!isScreensaverActive) return;
  isScreensaverActive = false;
  document.getElementById("screensaver-overlay").classList.add("hidden");
  if (screensaverClockId) {
    clearInterval(screensaverClockId);
    screensaverClockId = null;
  }
  restartGallerySlideshowTimer();
  resetIdleTimer();
}

function resetIdleTimer() {
  if (idleTimerId) {
    clearTimeout(idleTimerId);
    idleTimerId = null;
  }
  const mins = Number(state?.screensaverMinutes ?? 5);
  if (mins <= 0) return;

  idleTimerId = setTimeout(() => {
    if (!isScreensaverActive) {
      enterScreensaver(false);
    }
  }, mins * 60 * 1000);
}

function initIdleMonitor() {
  const onUserActivity = () => {
    if (isScreensaverActive) return;
    resetIdleTimer();
  };

  ["pointerdown", "keydown", "touchstart", "wheel"].forEach(evtName => {
    window.addEventListener(evtName, onUserActivity, { passive: true });
  });

  const overlay = document.getElementById("screensaver-overlay");
  overlay.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    e.stopPropagation();
    exitScreensaver();
  });

  resetIdleTimer();
}

// --- Non-Overlapping 12-Column Auto-Flow Grid Layout Engine ---
function setCardGridSpan(card, cols, rows) {
  const safeCols = Math.min(12, Math.max(3, Math.round(cols)));
  const safeRows = Math.min(6, Math.max(1, Math.round(rows)));

  for (let c = 3; c <= 12; c++) card.classList.remove(`col-span-${c}`);
  for (let r = 1; r <= 6; r++) card.classList.remove(`row-span-${r}`);

  card.classList.add(`col-span-${safeCols}`, `row-span-${safeRows}`);
  card.dataset.cols = String(safeCols);
  card.dataset.rows = String(safeRows);
}

function applyWidgetGrid() {
  const container = document.getElementById("widget-grid");
  if (!container) return;

  if (!state.widgetGrid) state.widgetGrid = {};
  if (!Array.isArray(state.widgetOrder) || state.widgetOrder.length === 0) {
    state.widgetOrder = [...DEFAULT_WIDGET_ORDER];
  } else {
    DEFAULT_WIDGET_ORDER.forEach(key => {
      if (!state.widgetOrder.includes(key)) state.widgetOrder.push(key);
    });
  }

  state.widgetOrder.forEach(key => {
    const card = container.querySelector(`[data-widget="${key}"]`);
    if (card) container.appendChild(card);
  });

  container.querySelectorAll(".widget-card").forEach(card => {
    const key = card.dataset.widget;
    const saved = state.widgetGrid[key] || DEFAULT_WIDGET_GRID[key] || { cols: 4, rows: 2 };
    setCardGridSpan(card, saved.cols, saved.rows);
  });
}

function saveSingleWidgetGrid(card) {
  const key = card.dataset.widget;
  if (!key) return;
  if (!state.widgetGrid) state.widgetGrid = {};

  state.widgetGrid[key] = {
    cols: Number(card.dataset.cols) || DEFAULT_WIDGET_GRID[key].cols,
    rows: Number(card.dataset.rows) || DEFAULT_WIDGET_GRID[key].rows
  };
  saveState();
}

function saveWidgetOrderFromDOM() {
  const container = document.getElementById("widget-grid");
  if (!container) return;
  state.widgetOrder = Array.from(container.querySelectorAll(".widget-card"))
    .map(c => c.dataset.widget)
    .filter(Boolean);
  saveState();
}

function findBestGridInsertReference(container, draggedCard, pointerX, pointerY) {
  const siblings = Array.from(container.querySelectorAll(".widget-card:not(.hidden)"))
    .filter(c => c !== draggedCard);

  if (siblings.length === 0) return null;

  let closestCard = null;
  let closestDist = Infinity;

  siblings.forEach(card => {
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dist = Math.hypot(pointerX - cx, pointerY - cy);
    if (dist < closestDist) {
      closestDist = dist;
      closestCard = card;
    }
  });

  if (!closestCard) return null;

  const rect = closestCard.getBoundingClientRect();
  const rowTolerance = 45;
  const isAboveRow = pointerY < rect.top - rowTolerance;
  const isBelowRow = pointerY > rect.bottom + rowTolerance;

  if (isAboveRow) return closestCard;
  if (isBelowRow) return closestCard.nextSibling;

  const isBeforeHorizontal = pointerX < rect.left + rect.width / 2;
  return isBeforeHorizontal ? closestCard : closestCard.nextSibling;
}

function initGridInteractions() {
  const container = document.getElementById("widget-grid");
  if (!container) return;

  container.querySelectorAll(".widget-card").forEach(card => {
    const dragHandle = card.querySelector(".widget-drag-handle");
    if (dragHandle) {
      dragHandle.addEventListener("pointerdown", (e) => {
        if (isReadOnlyMode() || window.innerWidth <= 900) return;
        if (e.target.closest("button, label, input, select, textarea, a")) return;

        e.preventDefault();
        card.classList.add("is-dragging");
        let lastMoveTime = 0;

        const onPointerMove = (moveEvt) => {
          const now = Date.now();
          if (now - lastMoveTime < 70) return;
          lastMoveTime = now;

          const insertBeforeNode = findBestGridInsertReference(
            container,
            card,
            moveEvt.clientX,
            moveEvt.clientY
          );

          if (insertBeforeNode !== card && insertBeforeNode !== card.nextSibling) {
            container.insertBefore(card, insertBeforeNode);
          }
        };

        const onPointerUp = () => {
          card.classList.remove("is-dragging");
          saveWidgetOrderFromDOM();
          window.removeEventListener("pointermove", onPointerMove);
          window.removeEventListener("pointerup", onPointerUp);
        };

        window.addEventListener("pointermove", onPointerMove);
        window.addEventListener("pointerup", onPointerUp);
      });
    }

    card.querySelectorAll(".resize-handle").forEach(handle => {
      handle.addEventListener("pointerdown", (e) => {
        if (isReadOnlyMode() || window.innerWidth <= 900) return;

        e.preventDefault();
        e.stopPropagation();
        card.classList.add("is-resizing");

        const dir = handle.dataset.dir;
        const startX = e.clientX;
        const startY = e.clientY;
        const origCols = Number(card.dataset.cols) || 4;
        const origRows = Number(card.dataset.rows) || 2;

        const gapPx = 18;
        const colStep = Math.max(60, (container.clientWidth - gapPx * 11) / 12 + gapPx);
        const rowStep = 150 + gapPx;

        const onPointerMove = (moveEvt) => {
          let nextCols = origCols;
          let nextRows = origRows;

          if (dir === "e" || dir === "se") {
            const deltaCols = Math.round((moveEvt.clientX - startX) / colStep);
            nextCols = Math.min(12, Math.max(3, origCols + deltaCols));
          }
          if (dir === "s" || dir === "se") {
            const deltaRows = Math.round((moveEvt.clientY - startY) / rowStep);
            nextRows = Math.min(6, Math.max(1, origRows + deltaRows));
          }

          setCardGridSpan(card, nextCols, nextRows);
        };

        const onPointerUp = () => {
          card.classList.remove("is-resizing");
          window.removeEventListener("pointermove", onPointerMove);
          window.removeEventListener("pointerup", onPointerUp);
          saveSingleWidgetGrid(card);
        };

        window.addEventListener("pointermove", onPointerMove);
        window.addEventListener("pointerup", onPointerUp);
      });
    });
  });
}

// --- Initialization ---
function init() {
  const savedLive = localStorage.getItem(STORAGE_KEY);
  const urlGuestCode = getGuestCodeFromUrl();

  if (savedLive) {
    state = JSON.parse(savedLive);
    if (!state.widgetGrid) state.widgetGrid = {};
    if (!Array.isArray(state.widgetOrder) || state.widgetOrder.length === 0) {
      state.widgetOrder = [...DEFAULT_WIDGET_ORDER];
    }
    if (!Array.isArray(state.photos)) state.photos = [];
    if (typeof state.screensaverMinutes !== "number") state.screensaverMinutes = 5;
    if (typeof state.slideIntervalSeconds !== "number") state.slideIntervalSeconds = 8;
    if (!state.parents) state.parents = [];
    if (!state.kids) state.kids = [];
    if (!state.dependents) state.dependents = [];
    if (!state.contacts) state.contacts = [];
    if (typeof state.notepadText !== "string") state.notepadText = "";
    if (typeof state.googleClientId !== "string") state.googleClientId = "";
    state.adminEmails = normalizeAdminEmails(state.adminEmails);

    if (state.firebaseConfig && !state.cloudDbConfig) {
      state.cloudDbConfig = state.firebaseConfig;
      delete state.firebaseConfig;
    }
    if (state.geminiKey && !state.aiApiKey) {
      state.aiApiKey = state.geminiKey;
      delete state.geminiKey;
    }
    isDemoMode = false;
    document.getElementById("demo-banner").classList.add("hidden");
    initFirebaseSync(true);
  } else {
    state = structuredClone(DEMO_SEED);
    isDemoMode = true;
  }

  // Auto-enter strictly view-only Guest Mode if opened via ?guest=CODE or #guest=CODE
  if (urlGuestCode && state.guestCode && urlGuestCode === state.guestCode.toUpperCase()) {
    isGuestView = true;
  }

  bindUIEvents();
  initGridInteractions();
  initWhiteboard();
  initIdleMonitor();
  initGoogleCalendarAutoSync();
  updateAdminAuthUI();
  renderAll();
}

function saveState() {
  if (!isDemoMode && !isReadOnlyMode()) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    pushStateToFirebase();
  }
}

// --- Clean-Slate Transition (Wipes Demo / Old Data Completely) ---
function exitDemoAndLaunchWizard() {
  state = structuredClone(BLANK_STATE);
  isDemoMode = false;
  isGuestView = false;
  activeCircle = "home";
  currentPhotoIndex = 0;
  firebaseConnected = false;
  firebaseDbRef = null;
  clearGcalToken();
  gcalEvents = [];
  localStorage.removeItem(STORAGE_KEY);

  const canvas = document.getElementById("whiteboard-canvas");
  canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);

  document.getElementById("demo-banner").classList.add("hidden");
  renderAll();
  document.getElementById("modal-wizard").classList.remove("hidden");
}

// --- Rendering ---
function renderAll() {
  document.getElementById("household-title").textContent = state.householdName;
  document.getElementById("display-guest-code").textContent = state.guestCode || "NOT SET";

  const timeoutSel = document.getElementById("select-screensaver-timeout");
  if (timeoutSel) timeoutSel.value = String(state.screensaverMinutes ?? 5);
  const intervalSel = document.getElementById("select-slide-interval");
  if (intervalSel) intervalSel.value = String(state.slideIntervalSeconds ?? 8);

  const readOnly = isReadOnlyMode();
  const roleBadge = document.getElementById("role-badge");
  if (isGuestView) {
    roleBadge.textContent = "Guest View (Read-Only)";
  } else if (isDemoMode) {
    roleBadge.textContent = "Demo Admin";
  } else if (readOnly) {
    roleBadge.textContent = "View-Only (Sign In as Admin)";
  } else {
    roleBadge.textContent = "Household Admin";
  }

  document.querySelectorAll(".admin-only").forEach(el => {
    el.classList.toggle("hidden", readOnly);
  });

  updateAdminAuthUI();
  updateAiAvailabilityUI();
  applyWidgetGrid();
  renderPhotoGallery();
  renderNotepad();
  renderCalendarSwitcher();
  renderCalendar();
  renderChores();
  renderGroceries();
  renderParents();
  renderKids();
  renderDependents();
  renderContacts();
  renderLinkedCircles();
}

function renderNotepad() {
  const area = document.getElementById("notepad-area");
  area.value = state.notepadText || "";
  area.disabled = isReadOnlyMode();
}

function renderCalendarSwitcher() {
  const select = document.getElementById("calendar-switcher");
  select.innerHTML = `<option value="home">🏠 ${state.householdName} (${isGuestView ? "Shared View" : "Full View"})</option>`;
  state.linkedCircles.forEach(c => {
    const opt = document.createElement("option");
    opt.value = c.id;
    opt.textContent = `🔗 ${c.name}`;
    if (activeCircle === c.id) opt.selected = true;
    select.appendChild(opt);
  });
}

function populatePersonSelectById(selectId) {
  const select = document.getElementById(selectId);
  if (!select) return;
  select.innerHTML = `
    <option value="Family|Family">🏠 Whole Family (Terracotta)</option>
    <option value="Parents|Parents">👤 Parents — Both (Blue)</option>
  `;
  (state.parents || []).forEach(p => {
    const opt = document.createElement("option");
    opt.value = `${p.name}|Parents`;
    opt.textContent = `👤 ${p.name} (Blue)`;
    select.appendChild(opt);
  });

  const kidsAllOpt = document.createElement("option");
  kidsAllOpt.value = "Kids|Child";
  kidsAllOpt.textContent = "🧸 Kids — All (Green)";
  select.appendChild(kidsAllOpt);

  (state.kids || []).forEach(k => {
    const opt = document.createElement("option");
    opt.value = `${k.name}|Child`;
    opt.textContent = `🧸 ${k.name} (Green)`;
    select.appendChild(opt);
  });

  (state.dependents || []).forEach(d => {
    const icon = getDependentIcon(d.type);
    const opt = document.createElement("option");
    opt.value = `${d.name}|Dependent`;
    opt.textContent = `${icon} ${d.name} (${d.type})`;
    select.appendChild(opt);
  });
}

function populateEventPersonDropdown() {
  populatePersonSelectById("ev-person");
}

function openEventModal(eventToEdit = null, defaultDateISO = null) {
  if (isReadOnlyMode()) return;
  editingEventId = eventToEdit ? eventToEdit.id : null;
  populateEventPersonDropdown();

  document.getElementById("event-modal-title").textContent = eventToEdit ? "Edit Calendar Event" : "Add Calendar Event";
  document.getElementById("ev-type").value = eventToEdit ? (eventToEdit.type || "Family Get Together") : "Family Get Together";
  document.getElementById("ev-title").value = eventToEdit ? eventToEdit.title : "";
  document.getElementById("ev-date").value = eventToEdit ? eventToEdit.date : (defaultDateISO || toISODate(new Date()));
  document.getElementById("ev-time").value = eventToEdit ? (eventToEdit.time || "") : "";

  const personSelect = document.getElementById("ev-person");
  if (eventToEdit) {
    const targetVal = `${eventToEdit.person}|${getEventCategory(eventToEdit)}`;
    const hasMatch = Array.from(personSelect.options).some(opt => opt.value === targetVal);
    if (hasMatch) personSelect.value = targetVal;
  }

  document.getElementById("ev-location-name").value = eventToEdit ? (eventToEdit.locationName || "") : "";
  document.getElementById("ev-address").value = eventToEdit ? (eventToEdit.address || "") : "";
  document.getElementById("ev-link").value = eventToEdit ? (eventToEdit.link || "") : "";
  document.getElementById("ev-notes").value = eventToEdit ? (eventToEdit.notes || "") : "";
  document.getElementById("ev-shared").checked = eventToEdit ? Boolean(eventToEdit.shared) : true;
  document.getElementById("ev-registry").value = eventToEdit && eventToEdit.registry
    ? eventToEdit.registry.map(r => r.item).join(", ")
    : "";

  document.getElementById("modal-event").classList.remove("hidden");
}

function renderCalendar() {
  const grid = document.getElementById("calendar-grid");
  const label = document.getElementById("cal-month-label");
  const btnMonth = document.getElementById("btn-view-month");
  const btnWeek = document.getElementById("btn-view-week");

  grid.innerHTML = "";
  grid.classList.toggle("week-mode", calViewMode === "week");

  btnMonth.className = calViewMode === "month" ? "btn btn-primary btn-xs" : "btn btn-ghost btn-xs";
  btnWeek.className = calViewMode === "week" ? "btn btn-primary btn-xs" : "btn btn-ghost btn-xs";

  const todayISO = toISODate(new Date());
  const eventsSource = getActiveEvents();
  const year = calCursorDate.getFullYear();
  const month = calCursorDate.getMonth();

  let startDate = null;
  let totalDays = 0;

  if (calViewMode === "month") {
    label.textContent = calCursorDate.toLocaleDateString("en-US", { month: "long", year: "numeric" });
    const firstOfMonth = new Date(year, month, 1);
    const startOffset = firstOfMonth.getDay();
    startDate = new Date(year, month, 1 - startOffset);

    const lastOfMonth = new Date(year, month + 1, 0);
    const neededCells = startOffset + lastOfMonth.getDate();
    totalDays = neededCells <= 35 ? 35 : 42;
  } else {
    const dayOfWeek = calCursorDate.getDay();
    startDate = new Date(year, month, calCursorDate.getDate() - dayOfWeek);
    const endDate = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate() + 6);
    label.textContent = `${startDate.toLocaleDateString("en-US", { month: "short", day: "numeric" })} – ${endDate.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}`;
    totalDays = 7;
  }

  for (let i = 0; i < totalDays; i++) {
    const cellDate = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate() + i);
    const iso = toISODate(cellDate);
    const dayEvents = eventsSource
      .filter(e => e.date === iso)
      .sort((a, b) => (a.time || "").localeCompare(b.time || ""));

    const cell = document.createElement("div");
    cell.className = "cal-cell";
    if (calViewMode === "month" && cellDate.getMonth() !== month) {
      cell.classList.add("other-month");
    }
    if (iso === todayISO) {
      cell.classList.add("today");
    }

    const dayHeader = document.createElement("div");
    dayHeader.className = "cal-day-num";
    dayHeader.innerHTML = `<span>${cellDate.getDate()}</span>${dayEvents.length > 0 ? `<span class="subtitle">${dayEvents.length}</span>` : ""}`;
    cell.appendChild(dayHeader);

    const maxVisible = calViewMode === "week" ? 6 : 2;
    dayEvents.slice(0, maxVisible).forEach(ev => {
      const pill = document.createElement("div");
      pill.className = "cal-pill";
      pill.dataset.category = getEventCategory(ev);
      const typeIcon = ev.fromGoogle ? "" : (ev.type ? `${getEventTypeIcon(ev.type)} ` : (ev.registry && ev.registry.length > 0 ? "🎁 " : ""));
      const whoTag = !ev.fromGoogle && ev.person && ev.person !== "Family" ? ` (${ev.person})` : "";
      pill.textContent = `${typeIcon}${ev.time ? ev.time + " " : ""}${ev.title}${whoTag}`;
      cell.appendChild(pill);
    });

    if (dayEvents.length > maxVisible) {
      const more = document.createElement("div");
      more.className = "subtitle";
      more.style.fontSize = "0.7rem";
      more.textContent = `+${dayEvents.length - maxVisible} more`;
      cell.appendChild(more);
    }

    cell.addEventListener("click", () => openDayDetailModal(iso, cellDate));
    grid.appendChild(cell);
  }
}

function openDayDetailModal(isoDate, dateObj) {
  selectedDateISO = isoDate;
  const formatted = dateObj.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
  });
  document.getElementById("day-modal-title").textContent = formatted;

  const container = document.getElementById("day-modal-events");
  container.innerHTML = "";

  const dayEvents = getActiveEvents()
    .filter(e => e.date === isoDate)
    .sort((a, b) => (a.time || "").localeCompare(b.time || ""));

  if (dayEvents.length === 0) {
    container.innerHTML = `<p class="subtitle">No events scheduled for this day.</p>`;
  } else {
    dayEvents.forEach(ev => {
      const row = document.createElement("div");
      row.className = "event-item";
      row.dataset.category = getEventCategory(ev);
      row.style.flexDirection = "column";
      row.style.alignItems = "stretch";
      row.style.gap = "0.5rem";

      const typeLabel = ev.fromGoogle
        ? "📅 Google Calendar (Synced)"
        : (ev.type ? `${getEventTypeIcon(ev.type)} ${ev.type}` : "📌 Event");

      const locationHtml = (ev.locationName || ev.address)
        ? `<div style="font-size:0.85rem;">
             ${ev.locationName ? `<strong>Location:</strong> ${ev.locationName}` : ""}
             ${ev.address ? `<div class="subtitle">${/^https?:\/\//i.test(ev.address.trim()) ? "Saved Location" : ev.address}</div>` : ""}
           </div>`
        : "";

      const notesHtml = ev.notes
        ? `<div style="font-size:0.85rem; padding:0.45rem 0.6rem; border-radius:8px; background:var(--bg-canvas); border:1px solid var(--border-color);">${formatLinkifiableText(ev.notes)}</div>`
        : "";

      const actionLinks = [];
      if (ev.address) {
        actionLinks.push(`<a class="map-btn-link" style="margin-top:0;" href="${buildGoogleMapsHref(ev.address)}" target="_blank" rel="noopener noreferrer">📍 Open in Google Maps</a>`);
      }
      if (ev.link) {
        actionLinks.push(`<a class="map-btn-link" style="margin-top:0;" href="${normalizeExternalUrl(ev.link)}" target="_blank" rel="noopener noreferrer">🔗 Open Related Link</a>`);
      }
      if (ev.registry && ev.registry.length > 0) {
        actionLinks.push(`<button class="btn btn-outline btn-xs" data-open-reg="${ev.id}">🎁 Registry (${ev.registry.length})</button>`);
      }

      const adminControlsHtml = (!isReadOnlyMode() && activeCircle === "home" && !ev.fromGoogle)
        ? `<div style="display:flex; gap:0.35rem;">
             <button class="btn btn-outline btn-xs" data-edit-event="${ev.id}">Edit</button>
             <button class="btn btn-ghost btn-xs" data-delete-event="${ev.id}">Delete</button>
           </div>`
        : "";

      row.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.5rem;">
          <div>
            <span class="badge" style="margin-bottom:0.3rem; display:inline-block;">${typeLabel}</span>
            <div style="font-size:1rem;"><strong>${ev.title}</strong></div>
            <div class="subtitle">${ev.time || "All day"} • ${ev.person} ${ev.shared ? "• Shared" : "• Private"}</div>
          </div>
          ${adminControlsHtml}
        </div>
        ${locationHtml}
        ${notesHtml}
        ${actionLinks.length > 0 ? `<div style="display:flex; flex-wrap:wrap; gap:0.45rem; align-items:center;">${actionLinks.join("")}</div>` : ""}
      `;
      container.appendChild(row);
    });

    container.querySelectorAll("[data-open-reg]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.getElementById("modal-day-detail").classList.add("hidden");
        openRegistryModal(btn.dataset.openReg);
      });
    });

    container.querySelectorAll("[data-edit-event]").forEach(btn => {
      btn.addEventListener("click", () => {
        const ev = state.events.find(item => item.id === btn.dataset.editEvent);
        if (ev) {
          document.getElementById("modal-day-detail").classList.add("hidden");
          openEventModal(ev);
        }
      });
    });

    container.querySelectorAll("[data-delete-event]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (isReadOnlyMode()) return;
        state.events = state.events.filter(item => item.id !== btn.dataset.deleteEvent);
        saveState();
        renderCalendar();
        openDayDetailModal(isoDate, dateObj);
      });
    });
  }

  document.getElementById("modal-day-detail").classList.remove("hidden");
}

function openRegistryModal(eventId) {
  let ev = state.events.find(e => e.id === eventId);
  if (!ev) {
    state.linkedCircles.forEach(c => {
      const found = c.events.find(e => e.id === eventId);
      if (found) ev = found;
    });
  }
  if (!ev) return;

  activeEventForRegistry = ev;
  document.getElementById("reg-modal-title").textContent = `${ev.title} — Gift Registry`;
  const ul = document.getElementById("registry-items-list");
  ul.innerHTML = "";

  const readOnly = isReadOnlyMode();
  ev.registry.forEach((reg) => {
    const li = document.createElement("li");
    if (reg.claimedBy) li.classList.add("done");

    const itemHtml = formatLinkifiableText(reg.item);
    const claimedHtml = reg.claimedBy ? ` <strong>(Claimed by ${reg.claimedBy})</strong>` : "";
    const btnHtml = readOnly
      ? ""
      : `<button class="btn ${reg.claimedBy ? "btn-ghost" : "btn-primary"} btn-xs">
           ${reg.claimedBy ? "Unclaim" : "Claim Gift"}
         </button>`;

    li.innerHTML = `<span>${itemHtml}${claimedHtml}</span>${btnHtml}`;
    const btn = li.querySelector("button");
    if (btn) {
      btn.addEventListener("click", () => {
        if (isReadOnlyMode()) return;
        reg.claimedBy = reg.claimedBy ? null : "Household Admin";
        saveState();
        openRegistryModal(eventId);
      });
    }
    ul.appendChild(li);
  });

  document.getElementById("modal-registry").classList.remove("hidden");
}

function renderChores() {
  const ul = document.getElementById("chore-list");
  ul.innerHTML = "";
  const doneCount = state.chores.filter(c => c.done).length;
  document.getElementById("chore-progress").textContent = `${doneCount}/${state.chores.length}`;
  const readOnly = isReadOnlyMode();

  state.chores.forEach(chore => {
    const li = document.createElement("li");
    if (chore.done) li.classList.add("done");
    li.innerHTML = `
      <label class="checkbox-row">
        <input type="checkbox" ${chore.done ? "checked" : ""} ${readOnly ? "disabled" : ""} />
        <span>${formatLinkifiableText(chore.text)}</span>
      </label>
    `;
    li.querySelector("input").addEventListener("change", (e) => {
      if (isReadOnlyMode()) return;
      chore.done = e.target.checked;
      saveState();
      renderChores();
    });
    ul.appendChild(li);
  });
}

function renderGroceries() {
  const ul = document.getElementById("grocery-list");
  ul.innerHTML = "";
  const readOnly = isReadOnlyMode();

  state.groceries.forEach(item => {
    const li = document.createElement("li");
    if (item.done) li.classList.add("done");
    li.innerHTML = `
      <label class="checkbox-row">
        <input type="checkbox" ${item.done ? "checked" : ""} ${readOnly ? "disabled" : ""} />
        <span>${formatLinkifiableText(item.text)}</span>
      </label>
    `;
    li.querySelector("input").addEventListener("change", (e) => {
      if (isReadOnlyMode()) return;
      item.done = e.target.checked;
      saveState();
      renderGroceries();
    });
    ul.appendChild(li);
  });
}

// --- Parent Profile Cards & Modal Form ---
function updateParentPhotoPreview(photoDataUrl) {
  const img = document.getElementById("parent-photo-preview");
  const placeholder = document.getElementById("parent-photo-placeholder");
  const removeBtn = document.getElementById("btn-remove-parent-photo");

  if (photoDataUrl) {
    img.src = photoDataUrl;
    img.classList.remove("hidden");
    placeholder.classList.add("hidden");
    removeBtn.classList.remove("hidden");
  } else {
    img.src = "";
    img.classList.add("hidden");
    placeholder.classList.remove("hidden");
    removeBtn.classList.add("hidden");
  }
}

function openParentModal(parentToEdit = null) {
  if (isReadOnlyMode()) return;
  editingParentId = parentToEdit ? parentToEdit.id : null;
  pendingParentPhoto = parentToEdit && parentToEdit.photo ? parentToEdit.photo : "";

  document.getElementById("parent-modal-title").textContent = parentToEdit ? "Edit Parent Profile" : "Create Parent Profile";
  document.getElementById("parent-photo-input").value = "";
  updateParentPhotoPreview(pendingParentPhoto);

  document.getElementById("parent-name").value = parentToEdit ? parentToEdit.name : "";
  document.getElementById("parent-phone-personal").value = parentToEdit ? (parentToEdit.phonePersonal || "") : "";
  document.getElementById("parent-phone-work").value = parentToEdit ? (parentToEdit.phoneWork || "") : "";
  document.getElementById("parent-work-name").value = parentToEdit ? (parentToEdit.workName || "") : "";
  document.getElementById("parent-work-address").value = parentToEdit ? (parentToEdit.workAddress || "") : "";

  document.getElementById("modal-parent").classList.remove("hidden");
}

function renderParents() {
  const grid = document.getElementById("parents-grid");
  const parentsList = state.parents || [];

  if (parentsList.length === 0) {
    grid.innerHTML = `<p class="subtitle">No parent profiles added yet. Click "+ Create Parent Profile" to add one.</p>`;
    return;
  }

  const readOnly = isReadOnlyMode();
  grid.innerHTML = parentsList.map(p => {
    const avatarHtml = p.photo
      ? `<img src="${p.photo}" alt="${p.name}" class="kid-avatar" />`
      : `<div class="kid-avatar">👤</div>`;

    const actionsHtml = readOnly
      ? ""
      : `<div style="display:flex; gap:0.35rem;">
           <button class="btn btn-outline btn-xs" data-edit-parent="${p.id}">Edit</button>
           <button class="btn btn-ghost btn-xs" data-delete-parent="${p.id}">Delete</button>
         </div>`;

    const personalLine = p.phonePersonal
      ? `<p><strong>Personal Phone:</strong> <a class="parent-link" href="tel:${p.phonePersonal.replace(/[^+\d]/g, "")}">${p.phonePersonal}</a></p>`
      : `<p><strong>Personal Phone:</strong> —</p>`;

    const workPhoneLine = p.phoneWork
      ? `<p><strong>Work Phone:</strong> <a class="parent-link" href="tel:${p.phoneWork.replace(/[^+\d]/g, "")}">${p.phoneWork}</a></p>`
      : `<p><strong>Work Phone:</strong> —</p>`;

    const workNameLine = `<p><strong>Work Name:</strong> ${p.workName || "—"}</p>`;

    const mapsUrl = buildGoogleMapsHref(p.workAddress);
    const workAddressHtml = p.workAddress
      ? `<div>
           <p><strong>Work Address:</strong> ${/^https?:\/\//i.test(p.workAddress.trim()) ? "Saved Location" : p.workAddress}</p>
           <a class="map-btn-link" href="${mapsUrl}" target="_blank" rel="noopener noreferrer">📍 Open in Google Maps</a>
         </div>`
      : `<p><strong>Work Address:</strong> —</p>`;

    return `
      <div class="card">
        <div class="kid-card-top">
          <div class="kid-identity">
            ${avatarHtml}
            <div>
              <h3>${p.name}</h3>
              ${p.workName ? `<div class="subtitle">${p.workName}</div>` : ""}
            </div>
          </div>
          ${actionsHtml}
        </div>
        <div class="parent-detail-list">
          ${personalLine}
          ${workPhoneLine}
          ${workNameLine}
          ${workAddressHtml}
        </div>
      </div>
    `;
  }).join("");

  grid.querySelectorAll("[data-edit-parent]").forEach(btn => {
    btn.addEventListener("click", () => {
      const parent = state.parents.find(item => item.id === btn.dataset.editParent);
      if (parent) openParentModal(parent);
    });
  });

  grid.querySelectorAll("[data-delete-parent]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (isReadOnlyMode()) return;
      state.parents = state.parents.filter(item => item.id !== btn.dataset.deleteParent);
      saveState();
      renderParents();
    });
  });
}

// --- Kid Profile Cards & Modal Form ---
function updateKidPhotoPreview(photoDataUrl) {
  const img = document.getElementById("kid-photo-preview");
  const placeholder = document.getElementById("kid-photo-placeholder");
  const removeBtn = document.getElementById("btn-remove-kid-photo");

  if (photoDataUrl) {
    img.src = photoDataUrl;
    img.classList.remove("hidden");
    placeholder.classList.add("hidden");
    removeBtn.classList.remove("hidden");
  } else {
    img.src = "";
    img.classList.add("hidden");
    placeholder.classList.remove("hidden");
    removeBtn.classList.add("hidden");
  }
}

function openKidModal(kidToEdit = null) {
  if (isReadOnlyMode()) return;
  editingKidId = kidToEdit ? kidToEdit.id : null;
  pendingKidPhoto = kidToEdit && kidToEdit.photo ? kidToEdit.photo : "";

  document.getElementById("kid-modal-title").textContent = kidToEdit ? "Edit Child Profile" : "Create Child Profile";
  document.getElementById("kid-photo-input").value = "";
  updateKidPhotoPreview(pendingKidPhoto);

  document.getElementById("kid-name").value = kidToEdit ? kidToEdit.name : "";
  document.getElementById("kid-birthday").value = kidToEdit ? (kidToEdit.birthday || "") : "";
  document.getElementById("kid-allergies").value = kidToEdit ? (kidToEdit.allergies || "") : "";
  document.getElementById("kid-favorites").value = kidToEdit ? (kidToEdit.favorites || "") : "";
  document.getElementById("kid-dislikes").value = kidToEdit ? (kidToEdit.dislikes || "") : "";
  document.getElementById("kid-clothing-size").value = kidToEdit ? (kidToEdit.clothingSize || "") : "";
  document.getElementById("kid-shoe-size").value = kidToEdit ? (kidToEdit.shoeSize || "") : "";

  document.getElementById("modal-kid").classList.remove("hidden");
}

function renderKids() {
  const grid = document.getElementById("kids-grid");
  if (state.kids.length === 0) {
    grid.innerHTML = `<p class="subtitle">No child profiles added yet. Click "+ Create Child Profile" to add one.</p>`;
    return;
  }

  const readOnly = isReadOnlyMode();
  grid.innerHTML = state.kids.map(k => {
    const avatarHtml = k.photo
      ? `<img src="${k.photo}" alt="${k.name}" class="kid-avatar" />`
      : `<div class="kid-avatar">🧸</div>`;

    const ageAndBday = formatBirthdayAndAge(k.birthday);
    const subLine = ageAndBday ? `<div class="subtitle">${ageAndBday}</div>` : "";

    const actionsHtml = readOnly
      ? ""
      : `<div style="display:flex; gap:0.35rem;">
           <button class="btn btn-outline btn-xs" data-edit-kid="${k.id}">Edit</button>
           <button class="btn btn-ghost btn-xs" data-delete-kid="${k.id}">Delete</button>
         </div>`;

    const clothingBadge = k.clothingSize ? `<span class="size-pill">👕 Clothing: ${k.clothingSize}</span>` : "";
    const shoeBadge = k.shoeSize ? `<span class="size-pill">👟 Shoes: ${k.shoeSize}</span>` : "";
    const legacySizes = !k.clothingSize && !k.shoeSize && k.sizes
      ? `<span class="size-pill">${k.sizes}</span>`
      : "";

    return `
      <div class="card">
        <div class="kid-card-top">
          <div class="kid-identity">
            ${avatarHtml}
            <div>
              <h3>${k.name}</h3>
              ${subLine}
            </div>
          </div>
          ${actionsHtml}
        </div>
        <div class="allergy-pill">⚠️ Allergies: ${k.allergies || "None listed"}</div>
        <p style="margin-top:0.5rem;"><strong>Favorite Meals:</strong> ${k.favorites || "—"}</p>
        <p style="margin-top:0.35rem;"><strong>Foods Disliked:</strong> ${k.dislikes || "—"}</p>
        <div class="kid-size-row">
          ${clothingBadge}
          ${shoeBadge}
          ${legacySizes}
        </div>
      </div>
    `;
  }).join("");

  grid.querySelectorAll("[data-edit-kid]").forEach(btn => {
    btn.addEventListener("click", () => {
      const kid = state.kids.find(item => item.id === btn.dataset.editKid);
      if (kid) openKidModal(kid);
    });
  });

  grid.querySelectorAll("[data-delete-kid]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (isReadOnlyMode()) return;
      state.kids = state.kids.filter(item => item.id !== btn.dataset.deleteKid);
      saveState();
      renderKids();
    });
  });
}

// --- Dependent Profile Cards & Modal Form ---
function updateDependentPhotoPreview(photoDataUrl) {
  const img = document.getElementById("dependent-photo-preview");
  const placeholder = document.getElementById("dependent-photo-placeholder");
  const removeBtn = document.getElementById("btn-remove-dependent-photo");

  if (photoDataUrl) {
    img.src = photoDataUrl;
    img.classList.remove("hidden");
    placeholder.classList.add("hidden");
    removeBtn.classList.remove("hidden");
  } else {
    img.src = "";
    img.classList.add("hidden");
    placeholder.textContent = getDependentIcon(document.getElementById("dependent-type").value);
    placeholder.classList.remove("hidden");
    removeBtn.classList.add("hidden");
  }
}

function openDependentModal(depToEdit = null) {
  if (isReadOnlyMode()) return;
  editingDependentId = depToEdit ? depToEdit.id : null;
  pendingDependentPhoto = depToEdit && depToEdit.photo ? depToEdit.photo : "";

  document.getElementById("dependent-modal-title").textContent = depToEdit ? "Edit Dependent Profile" : "Create Dependent Profile";
  document.getElementById("dependent-type").value = depToEdit ? (depToEdit.type || "Pet / Dog") : "Pet / Dog";
  document.getElementById("dependent-photo-input").value = "";
  updateDependentPhotoPreview(pendingDependentPhoto);

  document.getElementById("dependent-name").value = depToEdit ? depToEdit.name : "";
  document.getElementById("dependent-birthday").value = depToEdit ? (depToEdit.birthday || "") : "";
  document.getElementById("dependent-medical").value = depToEdit ? (depToEdit.medical || "") : "";
  document.getElementById("dependent-diet").value = depToEdit ? (depToEdit.diet || "") : "";
  document.getElementById("dependent-routine").value = depToEdit ? (depToEdit.routine || "") : "";
  document.getElementById("dependent-caregiver").value = depToEdit ? (depToEdit.caregiver || "") : "";

  document.getElementById("modal-dependent").classList.remove("hidden");
}

function renderDependents() {
  const grid = document.getElementById("dependents-grid");
  const list = state.dependents || [];

  if (list.length === 0) {
    grid.innerHTML = `<p class="subtitle">No dependents added yet. Click "+ Create Dependent Profile" to add a dog, elderly parent, sibling, or other dependent.</p>`;
    return;
  }

  const readOnly = isReadOnlyMode();
  grid.innerHTML = list.map(d => {
    const icon = getDependentIcon(d.type);
    const avatarHtml = d.photo
      ? `<img src="${d.photo}" alt="${d.name}" class="kid-avatar" />`
      : `<div class="kid-avatar">${icon}</div>`;

    const ageAndBday = formatBirthdayAndAge(d.birthday);
    const subLine = ageAndBday ? `<div class="subtitle">${ageAndBday}</div>` : "";

    const actionsHtml = readOnly
      ? ""
      : `<div style="display:flex; gap:0.35rem;">
           <button class="btn btn-outline btn-xs" data-edit-dependent="${d.id}">Edit</button>
           <button class="btn btn-ghost btn-xs" data-delete-dependent="${d.id}">Delete</button>
         </div>`;

    return `
      <div class="card">
        <div class="kid-card-top">
          <div class="kid-identity">
            ${avatarHtml}
            <div>
              <h3>${d.name}</h3>
              <span class="badge-dependent">${icon} ${d.type || "Dependent"}</span>
              ${subLine}
            </div>
          </div>
          ${actionsHtml}
        </div>
        <div class="allergy-pill">🩺 Medical / Meds: ${d.medical || "None listed"}</div>
        <p style="margin-top:0.5rem;"><strong>Meals &amp; Diet:</strong> ${d.diet || "—"}</p>
        <p style="margin-top:0.35rem;"><strong>Daily Care Routine:</strong> ${d.routine || "—"}</p>
        ${d.caregiver ? `<p class="subtitle" style="margin-top:0.5rem;"><strong>Vet / Doctor / Caregiver:</strong> ${d.caregiver}</p>` : ""}
      </div>
    `;
  }).join("");

  grid.querySelectorAll("[data-edit-dependent]").forEach(btn => {
    btn.addEventListener("click", () => {
      const dep = state.dependents.find(item => item.id === btn.dataset.editDependent);
      if (dep) openDependentModal(dep);
    });
  });

  grid.querySelectorAll("[data-delete-dependent]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (isReadOnlyMode()) return;
      state.dependents = state.dependents.filter(item => item.id !== btn.dataset.deleteDependent);
      saveState();
      renderDependents();
    });
  });
}

// --- Family & Emergency Contacts Cards & Modal Form ---
function openContactModal(contactToEdit = null) {
  if (isReadOnlyMode()) return;
  editingContactId = contactToEdit ? contactToEdit.id : null;

  document.getElementById("contact-modal-title").textContent = contactToEdit ? "Edit Contact" : "Add Contact";
  document.getElementById("contact-name").value = contactToEdit ? contactToEdit.name : "";
  document.getElementById("contact-category").value = contactToEdit ? (contactToEdit.category || "Family") : "Family";
  document.getElementById("contact-phone").value = contactToEdit ? (contactToEdit.phone || "") : "";
  document.getElementById("contact-address").value = contactToEdit ? (contactToEdit.address || "") : "";
  document.getElementById("contact-note").value = contactToEdit ? (contactToEdit.note || "") : "";

  document.getElementById("modal-contact").classList.remove("hidden");
}

function renderContacts() {
  const grid = document.getElementById("contacts-grid");
  const contactsList = state.contacts || [];

  if (contactsList.length === 0) {
    grid.innerHTML = `<p class="subtitle">No emergency or family contacts added yet. Click "+ Add Contact" to add one.</p>`;
    return;
  }

  const readOnly = isReadOnlyMode();
  grid.innerHTML = contactsList.map(c => {
    const actionsHtml = readOnly
      ? ""
      : `<div style="display:flex; gap:0.35rem;">
           <button class="btn btn-outline btn-xs" data-edit-contact="${c.id}">Edit</button>
           <button class="btn btn-ghost btn-xs" data-delete-contact="${c.id}">Delete</button>
         </div>`;

    const phoneHtml = c.phone
      ? `<p style="font-size:1.05rem; font-weight:700; margin:0.4rem 0;"><a class="parent-link" href="tel:${c.phone.replace(/[^+\d]/g, "")}">${c.phone}</a></p>`
      : "";

    const mapsUrl = buildGoogleMapsHref(c.address);
    const addressHtml = c.address
      ? `<div style="margin-top:0.35rem;">
           <p class="subtitle">${/^https?:\/\//i.test(c.address.trim()) ? "Saved Location" : c.address}</p>
           <a class="map-btn-link" href="${mapsUrl}" target="_blank" rel="noopener noreferrer">📍 Open in Google Maps</a>
         </div>`
      : "";

    return `
      <div class="card">
        <div class="kid-card-top">
          <span class="badge">${c.category}</span>
          ${actionsHtml}
        </div>
        <h3 style="margin-top:0.35rem;">${c.name}</h3>
        ${phoneHtml}
        ${c.note ? `<p class="subtitle">${formatLinkifiableText(c.note)}</p>` : ""}
        ${addressHtml}
      </div>
    `;
  }).join("");

  grid.querySelectorAll("[data-edit-contact]").forEach(btn => {
    btn.addEventListener("click", () => {
      const contact = state.contacts.find(item => item.id === btn.dataset.editContact);
      if (contact) openContactModal(contact);
    });
  });

  grid.querySelectorAll("[data-delete-contact]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (isReadOnlyMode()) return;
      state.contacts = state.contacts.filter(item => item.id !== btn.dataset.deleteContact);
      saveState();
      renderContacts();
    });
  });
}

function renderLinkedCircles() {
  const ul = document.getElementById("linked-circles-list");
  ul.innerHTML = state.linkedCircles.map(c => `<li>🔗 <strong>${c.name}</strong></li>`).join("");
}

// --- HTML5 Interactive Whiteboard ---
function initWhiteboard() {
  const canvas = document.getElementById("whiteboard-canvas");
  const ctx = canvas.getContext("2d");
  let drawing = false;
  let strokeColor = "#1e293b";

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: (clientX - rect.left) * (canvas.width / rect.width),
      y: (clientY - rect.top) * (canvas.height / rect.height)
    };
  }

  function startDraw(e) {
    if (isReadOnlyMode()) return;
    drawing = true;
    const pos = getPos(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  }

  function moveDraw(e) {
    if (!drawing) return;
    e.preventDefault();
    const pos = getPos(e);
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.strokeStyle = strokeColor;
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  }

  function endDraw() {
    drawing = false;
  }

  canvas.addEventListener("mousedown", startDraw);
  canvas.addEventListener("mousemove", moveDraw);
  window.addEventListener("mouseup", endDraw);
  canvas.addEventListener("touchstart", startDraw, { passive: false });
  canvas.addEventListener("touchmove", moveDraw, { passive: false });
  canvas.addEventListener("touchend", endDraw);

  document.querySelectorAll(".color-dot").forEach(dot => {
    dot.addEventListener("click", () => {
      document.querySelectorAll(".color-dot").forEach(d => d.classList.remove("active"));
      dot.classList.add("active");
      strokeColor = dot.dataset.color;
    });
  });

  document.getElementById("btn-clear-wb").addEventListener("click", () => {
    if (isReadOnlyMode()) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  });

  document.getElementById("btn-save-wb").addEventListener("click", () => {
    const exportCanvas = document.createElement("canvas");
    exportCanvas.width = canvas.width;
    exportCanvas.height = canvas.height;
    const exportCtx = exportCanvas.getContext("2d");

    exportCtx.fillStyle = "#ffffff";
    exportCtx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
    exportCtx.drawImage(canvas, 0, 0);

    const link = document.createElement("a");
    const timestamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-");
    link.download = `KinHearth-Whiteboard-${timestamp}.png`;
    link.href = exportCanvas.toDataURL("image/png");
    link.click();
  });
}

// --- UI & Navigation Bindings ---
function bindUIEvents() {
  const drawer = document.getElementById("nav-drawer");
  const backdrop = document.getElementById("drawer-backdrop");

  const toggleDrawer = (open) => {
    drawer.classList.toggle("open", open);
    backdrop.classList.toggle("hidden", !open);
  };

  document.getElementById("btn-menu").addEventListener("click", () => toggleDrawer(true));
  document.getElementById("btn-close-drawer").addEventListener("click", () => toggleDrawer(false));
  backdrop.addEventListener("click", () => toggleDrawer(false));

  document.querySelectorAll(".drawer-link").forEach(link => {
    link.addEventListener("click", () => {
      switchActiveView(link.dataset.view);
      toggleDrawer(false);
    });
  });

  const btnOpenAiFromSettings = document.getElementById("btn-open-ai-analyzer-from-settings");
  if (btnOpenAiFromSettings) {
    btnOpenAiFromSettings.addEventListener("click", () => switchActiveView("ai-analyzer"));
  }

  // AI Event Analyzer Bindings
  const aiImageInput = document.getElementById("ai-image-input");
  if (aiImageInput) {
    aiImageInput.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        pendingAiImageDataUrl = await resizeImageToDataURL(file, 1280, 0.85);
        pendingAiImageMime = "image/jpeg";
        const preview = document.getElementById("ai-image-preview");
        const wrap = document.getElementById("ai-image-preview-wrap");
        if (preview) preview.src = pendingAiImageDataUrl;
        if (wrap) wrap.classList.remove("hidden");
        setAiStatus("Image ready. Click <strong>✨ Analyze With AI</strong> to scan it.");
      } catch (_) {
        setAiStatus("Could not read that image file. Try a standard JPG or PNG.", true);
      }
    });
  }

  const btnAiClearImg = document.getElementById("btn-ai-clear-image");
  if (btnAiClearImg) {
    btnAiClearImg.addEventListener("click", () => {
      pendingAiImageDataUrl = "";
      document.getElementById("ai-image-input").value = "";
      document.getElementById("ai-image-preview-wrap").classList.add("hidden");
      document.getElementById("ai-image-preview").src = "";
    });
  }

  const btnRunAi = document.getElementById("btn-run-ai-analyzer");
  if (btnRunAi) btnRunAi.addEventListener("click", runAiEventAnalysis);

  const btnAiReset = document.getElementById("btn-ai-reset");
  if (btnAiReset) btnAiReset.addEventListener("click", resetAiAnalyzerForm);

  const btnAiDiscard = document.getElementById("btn-ai-discard");
  if (btnAiDiscard) {
    btnAiDiscard.addEventListener("click", () => {
      document.getElementById("ai-review-card").classList.add("hidden");
      setAiStatus("Draft discarded. Upload another flyer or add an event manually.");
    });
  }

  const btnAiManual = document.getElementById("btn-ai-manual-fallback");
  if (btnAiManual) {
    btnAiManual.addEventListener("click", () => openEventModal(null, toISODate(new Date())));
  }

  const btnAiApprove = document.getElementById("btn-ai-approve-event");
  if (btnAiApprove) {
    btnAiApprove.addEventListener("click", () => {
      if (isReadOnlyMode()) return;
      const title = document.getElementById("ai-ev-title").value.trim();
      if (!title) {
        setAiStatus("Please enter an Event Name before saving to the calendar.", true);
        return;
      }

      const [personLabel, category] = (document.getElementById("ai-ev-person").value || "Family|Family").split("|");
      const newEvent = {
        id: "ev_" + Date.now(),
        type: document.getElementById("ai-ev-type").value,
        title,
        date: document.getElementById("ai-ev-date").value || toISODate(new Date()),
        time: document.getElementById("ai-ev-time").value || "12:00",
        person: personLabel,
        category: category || "Family",
        locationName: document.getElementById("ai-ev-location-name").value.trim(),
        address: document.getElementById("ai-ev-address").value.trim(),
        link: document.getElementById("ai-ev-link").value.trim(),
        notes: document.getElementById("ai-ev-notes").value.trim(),
        shared: document.getElementById("ai-ev-shared").checked,
        registry: []
      };

      state.events.push(newEvent);
      saveState();
      resetAiAnalyzerForm();
      renderCalendar();
      switchActiveView("dashboard");
    });
  }

  document.getElementById("btn-fullscreen").addEventListener("click", () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  });

  document.getElementById("btn-reset-layout").addEventListener("click", () => {
    if (isReadOnlyMode()) return;
    state.widgetGrid = {};
    state.widgetOrder = [...DEFAULT_WIDGET_ORDER];
    saveState();
    applyWidgetGrid();
  });

  // Admin Auth Buttons
  const btnAdminSignIn = document.getElementById("btn-admin-signin");
  if (btnAdminSignIn) btnAdminSignIn.addEventListener("click", signInAdminWithGoogle);
  const btnAdminSignOut = document.getElementById("btn-admin-signout");
  if (btnAdminSignOut) btnAdminSignOut.addEventListener("click", signOutAdmin);

  // Cloud & Google Calendar Integration Buttons
  const btnForceSync = document.getElementById("btn-force-cloud-sync");
  if (btnForceSync) {
    btnForceSync.addEventListener("click", () => {
      if (initFirebaseSync(true)) {
        pushStateToFirebase();
      } else {
        alert("Add a valid Firebase Web Config JSON (including apiKey and databaseURL) in the Setup Wizard first.");
      }
    });
  }

  const btnConnectGcal = document.getElementById("btn-connect-gcal");
  if (btnConnectGcal) btnConnectGcal.addEventListener("click", () => connectGoogleCalendar("consent"));

  const btnSyncGcal = document.getElementById("btn-sync-gcal");
  if (btnSyncGcal) btnSyncGcal.addEventListener("click", () => fetchGoogleCalendarEvents({ silent: false, allowReconnect: true }));

  const btnCalSync = document.getElementById("btn-cal-sync");
  if (btnCalSync) btnCalSync.addEventListener("click", () => fetchGoogleCalendarEvents({ silent: false, allowReconnect: true }));

  const btnDisconnectGcal = document.getElementById("btn-disconnect-gcal");
  if (btnDisconnectGcal) btnDisconnectGcal.addEventListener("click", disconnectGoogleCalendar);

  // Photo Gallery & Idle Screensaver Controls
  document.getElementById("photo-upload-input").addEventListener("change", async (e) => {
    await handleBatchPhotoUpload(e.target.files);
    e.target.value = "";
  });

  document.getElementById("btn-gallery-prev").addEventListener("click", () => {
    showPhotoAtIndex(currentPhotoIndex - 1, true);
    restartGallerySlideshowTimer();
  });

  document.getElementById("btn-gallery-next").addEventListener("click", () => {
    showPhotoAtIndex(currentPhotoIndex + 1, true);
    restartGallerySlideshowTimer();
  });

  document.getElementById("btn-gallery-toggle").addEventListener("click", () => {
    galleryPaused = !galleryPaused;
    renderPhotoGallery();
  });

  document.getElementById("btn-manage-photos").addEventListener("click", () => {
    renderPhotoManagerModal();
    document.getElementById("modal-photos").classList.remove("hidden");
  });

  document.getElementById("btn-clear-all-photos").addEventListener("click", () => {
    if (isReadOnlyMode()) return;
    state.photos = [];
    saveState();
    renderPhotoGallery();
    renderPhotoManagerModal();
  });

  document.getElementById("btn-launch-screensaver").addEventListener("click", () => enterScreensaver(true));
  document.getElementById("btn-test-screensaver").addEventListener("click", () => enterScreensaver(true));

  document.getElementById("select-screensaver-timeout").addEventListener("change", (e) => {
    state.screensaverMinutes = Number(e.target.value);
    saveState();
    resetIdleTimer();
  });

  document.getElementById("select-slide-interval").addEventListener("change", (e) => {
    state.slideIntervalSeconds = Number(e.target.value);
    saveState();
    restartGallerySlideshowTimer();
  });

  // Quick Notepad Auto-Save & Clear
  document.getElementById("notepad-area").addEventListener("input", (e) => {
    if (isReadOnlyMode()) return;
    state.notepadText = e.target.value;
    saveState();
  });

  document.getElementById("btn-clear-notepad").addEventListener("click", () => {
    if (isReadOnlyMode()) return;
    state.notepadText = "";
    document.getElementById("notepad-area").value = "";
    saveState();
  });

  // Calendar Navigation & View Toggle
  document.getElementById("btn-cal-prev").addEventListener("click", () => {
    if (calViewMode === "month") {
      calCursorDate = new Date(calCursorDate.getFullYear(), calCursorDate.getMonth() - 1, 1);
    } else {
      calCursorDate = new Date(calCursorDate.getFullYear(), calCursorDate.getMonth(), calCursorDate.getDate() - 7);
    }
    renderCalendar();
  });

  document.getElementById("btn-cal-next").addEventListener("click", () => {
    if (calViewMode === "month") {
      calCursorDate = new Date(calCursorDate.getFullYear(), calCursorDate.getMonth() + 1, 1);
    } else {
      calCursorDate = new Date(calCursorDate.getFullYear(), calCursorDate.getMonth(), calCursorDate.getDate() + 7);
    }
    renderCalendar();
  });

  document.getElementById("btn-cal-today").addEventListener("click", () => {
    calCursorDate = new Date();
    renderCalendar();
  });

  document.getElementById("btn-view-month").addEventListener("click", () => {
    calViewMode = "month";
    renderCalendar();
  });

  document.getElementById("btn-view-week").addEventListener("click", () => {
    calViewMode = "week";
    renderCalendar();
  });

  // Exit Demo & Open Clean-Slate Wizard
  document.getElementById("btn-exit-demo").addEventListener("click", exitDemoAndLaunchWizard);
  document.getElementById("btn-open-wizard").addEventListener("click", () => {
    document.getElementById("wiz-household-name").value = state.householdName || "";
    const adminInput = document.getElementById("wiz-admin-emails");
    if (adminInput) adminInput.value = normalizeAdminEmails(state.adminEmails).join(", ");
    document.getElementById("wiz-guest-code").value = state.guestCode || "";
    document.getElementById("wiz-firebase-config").value = state.cloudDbConfig
      ? (typeof state.cloudDbConfig === "string" ? state.cloudDbConfig : JSON.stringify(state.cloudDbConfig, null, 2))
      : "";
    const gcalInput = document.getElementById("wiz-google-client-id");
    if (gcalInput) gcalInput.value = state.googleClientId || "";
    document.getElementById("wiz-gemini-key").value = state.aiApiKey || "";
    document.getElementById("modal-wizard").classList.remove("hidden");
  });

  document.getElementById("btn-save-wizard").addEventListener("click", () => {
    const name = document.getElementById("wiz-household-name").value.trim() || "My Household";
    const adminEmailsRaw = document.getElementById("wiz-admin-emails")?.value || "";
    const code = document.getElementById("wiz-guest-code").value.trim().toUpperCase() || "GUEST1234";
    const rawConfig = document.getElementById("wiz-firebase-config").value.trim();
    const gcalClientIdEl = document.getElementById("wiz-google-client-id");
    const aiKey = document.getElementById("wiz-gemini-key").value.trim();

    // True clean-slate reset of demo/old records
    state = structuredClone(BLANK_STATE);
    state.householdName = name;
    state.adminEmails = normalizeAdminEmails(adminEmailsRaw);
    state.guestCode = code;
    state.cloudDbConfig = rawConfig || null;
    state.googleClientId = gcalClientIdEl ? gcalClientIdEl.value.trim() : "";
    state.aiApiKey = aiKey;

    isDemoMode = false;
    isGuestView = false;
    activeCircle = "home";
    currentPhotoIndex = 0;
    clearGcalToken();
    gcalEvents = [];

    const canvas = document.getElementById("whiteboard-canvas");
    if (canvas) canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);

    document.getElementById("demo-banner").classList.add("hidden");
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));

    document.getElementById("modal-wizard").classList.add("hidden");
    if (initFirebaseSync(true)) {
      pushStateToFirebase();
    }
    renderAll();
  });

  // Calendar Switcher
  document.getElementById("calendar-switcher").addEventListener("change", (e) => {
    activeCircle = e.target.value;
    renderCalendar();
  });

  // Add / Edit Event
  document.getElementById("btn-add-event").addEventListener("click", () => {
    openEventModal(null, toISODate(new Date()));
  });

  document.getElementById("btn-day-add-event").addEventListener("click", () => {
    document.getElementById("modal-day-detail").classList.add("hidden");
    openEventModal(null, selectedDateISO || toISODate(new Date()));
  });

  document.getElementById("btn-save-event").addEventListener("click", () => {
    if (isReadOnlyMode()) return;
    const title = document.getElementById("ev-title").value.trim();
    if (!title) return;

    const regRaw = document.getElementById("ev-registry").value.trim();
    const existingEvent = editingEventId ? state.events.find(e => e.id === editingEventId) : null;
    const registry = regRaw
      ? regRaw.split(",").map(s => {
          const itemLabel = s.trim();
          const prevMatch = existingEvent && existingEvent.registry
            ? existingEvent.registry.find(r => r.item.toLowerCase() === itemLabel.toLowerCase())
            : null;
          return { item: itemLabel, claimedBy: prevMatch ? prevMatch.claimedBy : null };
        }).filter(r => r.item)
      : [];

    const [personLabel, category] = document.getElementById("ev-person").value.split("|");

    const eventData = {
      type: document.getElementById("ev-type").value,
      title,
      date: document.getElementById("ev-date").value || toISODate(new Date()),
      time: document.getElementById("ev-time").value || "12:00",
      person: personLabel,
      category: category || "Family",
      locationName: document.getElementById("ev-location-name").value.trim(),
      address: document.getElementById("ev-address").value.trim(),
      link: document.getElementById("ev-link").value.trim(),
      notes: document.getElementById("ev-notes").value.trim(),
      shared: document.getElementById("ev-shared").checked,
      registry
    };

    if (editingEventId) {
      const idx = state.events.findIndex(e => e.id === editingEventId);
      if (idx !== -1) state.events[idx] = { ...state.events[idx], ...eventData };
    } else {
      state.events.push({ id: "ev_" + Date.now(), ...eventData });
    }

    editingEventId = null;
    saveState();
    document.getElementById("modal-event").classList.add("hidden");
    renderCalendar();
  });

  // Chores & Groceries
  document.getElementById("btn-add-chore").addEventListener("click", () => {
    if (isReadOnlyMode()) return;
    const input = document.getElementById("input-chore");
    if (!input.value.trim()) return;
    state.chores.push({ id: "c_" + Date.now(), text: input.value.trim(), done: false });
    input.value = "";
    saveState();
    renderChores();
  });

  document.getElementById("btn-add-grocery").addEventListener("click", () => {
    if (isReadOnlyMode()) return;
    const input = document.getElementById("input-grocery");
    if (!input.value.trim()) return;
    state.groceries.push({ id: "g_" + Date.now(), text: input.value.trim(), done: false });
    input.value = "";
    saveState();
    renderGroceries();
  });

  document.getElementById("btn-clear-groceries").addEventListener("click", () => {
    if (isReadOnlyMode()) return;
    state.groceries = state.groceries.filter(g => !g.done);
    saveState();
    renderGroceries();
  });

  // Parent Profile Modal Handlers
  document.getElementById("btn-add-parent").addEventListener("click", () => openParentModal(null));

  document.getElementById("parent-photo-input").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    pendingParentPhoto = await resizeImageToDataURL(file, 240);
    updateParentPhotoPreview(pendingParentPhoto);
  });

  document.getElementById("btn-remove-parent-photo").addEventListener("click", () => {
    pendingParentPhoto = "";
    document.getElementById("parent-photo-input").value = "";
    updateParentPhotoPreview("");
  });

  document.getElementById("btn-save-parent").addEventListener("click", () => {
    if (isReadOnlyMode()) return;
    const name = document.getElementById("parent-name").value.trim();
    if (!name) return;

    if (!state.parents) state.parents = [];

    const profileData = {
      name,
      photo: pendingParentPhoto,
      phonePersonal: document.getElementById("parent-phone-personal").value.trim(),
      phoneWork: document.getElementById("parent-phone-work").value.trim(),
      workName: document.getElementById("parent-work-name").value.trim(),
      workAddress: document.getElementById("parent-work-address").value.trim()
    };

    if (editingParentId) {
      const idx = state.parents.findIndex(p => p.id === editingParentId);
      if (idx !== -1) state.parents[idx] = { ...state.parents[idx], ...profileData };
    } else {
      state.parents.push({ id: "p_" + Date.now(), ...profileData });
    }

    saveState();
    document.getElementById("modal-parent").classList.add("hidden");
    renderParents();
  });

  // Child Profile Modal Handlers
  document.getElementById("btn-add-kid").addEventListener("click", () => openKidModal(null));

  document.getElementById("kid-photo-input").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    pendingKidPhoto = await resizeImageToDataURL(file, 240);
    updateKidPhotoPreview(pendingKidPhoto);
  });

  document.getElementById("btn-remove-kid-photo").addEventListener("click", () => {
    pendingKidPhoto = "";
    document.getElementById("kid-photo-input").value = "";
    updateKidPhotoPreview("");
  });

  document.getElementById("btn-save-kid").addEventListener("click", () => {
    if (isReadOnlyMode()) return;
    const name = document.getElementById("kid-name").value.trim();
    if (!name) return;

    const profileData = {
      name,
      birthday: document.getElementById("kid-birthday").value,
      photo: pendingKidPhoto,
      allergies: document.getElementById("kid-allergies").value.trim(),
      favorites: document.getElementById("kid-favorites").value.trim(),
      dislikes: document.getElementById("kid-dislikes").value.trim(),
      clothingSize: document.getElementById("kid-clothing-size").value.trim(),
      shoeSize: document.getElementById("kid-shoe-size").value.trim()
    };

    if (editingKidId) {
      const idx = state.kids.findIndex(k => k.id === editingKidId);
      if (idx !== -1) state.kids[idx] = { ...state.kids[idx], ...profileData };
    } else {
      state.kids.push({ id: "k_" + Date.now(), ...profileData });
    }

    saveState();
    document.getElementById("modal-kid").classList.add("hidden");
    renderKids();
  });

  // Dependent Profile Modal Handlers
  document.getElementById("btn-add-dependent").addEventListener("click", () => openDependentModal(null));

  document.getElementById("dependent-type").addEventListener("change", () => {
    if (!pendingDependentPhoto) {
      updateDependentPhotoPreview("");
    }
  });

  document.getElementById("dependent-photo-input").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    pendingDependentPhoto = await resizeImageToDataURL(file, 240);
    updateDependentPhotoPreview(pendingDependentPhoto);
  });

  document.getElementById("btn-remove-dependent-photo").addEventListener("click", () => {
    pendingDependentPhoto = "";
    document.getElementById("dependent-photo-input").value = "";
    updateDependentPhotoPreview("");
  });

  document.getElementById("btn-save-dependent").addEventListener("click", () => {
    if (isReadOnlyMode()) return;
    const name = document.getElementById("dependent-name").value.trim();
    if (!name) return;

    if (!state.dependents) state.dependents = [];

    const depData = {
      type: document.getElementById("dependent-type").value,
      name,
      birthday: document.getElementById("dependent-birthday").value,
      photo: pendingDependentPhoto,
      medical: document.getElementById("dependent-medical").value.trim(),
      diet: document.getElementById("dependent-diet").value.trim(),
      routine: document.getElementById("dependent-routine").value.trim(),
      caregiver: document.getElementById("dependent-caregiver").value.trim()
    };

    if (editingDependentId) {
      const idx = state.dependents.findIndex(d => d.id === editingDependentId);
      if (idx !== -1) state.dependents[idx] = { ...state.dependents[idx], ...depData };
    } else {
      state.dependents.push({ id: "d_" + Date.now(), ...depData });
    }

    saveState();
    document.getElementById("modal-dependent").classList.add("hidden");
    renderDependents();
  });

  // Family & Emergency Contact Modal Handlers
  document.getElementById("btn-add-contact").addEventListener("click", () => openContactModal(null));

  document.getElementById("btn-save-contact").addEventListener("click", () => {
    if (isReadOnlyMode()) return;
    const name = document.getElementById("contact-name").value.trim();
    if (!name) return;

    if (!state.contacts) state.contacts = [];

    const contactData = {
      name,
      category: document.getElementById("contact-category").value,
      phone: document.getElementById("contact-phone").value.trim(),
      address: document.getElementById("contact-address").value.trim(),
      note: document.getElementById("contact-note").value.trim()
    };

    if (editingContactId) {
      const idx = state.contacts.findIndex(c => c.id === editingContactId);
      if (idx !== -1) state.contacts[idx] = { ...state.contacts[idx], ...contactData };
    } else {
      state.contacts.push({ id: "ct_" + Date.now(), ...contactData });
    }

    saveState();
    document.getElementById("modal-contact").classList.add("hidden");
    renderContacts();
  });

  // Shared Family Circles & Guest Preview
  document.getElementById("btn-copy-code").addEventListener("click", () => {
    navigator.clipboard.writeText(state.guestCode);
    alert(`Copied Guest Access Code: ${state.guestCode}`);
  });

  const btnCopyGuestLink = document.getElementById("btn-copy-guest-link");
  if (btnCopyGuestLink) {
    btnCopyGuestLink.addEventListener("click", () => {
      const url = buildGuestShareUrl();
      navigator.clipboard.writeText(url);
      alert(`Copied View-Only Guest Link:\n${url}`);
    });
  }

  document.getElementById("btn-update-guest-code").addEventListener("click", () => {
    if (isReadOnlyMode()) return;
    const val = document.getElementById("input-new-guest-code").value.trim().toUpperCase();
    if (!val) return;
    state.guestCode = val;
    saveState();
    renderAll();
  });

  document.getElementById("btn-link-circle").addEventListener("click", () => {
    if (isReadOnlyMode()) return;
    const name = document.getElementById("input-circle-name").value.trim();
    const code = document.getElementById("input-circle-code").value.trim();
    if (!name || !code) return;
    state.linkedCircles.push({ id: "circle_" + Date.now(), name, code, events: [] });
    saveState();
    renderAll();
  });

  document.getElementById("btn-guest-preview").addEventListener("click", () => {
    toggleDrawer(false);
    document.getElementById("modal-guest-login").classList.remove("hidden");
  });

  document.getElementById("btn-submit-guest-code").addEventListener("click", () => {
    const entered = document.getElementById("guest-login-input").value.trim().toUpperCase();
    if (entered === (state.guestCode || "").toUpperCase()) {
      isGuestView = true;
      document.getElementById("modal-guest-login").classList.add("hidden");
      renderAll();
    } else {
      alert("Invalid Guest Access Code.");
    }
  });

  document.getElementById("btn-restore-admin").addEventListener("click", () => {
    isGuestView = false;
    document.getElementById("modal-guest-login").classList.add("hidden");
    renderAll();
  });

  // Widget Picker
  document.getElementById("btn-widgets").addEventListener("click", () => {
    document.getElementById("modal-widgets").classList.remove("hidden");
  });

  document.querySelectorAll(".widget-toggle").forEach(cb => {
    cb.addEventListener("change", () => {
      const card = document.querySelector(`[data-widget="${cb.value}"]`);
      if (card) card.classList.toggle("hidden", !cb.checked);
    });
  });

  // Themes & Wallpaper
  document.querySelectorAll(".theme-card").forEach(btn => {
    btn.addEventListener("click", () => {
      document.documentElement.setAttribute("data-theme", btn.dataset.themeChoice);
    });
  });

  document.getElementById("input-accent-color").addEventListener("input", (e) => {
    document.documentElement.style.setProperty("--accent", e.target.value);
  });

  document.getElementById("input-wallpaper").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      document.body.style.backgroundImage = `url(${reader.result})`;
    };
    reader.readAsDataURL(file);
  });

  document.getElementById("btn-reset-appearance").addEventListener("click", () => {
    document.documentElement.setAttribute("data-theme", "light");
    document.documentElement.style.removeProperty("--accent");
    document.body.style.backgroundImage = "";
  });

  // Close Modals
  document.querySelectorAll(".close-modal").forEach(btn => {
    btn.addEventListener("click", () => {
      btn.closest(".modal").classList.add("hidden");
    });
  });
}

init();