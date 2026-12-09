EDUSATHI V2 — Hindi Setup Guide
================================
यह Delhi Government School learners के लिए independent PRIVATE platform है।
यह Delhi Government की official website नहीं है।
इस version में payment, delivery, cart और book-order features नहीं हैं।

FILES
-----
index.html           Website (HTML/CSS/JavaScript)
schema.sql            Supabase tables, RLS security, PDF storage
manifest.webmanifest  PWA metadata
sw.js                 Basic offline cache
icon.svg              App icon

1) SUPABASE DATABASE
--------------------
- https://supabase.com पर account बनाकर New Project बनाएं।
- SQL Editor > New query खोलें।
- schema.sql का पूरा content paste करके Run करें।
- Project Settings > API में Project URL और anon/public key लें।
- Service role key को कभी website में न डालें।

2) CONNECT WEBSITE
------------------
index.html में ये lines खोजें:
const SUPABASE_URL="YOUR_SUPABASE_URL";
const SUPABASE_ANON_KEY="YOUR_SUPABASE_ANON_KEY";
इनमें अपने Project URL और anon/public key भरें। Quotes न हटाएँ।

3) CREATE YOUR ADMIN
--------------------
- Website पर अपना account signup करें; confirmation email आए तो confirm करें।
- Supabase SQL Editor में नीचे की query अपना exact email डालकर चलाएँ:
  update public.profiles set role='admin'
  where id=(select id from auth.users where email='YOUR_EMAIL');
- Website refresh/login करें। Admin Panel दिखाई देगा।
- किसी दूसरे user को Admin role न दें।

4) GITHUB PAGES HOSTING (PHONE)
-------------------------------
- github.com पर नया repository बनाएं: edusathi
- सभी पाँच files upload करें: index.html, schema.sql, manifest.webmanifest, sw.js, icon.svg
- Commit changes करें।
- Repository Settings > Pages > Deploy from a branch चुनें।
- Branch main और folder /(root) चुनकर Save करें।
- प्रकाशित URL खुलने पर Supabase login और PDF upload जाँचें।
- PWA install के लिए site HTTPS पर खुले; browser menu में Add to Home screen विकल्प देखें।

5) TEST
-------
- Student account बनाकर login test करें।
- Admin account से Admin Panel खोलें।
- एक test note बिना PDF के publish करें।
- एक छोटी PDF upload करें और public page पर खोलें।
- एक सरकारी स्कूल entry डालें; verified checkbox तभी चुनें जब official source से पुष्टि हो।
- Student account से published note और verified school देखें।

IMPORTANT
---------
- Website में Supabase anon/public key ही रखें। Service role key कभी expose न करें।
- Admin role केवल SQL से manually assign करें; signup role को student ही बनाया जाता है।
- School directory में केवल सत्यापित सरकारी स्कूल डालें। यह खुद-ब-खुद पूरी दिल्ली की सूची नहीं भरती।
- Copyright वाली पूरी textbook/PDF बिना अनुमति upload न करें। Original notes या legally shareable official links इस्तेमाल करें।
- बच्चों की personal information न्यूनतम रखें; privacy policy और parent/school consent व्यवस्था बनाएं।
- यह MVP starter source है, production security audit या सरकारी endorsement नहीं।
- Book sales, payments, delivery intentionally excluded.
