# NeoGlot: language courses prototype

NeoGlot (from *neo*, new, and Greek *glōtta*, tongue or language, as in *polyglot*) is a static, no-build prototype of interactive language courses. Pick the course in the top bar:

- **English · B1**: a B1 English course aimed at Slavic-speaking newcomers in Poland. It mixes global topics with modern English and slang.
- **Medical English · A1, A2, B1, B2 and Professional**: five separate courses for healthcare students and staff, built around an illustrated A4 notebook. A first-time visitor starts at A1.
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

## Course 2: Medical English, five levels

Each level is a separate course with its own content, progress and reset button. They share the dashboard and practice pages with English · B1. The medical content and the drawings are simplified for language learning and are not clinical guidance.

| Level | Theme | Topics |
|---|---|---|
| A1 | First words | body, face, skin, blood and cells, operating room, organs |
| A2 | How the body works | skeleton, heart, skin layers, cell, surgical instruments, digestion |
| B1 | With the patient | muscles and joints, breathing, skin lesions, blood smear, wounds, kidneys |
| B2 | Working in a team | heart in cross-section, arteries, skin conditions, tissue types, closing a wound, brain |
| Professional | Clinical practice | nerve, biliary tree, skin tumours, pathology report, laparoscopy, spine |

In the addresses below, `<lv>` is `a1`, `a2`, `b1`, `b2` or `pro`.

| View | Hash | What it does |
|---|---|---|
| Dashboard | `#med-<lv>-home` | Level ladder, the six topics with their progress, session planner, exercises |
| Notebook | `#med-<lv>-notebook`, `#med-<lv>-unit-1` … `unit-6` | Five A4 pages per topic (below) |
| Practice | `#med-<lv>-practice`, `#med-<lv>-ex-1` … | Ten or eleven exercises |
| Picture dictionary | `#med-<lv>-words` | All 48 words with a picture, transcription and Cambridge Dictionary link. B1 and above add directions on the body and a table of everyday and medical words. |
| Wound lab | `#med-b1-wounds`, `#med-b2-wounds` | Wound types, classification tables, first-aid order, rule-of-nines calculator and wound-description builder (B1 and B2 only) |
| Did you know? | `#med-<lv>-facts` | One fact per topic with a TED-Ed video |

Links to the earlier single B1–B2 course (`#med-home`, `#med-anatomy` and so on) open the matching B1 page.

### The notebook

Every topic has the same five pages:

1. **Picture**: goals, a numbered drawing, its legend and "Did you know?" with a TED-Ed link.
2. **Words and pictures**: for each of the eight words a close-up, British transcription, a "say it" respelling, the Latin name with its transcription, a meaning, an example and a Cambridge Dictionary link.
3. **Reading and language**: a text, three questions and one grammar or communication point.
4. **Tasks**: Individual practice, Group activities and a Teacher-guided task, plus an answer key and space for notes.
5. **Label it and draw it**: label the picture, then "Draw it yourself!" on a drawing pad.

Colours show the subject: dermatology is beige, histology green, surgery red. Anatomy depends on the body system: for example heart and vessels are pink, the nervous system is violet and digestion is orange.

"Print this topic (A4)" prints one sheet per page, with writing lines instead of the form fields. Closed teacher's notes and answers aren't printed; tick "Show teacher's notes and answers" to include them. The paper stays light in dark mode.

### The exercises

Picture finder, Word match, Listening, Pronunciation, Dictation, Gap fill, Word order (A1–B1), Word parts (A2 and above), Fix the mistake, Fact or myth? and Conversations. Picture finder, Word match, Pronunciation and Dictation draw new words from the level each time.

### Medical course files

`js/med/a1.js` … `pro.js` each set `MED_LEVELS[<lv>]`: the level's texts, `units` (six topics) and `ex` (the exercise content). Optional flags: `lab` shows the Wound lab, `ref` shows the reference tables in the dictionary.

A topic has `s` (subject: `derm`, `hist`, `surg`, `anat`), `sys` and `c` (body system and its colour, anatomy only), `t` (title), `scene` (a drawing in `js/med/art/`), `can`, `terms`, `say`, `read`, `lang`, `ind` / `grp` / `tch` (tasks), `draw` and `fact` (text, TED-Ed address, title).

A term is `[picture part, English term, British IPA, say it, Latin name, meaning, example, Cambridge entry]`. Leave out the last item when the entry has the same name. Mark the stressed vowel of the Latin name with an acute (`cáput`): `course.js` builds the transcription from it, in the traditional school pronunciation used in Central and Eastern Europe.

The drawings are in `js/med/art/`, one file per level. A drawing has a size, a background and named `parts`: `[SVG, x, y, markerX, markerY]`. The first point is on the part, the second is where its number stands. Optional keys: `k` enlarges the numbers on a wide drawing, `swap` shows one part or two others in its place, and `zones` lists parts that appear only when a topic points at them.

`kit.js` holds what the drawings share: materials, shaded tubes (`pipe`), bones, skin blocks, cells. Make every gradient with `grad(id, stops)` and give it a unique id. The kit adds all gradients to the page once, because Chrome does not paint a gradient that sits inside a hidden picture. Do not use transparent gradients: some PDF viewers draw them black.

Text on a sheet has to fit one A4 page. After editing a topic, check the print preview: it should show five pages.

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
- `css/med.css`: the Medical English notebook, picture dictionary and A4 print layout
- `js/med/a1.js`, `a2.js`, `b1.js`, `b2.js`, `pro.js`: the content of the five medical levels
- `js/med/art/`: 29 detailed drawings (SVG) with named parts, and `kit.js` with the shapes and materials they share
- `js/med/course.js`: builds the notebook, the picture dictionary, the facts page and the exercises from the level files
- `js/med-data.js`, `js/med.js`: the Wound lab, directions on the body and the everyday-word table
- `js/polish-data.js`: Polish case content: 32 nouns with all 14 forms written out by hand, 25 adjectives, 39 sentence frames and 15 traps
- `js/polish.js`: Polish course logic. Adjective forms follow the rules; noun forms come from the data. The noun-endings table is defined in `ENDS`: each ending has a test, and the nouns whose real form passes it become its examples. An ending with no example in the data is shown as plain text.

Progress is saved in `localStorage`, so it stays in one browser. Use Export on the English and Medical English dashboards to keep a copy. The English and Polish keys still carry the project's earlier name, so progress saved before the rename keeps loading:

- `neoenglish.v1`: English progress
- `neoglot.med-a1.v1` … `neoglot.med-pro.v1`: progress, notes and drawings for each Medical English level
- `neoglot.med.v1`: progress of the earlier B1–B2 course. It is no longer read, but it is not deleted either.
- `neoenglish.pl.v1`: Polish progress
- `neoglot.ui.v1`: the last course and the last view in each course
