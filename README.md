# NeoGlot: language courses prototype

NeoGlot (from *neo*, new, and Greek *glōtta*, tongue or language, as in *polyglot*) is a static, no-build prototype of interactive language courses. Pick the course in the top bar:

- **English · B1**: a B1 English course aimed at Slavic-speaking newcomers in Poland. It mixes global topics with modern English and slang.
- **Medical English · B1–B2**: English for healthcare work, focused on anatomy and on classifying and handling wounds. This is the course a first-time visitor sees.
- **Polski · przypadki**: a Polish grammar-case trainer for Belarusian speakers, with adjectives and nouns in all seven cases.

Each course has its own tabs, progress and reset button. After the first visit, NeoGlot opens the course you used last.

## Run it

Open `index.html` in Chrome or Edge. Voice input needs one of these browsers, and the browser asks for microphone access the first time.

For voice input, it's best to run the small built-in server. It needs Node.js but no packages:

```
npm start            # same as: npm run start-local
```

Then open http://localhost:3000. Browsers treat localhost as secure, so the microphone works there. To use another port: `$env:PORT=8080; npm start` (PowerShell).

## Deploy

The live site is https://polyglot.neogeneric.com. It runs on Cloudflare Workers as a static site with no server code, set up in `wrangler.jsonc`.

```
npm run deploy       # runs: npx wrangler deploy
```

The first deploy asks you to sign in to the Cloudflare account that owns neogeneric.com (`npx wrangler login`). Wrangler creates the `polyglot` DNS record and its certificate. `.assetsignore` keeps everything except `index.html`, `css/` and `js/` off the site.

## Course 1: English · B1

| View | Hash | What it does |
|---|---|---|
| Dashboard | `#home` | Plans a session (focus and minutes), shows progress, lists all exercises, imports and exports progress |
| Practice | `#practice`, `#ex-1` … `#ex-10` | Ten exercises (below) |
| Why English | `#why-english` | "Your why" builder, time-to-B2 calculator, can-do checklist, myths, streak calendar, milestones |
| How to learn | `#how-to-learn` | Forgetting-curve explorer, principles, spaced-repetition flashcards, routine builder, self-diagnosis, traps for Slavic speakers |

### The ten exercises

1. **Shadowing**: listen, then record yourself. Speech recognition marks each word green or red.
2. **Sound pairs**: minimal pairs that are hard for Slavic speakers (th/s, w/v, short/long vowels), then say the word yourself.
3. **Dictation**: listen and type. Checking is strict, so articles and endings count.
4. **Reading**: a blog post about a first winter in Gdańsk, with a glossary and comprehension questions.
5. **Gap fill**: grammar and collocations in a text about procrastination.
6. **Word order**: tap words to build questions, indirect questions and negatives. Some items include an extra distractor word.
7. **Slang match**: modern words such as ghosting, side hustle, lowkey, FOMO and no cap.
8. **False friends**: Slavic traps such as magazine/shop, data/date, actual/current and recipe/prescription.
9. **Spot the error**: classic mistakes such as *I am agree*, *I have 28 years* and *depends of*.
10. **Role-play**: real situations (immigration office, landlord, job interview, small talk). You speak or type an answer and get a checklist of key phrases. The published version can also give corrections from Claude.

## Course 2: Medical English · B1–B2

This course uses the same dashboard and practice pages as English · B1, with its own content and progress, and adds three reference pages. Its medical content is simplified for language learning and is not clinical guidance.

| View | Hash | What it does |
|---|---|---|
| Dashboard | `#med-home` | Same as the English dashboard, plus a "Did you know?" fact that changes every day |
| Practice | `#med-practice`, `#med-ex-1` … `#med-ex-12` | Twelve exercises (below) |
| Anatomy atlas | `#med-anatomy` | Clickable body figure with two layers (bones and regions: 18 points; organs: 11 points). Each point shows the medical term, the everyday word, the adjective, the pronunciation and an example. Also: directions on the body (anterior, distal and so on) with a quiz, and a medical-word to everyday-word table. |
| Wound care | `#med-wounds` | 8 wound types, classification tables (burn depth, contamination, healing intention, pressure ulcers), a first-aid ordering task, a rule-of-nines burn calculator on a clickable figure, and a wound-description builder that writes a clinical note and a plain-English version for the patient |
| Did you know? | `#med-facts` | 25 short facts about anatomy, wounds, the history of medicine and medical words, with a topic filter and "Surprise me" |

