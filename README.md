# ICT Queen — HSC ICT সহজ পাঠ

Public website for NCTB Class XI–XII HSC ICT (target HSC 2028): all 6 chapters in book order,
easy Bangla + English lectures, multiple examples per topic, MCQ assessment
(chapter-wise / topic-wise / mixed, fresh questions every time, 1 minute per MCQ,
no negative marking) and CQ practice with model answers.

## Content status (Version 2 — HSC 2028 new book, every topic separate)

- 75 topics across 6 chapters (12+12+13+12+14+12), every book topic with its own Bangla + English lecture, 3 examples, key points. Chapter 5 is Python (HSC 2028 new book), Chapter 1 includes AI models/IoT/Big Data/SDLC/cybersecurity, Chapter 2 includes OSI model, Chapter 6 includes SQLite/ACID/NoSQL.
- Seed question bank: 10 MCQ + 5 CQ per topic (750 MCQ, 375 CQ), labelled
  “তৈরি প্রশ্ন (বোর্ড প্যাটার্ন)” — based on the pattern of the last 10 years of board
  questions. Board/year is only shown for verified board questions (none invented).
- Roadmap: expand to the full target of **50 MCQ + 5–10 CQ per topic**, chapter by chapter,
  adding verified board questions with board/year as sources are confirmed.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Publish free on GitHub Pages (username: ictqueen)

1. On GitHub, create a **public** repository named exactly **`ictqueen.github.io`**
   (this gives the free address **https://ictqueen.github.io**).
2. Upload all files in this folder to the repository root
   (`index.html`, `styles.css`, `app.js`, `data.js`, `data/`, `README.md`, `.nojekyll`).
3. In the repo: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   branch `main`, folder `/ (root)`. Save.
4. Wait a minute, then open https://ictqueen.github.io

Alternative: name the repo e.g. `ict-queen`; the address becomes
https://ictqueen.github.io/ict-queen/ — also free.

## Gmail login (optional, later)

GitHub Pages hosts static files only, but Gmail login still works with
**Firebase Authentication** (free Spark plan):

1. Create a project at https://console.firebase.google.com
2. Authentication → Sign-in method → enable **Google**.
3. Authentication → Settings → Authorized domains → add `ictqueen.github.io`.
4. Project settings → Your apps → Web app → copy the Firebase config.
5. Give the config to the developer to wire the “Gmail Login” button and
   sync progress to Firestore. Never share your Gmail password or GitHub token.

Until then the site works fully as guest; progress, seen-question history and the
wrong-question bank are saved in the student's own browser (localStorage).

## Editing content

Chapter content lives in `data/chapter1.json` … `data/chapter6.json`.
After editing, rebuild the bundled data file:

```bash
python3 build_data.py
```

This regenerates `data.js`, which `index.html` loads.

---

© 2026 ICT Queen. All rights reserved unless a license file in this repository states otherwise.
