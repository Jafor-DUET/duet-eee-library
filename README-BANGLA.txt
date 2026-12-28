DUET EEE STUDY LIBRARY — PROFESSIONAL FREE STARTER

এই Website-এর সব ফাইল:
- index.html: মূল Website
- style.css: Professional responsive design
- materials.js: Course এবং PDF link-এর তথ্য
- script.js: Search ও semester filter

১) MATERIAL যোগ করা
materials.js খুলে নির্দিষ্ট course-এর materials: []-এর মধ্যে এভাবে যোগ করো:

materials: [
  { title: "Lecture Notes (PDF)", url: "PASTE_PUBLIC_ONEDRIVE_LINK_HERE", type: "PDF" },
  { title: "Previous Questions", url: "PASTE_PUBLIC_ONEDRIVE_LINK_HERE", type: "PDF" }
]

OneDrive-এ Share > Anyone with the link > Can view নির্বাচন করে share link কপি করবে।
শুধু প্রকাশ করার অনুমতি আছে এমন ফাইলই Public করবে।

২) EEE 1.2 যোগ করা
materials.js-এ "ADD COURSE CODE" এবং "Add your EEE 1.2 subject name" বদলে তোমার সঠিক course code ও নাম লিখবে।

৩) GitHub Pages-এ বিনামূল্যে Publish
- github.com-এ sign in করো।
- New repository তৈরি করো: duet-eee-library
- Repository Public রাখো।
- এই ZIP-এর চারটি website file repository-এর root-এ upload করো।
- Settings > Pages খোলো।
- Build and deployment > Deploy from a branch নির্বাচন করো।
- Branch: main, folder: /(root), Save।
- Publish হলে address হবে:
  https://YOUR-GITHUB-USERNAME.github.io/duet-eee-library/

৪) Contact button
index.html-এ ADD_CONTACT_EMAIL_HERE জায়গায় library admin-এর public contact email বসাও, অথবা email contact না চাইলে ওই link বদলে দাও।

৫) Google Search
Publish করার পর Google Search Console-এ website property যোগ করে indexing request করা যায়। Google-এ আসতে সময় লাগতে পারে; তাৎক্ষণিক ranking নিশ্চিত নয়।

খরচ:
GitHub Pages-এর free plan-এ public repository দিয়ে এই static website host করা যায়। github.io subdomain বিনামূল্যে। OneDrive Free plan-এর storage সীমা আলাদা এবং share-link policy Microsoft-এর নিয়ন্ত্রণে।
