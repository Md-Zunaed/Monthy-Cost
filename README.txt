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

UPDATE (v10): Collection e ★ Favorites - party card er star chaple oi party "Favorites" e jay; Favorites view e "Today's focus"
  (koyta collect holo), ar ja ekhono baki shegulo age. "Clear all stars" diye sob star mushe fela jay (Undo kora jay).

UPDATE (v12) - Settings (gear icon) controls everything below; each feature can be switched on/off:
  - Theme: Dark / Light / Auto, Text size: Normal / Large / Extra.
  - App lock (PIN 4 or 6 digits), auto-lock after leaving the app. PIN is stored on this device only (hashed).
  - Backup reminder (every 3/7/14/30 days) + 1-tap "Share backup" (WhatsApp / Drive).
  - Party note + "promised to pay on" date; Dashboard shows today's promises; today's collection card with pace to target.
  - Quick-collect buttons on party cards (Full / +500 / +1,000 / +2,000), Off / Favorites / All cards.
  - PDF: party statement (button inside the party window) and month report (Collection tab / Settings). Share on WhatsApp.
  - Import from Excel (.xlsx): your monthly collection sheets and the Monthly_Cost.xlsx sheets.
  - Monthly Cost: "My Amount after cost" strip (My Amount itself never changes), recurring costs, month-by-month comparison.
  - Rates (Products %, Gavicool %, price per box) editable per month or for all months. Gavicool boxes now belong to the pharmacy.
  - Sync: if two devices changed data you choose which one to keep; the other copy is saved in Change history.

OFFLINE STYLING (optional, once):
  Needs Node.js on a computer. Run build-css.sh (Linux/Mac) or build-css.bat (Windows) in this folder.
  It creates tailwind.css; keep it next to the HTML. Without it the app loads Tailwind from the internet (works, needs internet).