### The twelve exercises

1. **Listening**: a nurse hands over a patient with a forearm cut to a doctor. Audio only; the transcript opens after you check your answers.
2. **Dictation**: six clinical sentences. British and American spellings are both accepted.
3. **Pronunciation**: shadowing hard words such as haemorrhage, oedema and anaesthetic.
4. **Anatomy finder**: click the named body part on the figure. A second try scores half a point.
5. **Reading**: a patient leaflet about how a wound heals.
6. **Wound classifier**: sort ten short cases into abrasion, laceration, incision, puncture, avulsion, contusion or burn.
7. **Gap fill**: cleaning and closing a cut.
8. **Slang match**: ward slang and the everyday words patients use.
9. **Word parts**: build medical words from Greek and Latin parts (-itis, -ectomy and so on).
10. **Fix the mistake**: errors that Slavic speakers often make at work, such as *bleeding very strong* and *make an injection*.
11. **Fact or myth?**: ten statements about the body and first aid.
12. **Real-life conversations**: a cut hand, wound care at discharge, an SBAR phone call to a doctor, and explaining stitches before a procedure.

## Course 3: Polski · przypadki

| View | Hash | What it does |
|---|---|---|
| Zasady | `#pl-zasady` | Rules: how an ending is chosen, the 5 genders, and the 7 cases with questions, uses and examples compared with Belarusian. Each case has a "Ćwicz" button that drills only that case. |
| Końcówki | `#pl-koncowki` | Full declension of any adjective + noun pair, with a hide-the-endings self-test, plus full-width tables of adjective and noun endings. Every ending in the noun table is a link: it picks a noun with that ending and marks the matching forms in both tables above. Clicking it again, or "Następny przykład", moves to the next noun. A panel offers a hide-and-check quiz for that form and a training round for that ending only. |
| Trening | `#pl-trening` | Adaptive drill: type or choose the form, with Polish speech input. Weak cases come up more often and wrong sentences return after three questions. |
| Pułapki | `#pl-pulapki` | 15 Belarusian→Polish case and preposition traps |

The old `#polski` link still opens Zasady.

## Files

- `index.html`: page shell, the course switcher and the fixed text of every view
- `css/app.css`: styles, in the same visual language as the Neogeneric Time Tracker
- `js/data.js`: English course content. Edit this file to add items or units.
- `js/speech.js`: voice layer. Locally it uses the Web Speech API. Inside a Claude artifact it uses the platform's dictation, voice (TTS) and Claude capabilities.
- `js/app.js`: course switcher, router, the exercise engines that English and Medical English share, and the English interactive pages
- `js/med-data.js`: Medical English content: the twelve exercises, the body points of the atlas, the wound types and tables, and the facts
- `js/med.js`: the body figure (SVG) and the Anatomy atlas, Wound care and Did you know? pages
- `js/polish-data.js`: Polish case content: 32 nouns with all 14 forms written out by hand, 25 adjectives, 39 sentence frames and 15 traps
- `js/polish.js`: Polish course logic. Adjective forms follow the rules; noun forms come from the data. The noun-endings table is defined in `ENDS`: each ending has a test, and the nouns whose real form passes it become its examples. An ending with no example in the data is shown as plain text.

Progress is saved in `localStorage`, so it stays in one browser. Use Export on the English or Medical English dashboard to keep a copy. The English and Polish keys still carry the project's earlier name, so progress saved before the rename keeps loading:

- `neoenglish.v1`: English progress
- `neoglot.med.v1`: Medical English progress
- `neoenglish.pl.v1`: Polish progress
- `neoglot.ui.v1`: the last course and the last view in each course
