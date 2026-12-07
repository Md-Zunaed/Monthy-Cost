MONTHLY COST app (Md Zunaed) — final package

══════════════════════════════════════
FILES (shob ek folder e rakhte hobe)
══════════════════════════════════════
  pharmasia_hisab_app.html   main app
  index.html                 redirect → main app
  manifest.webmanifest       PWA install
  sw.js                      offline service worker (v15)
  icon-192.png, icon-512.png, icon-180.png
  tailwind.css               optional offline styles (see below)
  package.json, tailwind.config.js, input.css, build-css.sh / .bat

══════════════════════════════════════
HOSTING (HTTPS lage – file:// e install/offline full kaj kore na)
══════════════════════════════════════
  Option A – Netlify Drop: https://app.netlify.com/drop e folder drag-drop
  Option B – GitHub Pages: repo te upload → Settings → Pages → main branch
  Phone Chrome: link khule → Install app / Add to Home Screen
  Prothom bar internet e khulte hobe (fonts/CDN cache), tarpor offline cholbe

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

══════════════════════════════════════
NOTUN FEATURES (ei package)
══════════════════════════════════════
  • JSON import persist fix (reload e data thake)
  • Month list: newest / current first, then previous
  • Delete month (trash next to +)
  • Archive month (amber box icon) – hides from list, data safe
  • Show archived months (Settings)
  • WhatsApp + SMS share of party due (card + party modal)
  • Compact mode (Settings → Appearance) – more cards on small screens
  • IndexedDB dual storage + localStorage
  • Download: all-months JSON, Share to Drive, Push Firebase backup
  • Undo (last 3), PIN lock, theme dark/light/auto, PDF reports, Excel export
  • Settings: Text size Small + Normal / Large / Extra
  • Settings → Top bar buttons (show/hide Undo, Sync, Month, + New, Archive, Delete, Download, Sync badge)
  • Settings → On-screen extras (FAB, PDF buttons, Today box, Promises, etc.)


══════════════════════════════════════

══════════════════════════════════════
LAYOUT BROKEN / HUGE UI?
══════════════════════════════════════
  Cause: empty tailwind.css stub was blocking the CDN.
  Fix in this package: stub removed; app auto-loads Tailwind CDN.
  Offline full CSS chaile: run build-css.sh / build-css.bat once, then keep
  the generated tailwind.css next to the HTML (real build is large, not a stub).

OFFLINE CSS (optional)
══════════════════════════════════════
  Computer e Node.js thakle:
    Linux/Mac:  ./build-css.sh
    Windows:    build-css.bat
  tailwind.css banbe – HTML er pashe rakhle CDN charao style ashbe.

══════════════════════════════════════
UPDATE DEPLOY
══════════════════════════════════════
  Host e purono file replace koro, phone e app bondho kore hard refresh / reopen.
  Cache thakle purono version dekhate pare – sw.js version v15, so update nibe.

Monthly Cost · Md Zunaed
