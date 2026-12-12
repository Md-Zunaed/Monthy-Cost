MONTHLY COST app (Md Zunaed) — package v66

══════════════════════════════════════
FILES (shob ek folder e rakhte hobe)
══════════════════════════════════════
  pharmasia_hisab_app.html   main app
  index.html                 redirect → main app
  manifest.webmanifest       PWA install
  sw.js                      offline service worker (v63)
  icon-192.png, icon-512.png, icon-180.png
  tailwind.css               local styles (FAB + utilities)
  package.json, tailwind.config.js, input.css, build-css.sh / .bat

══════════════════════════════════════
DEPLOY CHECKLIST (GitHub Pages / Netlify)
══════════════════════════════════════
  1) Upload / replace EVERY file in the same folder (root of Pages site)
  2) HTTPS required — file:// e install/offline full kaj kore na
  3) First open ONLINE (fonts/CDN/Firebase if used)
  4) Phone: Chrome → Install app / Add to Home Screen
  5) Old cache: close app → reopen, or uninstall PWA once
  6) sw.js CACHE = pharmasia-v63 — version bump forces new shell

  Option A – Netlify Drop: https://app.netlify.com/drop
  Option B – GitHub Pages: Settings → Pages → main branch /docs or root

══════════════════════════════════════
GOOGLE SYNC (PC ↔ Phone)
══════════════════════════════════════
  1) Firebase Console → Authentication → Google on
  2) Firestore create
  3) Project settings → Web app config copy
  4) App e Sync button → config paste → Google sign-in
  5) Authorized domains e hosting domain add koro
  6) Firestore rules (nijer data only):

    rules_version = '2';
    service cloud.firestore {
      match /databases/{database}/documents {
        match /users/{uid}/{document=**} {
          allow read, write: if request.auth != null && request.auth.uid == uid;
        }
      }
    }

  PC o Phone e SAME Google account use koro.

  Conflict (dui device e change):
    • Keep this device
    • Use cloud
    • Merge unique months (cloud-only months add; same-name months = this device)
    • Save both backups first
    • Decide later (sync paused)
  Konota option remove kora hoy nai — shudhu Merge add kora hoyeche.

══════════════════════════════════════
v63 WHAT’S NEW (additive only — no feature removed)
══════════════════════════════════════
  • Service worker caches HTML + CSS + icons + manifest (better offline)
  • Cache name pharmasia-v63
  • Quick Entry mobile: keyboard-safe sheet (options no longer hide under keyboard)
  • App version 1.6.13
  • Quick Entry FAB utilities in local tailwind.css (size/position/gradient)
  • Reset to original / blank → automatic JSON safety backup download first
  • Sync conflict: clearer copy + Merge unique months button
  • Dashboard: empty-month CTA (New Party / Quick Entry)
  • Dashboard: vs previous month snapshot (Sales / Collected / Dues / Cost)
  • Collection empty filter: stronger Quick Entry CTAs
  • All previous features kept: undo, PIN, themes, compact, PDF, Excel,
    WhatsApp/SMS due, archive months, top-bar toggles, on-screen extras, etc.

══════════════════════════════════════
OFFLINE CSS (optional full Tailwind rebuild)
══════════════════════════════════════
  Computer e Node.js thakle:
    Linux/Mac:  ./build-css.sh
    Windows:    build-css.bat
  Full build large CSS banabe — HTML pashe rakhle CDN lagbe na.

══════════════════════════════════════
LAYOUT / QUICK (+) MISSING?
══════════════════════════════════════
  Hard refresh or reinstall PWA. Confirm Settings → On-screen extras →
  Quick Entry floating button is ON. Keep tailwind.css next to the HTML.

══════════════════════════════════════
CODE STRUCTURE NOTE
══════════════════════════════════════
  Single HTML keeps offline/PWA simple (one file shell). Future split into
  js/storage.js + js/sync.js is optional; current app does not require it.
  Settings / tabs / buttons are not removed in this package.

Monthly Cost · Md Zunaed · v63
