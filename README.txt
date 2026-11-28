MONTHLY COST app (Md Zunaed)

FILES (shob ek folder e rakhte hobe):
  pharmasia_hisab_app.html, index.html, manifest.webmanifest, sw.js, icon-192.png, icon-512.png

PHONE E APP HISEBE USE KORTE (HTTPS hosting lage - file:// e install/offline kaj kore na):
  Option A - Netlify Drop: https://app.netlify.com/drop e ei folder ta drag-drop koro, link pabe.
  Option B - GitHub Pages: repo te file gulo upload kore Settings > Pages on koro.
  Tarpor phone Chrome e link khule: menu > Install app / Add to Home Screen.
  Prothom bar internet e khulte hobe (style/fonts cache hoye jay), tarpor offline o cholbe.

GOOGLE SYNC: app er Sync button e Firebase config paste koro (Firebase Console > Project settings > Web app).
  Authorized domains e tomar hosting domain add korte hobe. Firestore rules: shudhu nijer uid read/write:
    match /users/{uid}/{document=**} { allow read, write: if request.auth != null && request.auth.uid == uid; }

MONTHLY COST TAB (notun):
  Alada "Monthly Cost" tab: protita khoroch er date, category, amount ar note (kno ei cost holo).
  Category: Meal, Travel, Hand Cost, House+Wifi+Pharia, Other. Protita category r mashik limit box e edit kora jay.
  July ar August er data Monthly_Cost.xlsx theke import kora ache. CSV export ar backup/sync e cost o thake.

UPDATE (premium):
  - Notun icon (capsule + gold ring), header logo o capsule.
  - Monthly Cost tab premium design: hero total + progress ring, category split, daily spend graph, category budget cards, notes list.
  - "Download All" button (Monthly Cost tab ar Settings e): ek click e shob month er shob data ek Excel (.xlsx) file e,
    7 ta sheet: Summary, Parties, Daily Sales, Honorarium, Loss & Profit, Monthly Cost, Cost Budget.
  - Loss ar Profit row er naam ekhon edit kora jay.

UPDATE KORAR NIYOM: host kora jaygay (Netlify/GitHub) purano file gulo replace koro, tarpor phone e app ta bondho kore abar kholo.
  Na bodlale browser/app e purano version cache theke dekhabe.

UPDATE (v7):
  - Parties: largest due first (Sort: due / bill / collected / invoice no.) + "Date-wise 1-31" view (who paid on which day).
  - Sales: every day 1..31 listed in order; tap a day to add a sale; empty days show a dash.
  - Expense/Loss + Profit/Commission cards and Net Profit moved into the DCC tab (old "Honorarium & Gavicool" tab renamed).
  - Monthly Cost: category "Other" now has an editable name; rename it right from the Other card.

UPDATE (v8): app name = Monthly Cost, tabs renamed Collection / Sales / DCC / Monthly Cost, new gold dollar-coin icon.

UPDATE (v9):
  - Undo / Change history: delete korle "Undo" toast, header e Undo button, Settings > Change history / Undo (restore any recent change).
  - Collection sort: notun "Name (A-Z)" ar "Not collected for longest"; card e Total Bill ar Dues er jayga bodlano.
  - Back chaple "Exit app?" jiggesh kore (APK te o).
  - sw.js ager ekta update e khali hoye giyechilo - ekhon thik kora (offline cache kaj kore).
