"use strict";
/* ICT Queen Gmail login via Firebase Authentication + Firestore progress sync.
   Works on GitHub Pages (static hosting). Active only when firebase-config.js
   contains a real config; otherwise the site runs in guest mode. */
(function () {
  const btn = document.getElementById("login-btn");
  const config = window.ICT_FIREBASE_CONFIG;
  let auth = null, db = null, user = null, saveTimer = null;

  const local = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const progressKeys = ["iq_done", "iq_wrong", "iq_seen", "iq_results", "iq_last"];

  function setBtn() {
    if (!btn) return;
    btn.textContent = user ? (user.displayName || user.email || "Logout") : "Gmail Login";
    btn.title = user ? "Logout" : "Login with Gmail";
  }

  async function init() {
    if (!config) { setBtn(); return; }
    const [{ initializeApp }, authMod, fsMod] = await Promise.all([
      import("https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js"),
      import("https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js"),
      import("https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js")
    ]);
    const app = initializeApp(config);
    auth = authMod.getAuth(app);
    db = fsMod.getFirestore(app);
    window.__ictFs = fsMod;
    authMod.onAuthStateChanged(auth, async (u) => {
      user = u; setBtn();
      if (u) await pullProgress(u.uid);
    });
    window.__ictAuthMod = authMod;
  }

  async function pullProgress(uid) {
    try {
      const fs = window.__ictFs;
      const snap = await fs.getDoc(fs.doc(db, "users", uid));
      if (!snap.exists()) { await pushProgress(); return; }
      const remote = snap.data();
      const resetAt = local.get("iq_reset", 0);
      if (resetAt) {
        // User reset progress: remote copy must be cleared, not union-merged back.
        // Only honour a reset newer than the last remote write we know of; the
        // flag is cleared once the cleared state is pushed.
        for (const k of progressKeys) local.set(k, k === "iq_last" ? null : []);
        await pushProgress(); // pushProgress clears iq_reset after a successful write
        if (!local.get("iq_reset", 0) && !sessionStorage.getItem("iq_reset_reload")) {
          sessionStorage.setItem("iq_reset_reload", "1"); location.reload();
        }
        return;
      }
      let changed = false;
      for (const k of progressKeys) {
        if (k === "iq_last") {
          const mine = local.get(k, null), theirs = remote[k] || null;
          const merged = (!mine || (theirs && (theirs.at||0) > (mine.at||0))) ? theirs : mine;
          if (merged && JSON.stringify(merged) !== JSON.stringify(mine)) { changed = true; local.set(k, merged); }
          continue;
        }
        const mine = local.get(k, []);
        const theirs = Array.isArray(remote[k]) ? remote[k] : [];
        let merged;
        if (k === "iq_results") {
          const seenDates = new Set(mine.map(r => r.date));
          merged = mine.concat(theirs.filter(r => !seenDates.has(r.date)));
        } else {
          merged = [...new Set([...mine, ...theirs])];
        }
        if (merged.length !== mine.length) changed = true;
        local.set(k, merged);
      }
      await pushProgress();
      if (changed && !sessionStorage.getItem("iq_synced_reload")) {
        sessionStorage.setItem("iq_synced_reload", "1");
        location.reload();
      }
    } catch (e) { console.warn("Progress sync failed", e); }
  }

  async function pushProgress() {
    if (!user || !db) return;
    try {
      const fs = window.__ictFs;
      const resetting = !!local.get("iq_reset", 0);
      const data = { updatedAt: new Date().toISOString() };
      for (const k of progressKeys) data[k] = resetting ? (k === "iq_last" ? null : []) : local.get(k, k === "iq_last" ? null : []);
      await fs.setDoc(fs.doc(db, "users", user.uid), data, { merge: true });
      if (resetting) { try { localStorage.removeItem("iq_reset"); } catch (e) {} }
    } catch (e) { console.warn("Progress save failed", e); }
  }
  window.ictSyncProgress = function () {
    if (!user) return;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(pushProgress, 1500);
  };

  window.ictAuthToggle = async function () {
    if (!config) return false; // app.js shows the setup explanation modal
    if (!auth) await init();
    const authMod = window.__ictAuthMod;
    if (user) { await authMod.signOut(auth); user = null; setBtn(); return true; }
    try {
      await authMod.signInWithPopup(auth, new authMod.GoogleAuthProvider());
    } catch (e) {
      if (e && e.code === "auth/popup-blocked") {
        await authMod.signInWithRedirect(auth, new authMod.GoogleAuthProvider());
      } else { console.warn("Login failed", e); alert("Login failed: " + (e && e.message || e)); }
    }
    return true;
  };

  window.ictGetVotes = async function (topicId) {
    if (!config) return { like: 0, dislike: 0 };
    if (!db) await init();
    const fs = window.__ictFs;
    const snap = await fs.getDoc(fs.doc(db, "votes", topicId));
    const d = snap.exists() ? snap.data() : {};
    return { like: d.like || 0, dislike: d.dislike || 0 };
  };
  window.ictCastVote = async function (topicId, kind, prev) {
    if (!config) throw new Error("no-config");
    if (!db) await init();
    const fs = window.__ictFs;
    const ref = fs.doc(db, "votes", topicId);
    const snap = await fs.getDoc(ref);
    const d = snap.exists() ? snap.data() : { like: 0, dislike: 0 };
    const next = { like: d.like || 0, dislike: d.dislike || 0 };
    if (prev && next[prev] > 0) next[prev]--;
    next[kind]++;
    await fs.setDoc(ref, next);
    return next;
  };
  window.ictSendFeedback = async function (name, message) {
    if (!config) throw new Error("no-config");
    if (!db) await init();
    const fs = window.__ictFs;
    await fs.addDoc(fs.collection(db, "feedback"), {
      name: name || "", message: String(message).slice(0, 4000),
      page: location.hash || "", at: new Date().toISOString(),
      uid: user ? user.uid : null
    });
  };

  init().catch(e => console.warn("Firebase init failed", e));
  setBtn();
})();
