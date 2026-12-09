MONTHLY COST · Md Zunaed
Version 1.6.3  ·  Cache pharmasia-v28
════════════════════════════════════════════════════════════

এই ফোল্ডারের সব ফাইল একসাথে host করতে হবে (আলাদা আলাদা না)।


১) ফাইল লিস্ট (সব লাগবে)
────────────────────────────────────────────────────────────
  প্রয়োজনীয় (app চালাতে):
    pharmasia_hisab_app.html     ← মূল অ্যাপ
    index.html                   ← রিডাইরেক্ট → মূল অ্যাপ
    manifest.webmanifest         ← PWA Install
    sw.js                        ← offline + auto-update (v28)
    icon-192.png                 ← অ্যাপ আইকন (লাগবে)
    icon-512.png                 ← অ্যাপ আইকন (লাগবে)
    icon-180.png                 ← iPhone আইকন (লাগবে)

  অপশনাল (স্টাইল / বিল্ড):
    tailwind.css                 ← offline স্টাইল (থাকলে CDN লাগে না)
    package.json
    tailwind.config.js
    input.css
    build-css.sh / build-css.bat ← offline CSS বানাতে

  নোট / গাইড:
    README.txt                   ← এই ফাইল


২) হোস্টিং (HTTPS লাগবে — file:// এ install/offline পুরো কাজ করে না)
────────────────────────────────────────────────────────────
  A) Netlify Drop
     https://app.netlify.com/drop → পুরো ফোল্ডার drag-drop

  B) GitHub Pages
     repo-তে সব ফাইল upload → Settings → Pages → main branch

  Phone Chrome / Edge:
     লিংক খুলে → Install app / Add to Home Screen

  প্রথমবার ইন্টারনেট লাগবে (fonts / CDN cache)। তারপর offline চলবে।


৩) আপডেট কীভাবে নেবে
────────────────────────────────────────────────────────────
  • Host-এ পুরনো ফাইলগুলো REPLACE করুন (বিশেষ করে
    pharmasia_hisab_app.html + sw.js একসাথে)।
  • Settings → About এ দেখাবে:
        Monthly Cost · v1.6.3
        Cache: pharmasia-v28
  • নতুন sw.js পাওয়া গেলে অ্যাপ নিজেই update apply করে reload করে।
  • যদি পুরনো version দেখায়: অ্যাপ বন্ধ করে আবার খুলুন,
    অথবা browser cache clear / hard refresh করুন।


৪) Dashboard · ★ Favorite Parties (নতুন)
────────────────────────────────────────────────────────────
  • Collection ট্যাবে party কার্ডে ★ চাপলে সেটা Favorite হয়।
  • Dashboard-এর “★ Favorite Parties” সেকশনে সব favorite দেখায়
    (কোনো limit নেই)।
  • সেই party থেকে collection নিলে ★ অটো রিমুভ হয় —
    আর Dashboard / Favorites লিস্টে থাকে না।
  • Party modal, Quick Collection, Full / +500 বাটন — সব জায়গায় কাজ করে।


৫) Google Sync (PC ↔ Phone)
────────────────────────────────────────────────────────────
  1. Firebase Console → Authentication → Google চালু
  2. Firestore তৈরি করুন
  3. Project settings → Web app config কপি
  4. অ্যাপে Sync বাটন → config paste → Google sign-in
  5. Authorized domains-এ আপনার hosting domain যোগ করুন
  6. Firestore rules (নিজের data only):

     rules_version = '2';
     service cloud.firestore {
       match /databases/{database}/documents {
         match /users/{uid}/{document=**} {
           allow read, write: if request.auth != null
                              && request.auth.uid == uid;
         }
       }
     }

  PC ও Phone-এ একই Google account ব্যবহার করুন।


৬) অন্যান্য ফিচার
────────────────────────────────────────────────────────────
  • JSON import persist (reload-এ data থাকে)
  • Month list: newest / current আগে
  • Delete month · Archive month · Show archived (Settings)
  • WhatsApp + SMS share (party due)
  • Compact mode · Text size · Theme dark/light/auto
  • IndexedDB + localStorage dual storage
  • Download: all-months JSON, Share, Firebase backup
  • Undo (last 3) · PIN lock · Biometric (যদি ডিভাইসে থাকে)
  • PDF reports · Excel export
  • Settings → Top bar buttons / On-screen extras show-hide


৭) Layout ভাঙা / UI বড় দেখালে
────────────────────────────────────────────────────────────
  কারণ: খালি/stub tailwind.css CDN আটকে দিতে পারে।
  এই প্যাকেজে app নিজে CDN load করে যদি local CSS ছোট/stub হয়।

  পুরো offline CSS চাইলে (Node.js লাগবে):
    Linux/Mac :  ./build-css.sh
    Windows   :  build-css.bat
  তারপর generated tailwind.css HTML-এর পাশে রাখুন।


৮) আইকন মিসিং?
────────────────────────────────────────────────────────────
  Upload list-এ icon-192.png / icon-512.png / icon-180.png
  না থাকলে PWA install আইকন ঠিকমতো দেখাবে না।
  zip থেকে এই তিনটিও আনজিপ করে একই ফোল্ডারে রাখুন।


Monthly Cost · Md Zunaed
Email: md.zunaed88@gmail.com
Phone: 01855576254
