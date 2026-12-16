/* NeoGlot · English B1 — course content. Sample texts written for practice. */
window.COURSE = {
  level: 'B1',
  dash: { sub: 'Unit 4 · New city, new life — ten exercises for level B1', note: 'e.g. call my landlord without stress' },
  ai: { teacher: 'a friendly English teacher', learner: 'at level B1; their first language is Ukrainian, Russian, Belarusian or Polish' },
  exercises: [
    {
      id: 1, kind: 'shadow', skill: 'Speaking · pronunciation', name: 'Shadowing',
      title: 'Listen, then say it the same way',
      task: 'Play the sentence, then press Record and repeat it with the same rhythm and melody. Green words were recognised; red ones need another try.',
      why: 'Shadowing trains your mouth and ear together. Copying rhythm and stress makes you easier to understand faster than perfecting single sounds.',
      mins: 5,
      items: [
        { text: "I've been living in Warsaw for two years, and I still love the city.", tip: 'Stress: LIV-ing, WAR-saw, STILL, LOVE. Link "and I" → "an-dai".' },
        { text: 'Could you tell me where I can get my residence card?', tip: 'Polite questions go down at the end. "Could you" sounds like "cud-ju".' },
        { text: 'To be honest, the interview was easier than I expected.', tip: 'The h in "honest" is silent. "Than" is weak: /ðən/.' },
        { text: "We're thinking of renting a flat closer to the centre.", tip: '"Th" in "thinking": tongue between the teeth, not s or f.' },
        { text: 'Honestly, this new cafe is the best place to work remotely.', tip: 'Stress: HON-est-ly, re-MOTE-ly. Keep "best place" smooth.' }
      ]
    },
    {
      id: 2, kind: 'pairs', skill: 'Listening · sounds', name: 'Sound pairs',
      title: 'Hear the difference',
      task: 'Press Play and choose the word you hear. Then say it yourself.',
      why: 'Slavic languages have no "th", no w/v contrast and no long/short vowel pairs. If you can’t hear a difference, you can’t make it — so ear training comes first.',
      mins: 4,
      items: [
        { pair: ['think', 'sink'], ipa: ['/θɪŋk/', '/sɪŋk/'], tip: 'th /θ/: put the tip of your tongue lightly between your teeth and blow.' },
        { pair: ['three', 'tree'], ipa: ['/θriː/', '/triː/'], tip: 'For "three" the air flows out over the tongue; "tree" is a short stop.' },
        { pair: ['ship', 'sheep'], ipa: ['/ʃɪp/', '/ʃiːp/'], tip: 'Short /ɪ/ is relaxed; long /iː/ is a smile, held longer.' },
        { pair: ['live', 'leave'], ipa: ['/lɪv/', '/liːv/'], tip: 'Same as ship/sheep: short and relaxed vs long and tense.' },
        { pair: ['west', 'vest'], ipa: ['/west/', '/vest/'], tip: '/w/: round your lips like "oo" — teeth don’t touch. /v/: top teeth on the bottom lip.' },
        { pair: ['wine', 'vine'], ipa: ['/waɪn/', '/vaɪn/'], tip: 'Start "wine" from a small "oo". Never use your teeth for w.' },
        { pair: ['bed', 'bad'], ipa: ['/bed/', '/bæd/'], tip: '/æ/ in "bad" is wide: drop your jaw more than for e.' },
        { pair: ['work', 'walk'], ipa: ['/wɜːk/', '/wɔːk/'], tip: '"Work" has a neutral /ɜː/ sound; "walk" has round lips and no l.' }
      ]
    },
    {
      id: 3, kind: 'dictate', skill: 'Listening · spelling', name: 'Dictation',
      title: 'Write what you hear',
      task: 'Listen as many times as you need, then type the sentence. Small words like a, the, have count too.',
      why: 'Dictation makes you notice the small words that your brain skips when you listen for meaning — articles, endings, auxiliaries.',
      mins: 5,
      items: [
        { text: 'My appointment at the office is on Tuesday morning.' },
        { text: 'The tram was late again, so I took a scooter.' },
        { text: 'She sent me a voice message instead of calling.' },
        { text: 'We split the bill and everyone paid by phone.' },
        { text: "I've already applied for three jobs this week." }
      ]
    },
    {
      id: 4, kind: 'read', skill: 'Reading · comprehension', name: 'Reading',
      title: 'My first winter in Gdańsk',
      task: 'Read the blog post (or listen to it), then answer the questions. Click a highlighted phrase to see its meaning.',
      why: 'Reading slightly above your level with a clear purpose is how vocabulary grows. Questions force you to process meaning, not just decode words.',
      mins: 6,
      byline: 'A blog post by Iryna, 29, a software tester who moved from Lviv',
      text: [
        'When I moved from Lviv to Gdańsk two years ago, I thought the language would be the easy part. Polish and Ukrainian are close, so I understood signs and menus from day one. What I didn’t expect was how much English I would need.',
        'At my new job in a logistics company, the team chat is in English because my colleagues come from India, Spain, Georgia and Poland. In my first week, my manager wrote, “Let’s {touch base} on Friday,” and I spent ten minutes trying to translate it.',
        'Outside work, things were easier than I feared. My {landlord} answered every message within an hour, and the neighbours always said “dzień dobry” in the lift. The hardest thing was the weather: the wind from the sea in January is {no joke}.',
        'What helped me most? Three small habits. First, I changed my phone’s language to English. Second, I listened to a podcast on the tram every morning instead of {doomscrolling}. Third, I joined a Thursday {language exchange} in a café near the old town, where I practised English and helped others with Ukrainian.',
        'Two years later, I still make mistakes with articles, and I still sometimes say “I am agree”. But last month I led a meeting in English for the first time, and nobody noticed how nervous I was. My advice: don’t wait until your English is perfect. Use it now, badly if necessary — it gets better faster that way.'
      ],
      gloss: {
        'touch base': 'to talk briefly to check how things are going (business English)',
        'landlord': 'the person who owns the flat you rent',
        'no joke': 'serious, difficult, not easy at all',
        'doomscrolling': 'reading bad news on your phone for too long',
        'language exchange': 'a meeting where people teach each other their languages'
      },
      questions: [
        { q: 'Why does Iryna need English at work?', opts: ['Her manager is British', 'Her team is international', 'Her company is in the UK'], a: 1 },
        { q: 'What does “touch base” mean in the text?', opts: ['To meet at the office', 'To talk briefly', 'To finish a project'], a: 1 },
        { q: 'What was the hardest thing about her first winter?', opts: ['Her landlord', 'Polish signs and menus', 'The weather'], a: 2 },
        { q: 'Which habit does she NOT mention?', opts: ['Changing her phone’s language', 'Watching series with subtitles', 'Going to a language exchange'], a: 1 },
        { q: '“The wind from the sea is no joke” means the wind is…', opts: ['funny', 'strong and unpleasant', 'rare'], a: 1 },
        { q: 'What is her main advice?', opts: ['Learn grammar before you speak', 'Use English now, even with mistakes', 'Move to an English-speaking country'], a: 1 }
      ]
    },
    {
      id: 5, kind: 'gap', skill: 'Grammar · words in context', name: 'Gap fill',
      title: 'Why we put things off',
      task: 'Choose the right word for each gap, then press Check.',
      why: 'Grammar sticks when you choose it inside a real text, not in isolated sentences. You learn form and meaning at the same time.',
      mins: 5,
      text: 'Almost everyone [0] sometimes. You plan to start an important task, but [1] working, you check your phone, clean the kitchen or watch “just one more” video. Psychologists say that procrastination is not really about being lazy. It is about feelings: we [2] tasks that make us feel bored, anxious or unsure. [3] we know the task is important, our brain prefers something that feels good right now.\n\nThe good news is that there are simple tricks. One is the two-minute rule: if something takes less than two minutes, do it immediately. Another is to break a big task [4] small steps, so the first step feels easy. Many people also [5] a timer for 25 minutes and work without notifications. In the past, I [6] wait for motivation before starting. Now I do the opposite: I start first, and motivation usually [7] later.',
      gaps: [
        { opts: ['procrastinates', 'procrastinate', 'procrastinating'], a: 0, why: '“Everyone” is singular: everyone procrastinates.' },
        { opts: ['instead of', 'instead', 'despite'], a: 0, why: '“Instead of” + -ing: instead of working.' },
        { opts: ['put off', 'put on', 'put up'], a: 0, why: '“Put off” = delay. Put on = clothes; put up with = tolerate.' },
        { opts: ['Although', 'Because', 'Despite'], a: 0, why: '“Although” + a full clause. “Despite” needs a noun: despite the fact that…' },
        { opts: ['into', 'onto', 'in'], a: 0, why: 'Break something into parts.' },
        { opts: ['set', 'make', 'do'], a: 0, why: 'Collocation: set a timer, set an alarm, set a goal.' },
        { opts: ['used to', 'use to', 'am used to'], a: 0, why: '“Used to” + verb = a past habit. “Am used to + -ing” = am accustomed to.' },
        { opts: ['comes', 'come', 'is coming'], a: 0, why: 'A general truth → present simple, and “motivation” is singular: comes.' }
      ]
    },
    {
      id: 6, kind: 'order', skill: 'Grammar · word order', name: 'Word order',
      title: 'Build the sentence',
      task: 'Tap the words in the right order. Watch out — some items have one extra word you don’t need.',
      why: 'English word order is strict where Slavic languages are flexible. Building sentences by hand trains the pattern until it feels automatic.',
      mins: 4,
      items: [
        { ctx: 'Ask a new colleague about shopping.', answer: ['Where', 'do', 'you', 'usually', 'buy', 'groceries?'], extra: ['are'], why: 'Present simple question: question word + do + subject + verb. Frequency words (usually) go before the main verb.' },
        { ctx: 'Ask someone how long they have lived here.', answer: ['How', 'long', 'have', 'you', 'been', 'living', 'in', 'Poland?'], extra: [], why: 'Present perfect continuous for something that started in the past and continues now.' },
        { ctx: 'Ask politely at the reception.', answer: ['Could', 'you', 'tell', 'me', 'what', 'time', 'the', 'office', 'opens?'], extra: ['does'], why: 'Indirect question: after “Could you tell me…” use normal order — no do/does.' },
        { ctx: 'Talk about an experience you haven’t had.', answer: ['I', 'have', 'never', 'been', 'to', 'the', 'seaside', 'in', 'winter.'], extra: [], why: '“Never” goes between have and the past participle.' },
        { ctx: 'Ask a stranger for directions.', answer: ['Do', 'you', 'know', 'where', 'the', 'nearest', 'pharmacy', 'is?'], extra: ['does'], why: 'Indirect question again: “where the pharmacy is”, not “where is the pharmacy”.' },
        { ctx: 'Describe a colleague’s habit.', answer: ['She', "doesn't", 'usually', 'work', 'on', 'Saturdays.'], extra: ['works'], why: 'After does/doesn’t, the verb has no -s: doesn’t work.' }
      ]
    },
    {
      id: 7, kind: 'match', skill: 'Vocabulary · modern English', name: 'Slang match',
      title: 'Match modern words and slang',
      task: 'Click a word, then click its meaning. Mistakes lower your score a little.',
      why: 'Textbooks lag behind real life. These words appear every day in team chats, social media and series — understanding them makes you feel part of the conversation.',
      mins: 4,
      pairs: [
        { w: 'to ghost someone', d: 'to suddenly stop replying without any explanation', ex: 'We went on two dates and then he ghosted me.' },
        { w: 'side hustle', d: 'extra work you do for money besides your main job', ex: 'Her cake business started as a side hustle.' },
        { w: 'lowkey', d: 'a little, quietly, without making it obvious', ex: 'I’m lowkey excited about the trip.' },
        { w: 'doomscrolling', d: 'reading bad news online for much too long', ex: 'Stop doomscrolling and go to sleep!' },
        { w: 'burnout', d: 'total tiredness from too much work or stress', ex: 'After two years without holidays, he had burnout.' },
        { w: 'FOMO', d: 'the fear that others are having fun without you', ex: 'I went to the party because of FOMO, not because I wanted to.' },
        { w: 'to be on the same page', d: 'to understand or agree on something in the same way', ex: 'Let’s have a quick call to make sure we’re on the same page.' },
        { w: 'no cap', d: 'honestly, I’m not lying', ex: 'That was the best pierogi I’ve ever had, no cap.' }
      ]
    },
    {
      id: 8, kind: 'choice', skill: 'Vocabulary · false friends', name: 'False friends',
      title: 'Slavic traps',
      task: 'Choose the word that fits. The wrong options look familiar — that is the trap.',
      why: 'False friends feel correct because they look like words you already know. Seeing the trap once, with the reason, is usually enough to fix it.',
      mins: 4,
      items: [
        { s: 'I usually buy bread at the small ___ next to my building.', opts: ['magazine', 'shop', 'warehouse'], a: 1, note: 'магазин (UA/RU) = shop. In English, a magazine is something you read, and a warehouse is a big building for storing goods.' },
        { s: 'What’s the ___ today? — It’s the 12th.', opts: ['data', 'date', 'day'], a: 1, note: 'Polish data and дата (UA/RU) = date. In English, data means facts and numbers.' },
        { s: 'Our new neighbour is really ___ — he always smiles and helps with our bags.', opts: ['sympathetic', 'nice', 'pathetic'], a: 1, note: 'sympatyczny / симпатичний = nice, likeable. English sympathetic = showing that you understand someone’s problems.' },
        { s: 'Is this information still ___, or is it from last year?', opts: ['actual', 'current', 'eventual'], a: 1, note: 'aktualny / актуальний = current, up to date. English actual = real: “the actual price was higher”.' },
        { s: 'My brother works at a car ___ near Katowice.', opts: ['fabric', 'factory', 'fabrication'], a: 1, note: 'fabryka / фабрика = factory. English fabric = material for clothes.' },
        { s: 'The doctor gave me a ___ for antibiotics.', opts: ['recipe', 'prescription', 'receipt'], a: 1, note: 'recepta / рецепт: a doctor writes a prescription. A recipe is for cooking; a receipt is the paper you get after paying.' },
        { s: 'We can meet on Monday or, ___, on Tuesday.', opts: ['eventually', 'alternatively', 'finally'], a: 1, note: 'Polish ewentualnie = alternatively, possibly. English eventually = in the end, after a long time.' },
        { s: 'She’s very ___ — her desk is always perfectly tidy.', opts: ['accurate', 'neat', 'actual'], a: 1, note: 'акуратний / аккуратный = neat, tidy. English accurate = correct, exact: “an accurate translation”.' }
      ]
    },
    {
      id: 9, kind: 'spot', skill: 'Accuracy · typical mistakes', name: 'Fix the mistake',
      title: 'Spot the error',
      task: 'Each sentence has one mistake that Slavic speakers often make. Click the wrong word.',
      why: 'These errors come from translating word by word. Noticing them in other people’s sentences is the fastest way to stop making them yourself.',
      mins: 4,
      items: [
        { s: 'I am agree with you.', bad: [1], fix: 'I agree with you.', why: '“Agree” is already a verb: I agree, she agrees. No “am”.' },
        { s: 'I have 28 years.', bad: [1], fix: 'I am 28 (years old).', why: 'Age uses “be” in English. Polish “mam 28 lat” pulls you to “have”.' },
        { s: 'It depends of the weather.', bad: [2], fix: 'It depends on the weather.', why: 'Depend on — always “on”.' },
        { s: 'Yesterday I have seen a great film.', bad: [2, 3], fix: 'Yesterday I saw a great film.', why: 'A finished time (yesterday, last week, in 2023) needs past simple, not present perfect.' },
        { s: 'Can you make a photo of us?', bad: [2], fix: 'Can you take a photo of us?', why: 'Take a photo, take a picture. “Make” is a translation of zrobić / зробити.' },
        { s: 'I live in Poland since 2023.', bad: [1], fix: 'I have lived (I have been living) in Poland since 2023.', why: 'With “since” and “for”, use present perfect for something that is still true.' },
        { s: 'She works as programmer in a bank.', bad: [2, 3], fix: 'She works as a programmer in a bank.', why: 'Jobs need an article: as a programmer, I’m a teacher. Slavic languages have no articles, so this one needs attention.' },
        { s: 'I was so boring at the meeting that I almost fell asleep.', bad: [3], fix: 'I was so bored at the meeting…', why: '-ed = how you feel (bored). -ing = what causes it (the meeting was boring).' }
      ]
    },
    {
      id: 10, kind: 'role', skill: 'Speaking · fluency', name: 'Role-play',
      title: 'Real-life conversations',
      task: 'Listen to the other person, then answer out loud (or type). Try to use the phrases in the checklist.',
      why: 'Speaking is a skill you only build by speaking. Real situations with a clear task prepare you for the moments that matter.',
      mins: 6,
      items: [
        {
          place: 'At the immigration office', who: 'Officer', ini: 'OF',
          line: 'Good morning. How can I help you today?',
          task: 'Say you would like to apply for a temporary residence permit. Ask which documents you need and how long it usually takes.',
          targets: [
            { label: 'polite request (I’d like / could)', re: "i'd like|i would like|could|can i|may i" },
            { label: 'residence permit', re: 'residen|permit|card' },
            { label: 'ask about documents', re: 'document|papers|paperwork|need to bring' },
            { label: 'ask how long', re: 'how long|how much time|when will|take' }
          ],
          model: 'Good morning. I’d like to apply for a temporary residence permit. Could you tell me which documents I need? And how long does it usually take?'
        },
        {
          place: 'Calling your landlord', who: 'Marek, landlord', ini: 'MK',
          line: 'Hi, it’s Marek. You sent me a message — what’s the problem?',
          task: 'Explain that the heating hasn’t worked since Sunday and the flat is cold. Ask when someone can come and fix it.',
          targets: [
            { label: 'the heating', re: 'heating|radiator|heater' },
            { label: "present perfect (hasn't worked)", re: "hasn't|has not|haven't|have not|has been|hasn't been|has stopped" },
            { label: 'since / for', re: 'since|for \\w+ days|for two|for three' },
            { label: 'ask when', re: 'when|what time|could someone|can someone|is it possible' }
          ],
          model: 'Hi Marek, thanks for calling back. The heating hasn’t worked since Sunday, and the flat is really cold now. Could someone come and fix it? When would be possible?'
        },
        {
          place: 'Job interview', who: 'Interviewer', ini: 'HR',
          line: 'So, tell me a little bit about yourself.',
          task: 'Say who you are, what experience you have, and why you are interested in this job. Aim for 30–60 seconds.',
          targets: [
            { label: 'experience', re: "experience|i've been|i have been|i worked|i've worked" },
            { label: 'how long (years / since)', re: 'years|since|months' },
            { label: 'why this job', re: "interested|because|i'd like|i would like|i want|excited" },
            { label: 'linking words', re: 'also|then|in addition|besides|that\'s why|so |however|now ' }
          ],
          model: 'Sure. I’m a QA engineer, and I’ve been working in software testing for six years, first in Minsk and now in Warsaw. I’m interested in this job because your products are used all over the world, and I’d like to use my English every day.'
        },
        {
          place: 'Small talk at work', who: 'Ola, colleague', ini: 'OL',
          line: 'Hey! Any plans for the weekend?',
          task: 'Answer naturally, say what you are going to do, and ask a question back.',
          targets: [
            { label: 'future (going to / might)', re: "going to|gonna|planning|i'll|i will|might|maybe" },
            { label: 'a detail (with, where)', re: 'with |at the|to the|in the' },
            { label: 'ask back', re: 'what about you|how about you|and you|are you|do you|have you|anything' }
          ],
          model: 'Not much, to be honest. I’m going to sleep in on Saturday, and on Sunday I might go to the seaside with friends if the weather’s nice. What about you? Anything fun planned?'
        }
      ]
    }
  ],

  whyPicks: [
    { id: 'job', t: 'a better job in Poland', s: 'get a better job here in Poland' },
    { id: 'remote', t: 'remote work', s: 'work remotely for international companies' },
    { id: 'travel', t: 'travel without stress', s: 'travel anywhere without stress' },
    { id: 'kids', t: 'help my kids', s: 'help my children with school' },
    { id: 'friends', t: 'friends worldwide', s: 'make friends from all over the world' },
    { id: 'series', t: 'series without subtitles', s: 'watch films and series without subtitles' },
    { id: 'exam', t: 'an exam (IELTS, FCE)', s: 'pass an international exam' },
    { id: 'meet', t: 'confidence in meetings', s: 'speak up confidently in meetings' }
  ],

  boosts: [
    { id: 'pod', t: 'Podcast on the commute (+15 min/day)', min: 15 },
    { id: 'ex', t: 'Language exchange once a week (+90 min)', week: 90 },
    { id: 'tv', t: 'One episode in English a week (+45 min)', week: 45 }
  ],

  can: [
    { lv: 'B1', t: 'Deal with most situations while travelling or at an office' },
    { lv: 'B1', t: 'Describe experiences, plans and dreams, and give short reasons' },
    { lv: 'B1', t: 'Write a simple email or message about everyday topics' },
    { lv: 'B1', t: 'Understand the main points of clear speech about work and free time' },
    { lv: 'B2', t: 'Follow a meeting or a TV discussion on a familiar topic' },
    { lv: 'B2', t: 'Talk with native speakers without much effort on either side' },
    { lv: 'B2', t: 'Write a clear email that explains your point of view' },
    { lv: 'B2', t: 'Take part in a job interview in English' }
  ],

  myths: [
    { m: 'I’m too old to learn a language.', f: 'Adults often progress faster than children at the start, because they can use explanations and strategies. Children mainly have the advantage in accent — and an accent is fine as long as you are clear.' },
    { m: 'I need perfect grammar before I start speaking.', f: 'You learn to speak by speaking. Mistakes are information about what to practise next, not proof that you can’t.' },
    { m: 'My Slavic language makes English harder.', f: 'It gives you a head start: thousands of shared words (project, internet, problem, organise) and experience with complex grammar. You only need to watch for false friends, articles and a few sounds.' },
    { m: 'I don’t have time.', f: 'Ten focused minutes a day add up to about 60 hours a year. Short daily practice beats one long weekly session.' },
    { m: 'Watching series is enough.', f: 'Listening is essential, but words become yours when you also recall them and use them in speaking and writing.' }
  ],

  principles: [
    { t: 'Active recall', d: 'Pulling a word out of memory strengthens it far more than re-reading it. Test yourself before you look.', ex: 9, l: 'Try: Spot the error' },
    { t: 'Spaced repetition', d: 'Review just before you forget: after 1 day, 3 days, a week, a month. Same effort, much longer memory.', ex: 'fc', l: 'Try: flashcards below' },
    { t: 'Comprehensible input', d: 'Read and listen to things you understand about 80–90% of. Too easy teaches nothing; too hard just tires you.', ex: 4, l: 'Try: Reading' },
    { t: 'Shadowing', d: 'Repeat audio right after the speaker, copying rhythm and melody. It builds pronunciation and listening at once.', ex: 1, l: 'Try: Shadowing' },
    { t: 'Speak early', d: 'Output reveals gaps that input hides. Start with short role-plays long before you feel ready.', ex: 10, l: 'Try: Role-play' },
    { t: 'Learn in context', d: 'Learn phrases inside sentences, not single words in lists. “Set a timer” beats “set = ustawić”.', ex: 5, l: 'Try: Gap fill' },
    { t: 'Mix your skills', d: 'Switching between listening, speaking, reading and grammar in one session feels harder but sticks better.', ex: 'home', l: 'Plan a mixed session' }
  ],

  cards: [
    { w: 'touch base', d: 'to talk briefly to check how things are going', e: 'Let’s touch base on Friday.' },
    { w: 'side hustle', d: 'extra work you do for money besides your main job', e: 'Her cake business started as a side hustle.' },
    { w: 'put off', d: 'to delay doing something', e: 'Stop putting off your tax return!' },
    { w: 'landlord', d: 'the person who owns the flat you rent', e: 'My landlord fixed the heating in a day.' },
    { w: 'residence permit', d: 'an official document that lets you live in a country', e: 'I applied for a temporary residence permit.' },
    { w: 'appointment', d: 'a fixed time to meet a doctor, an official or a client', e: 'My appointment is on Tuesday morning.' },
    { w: 'split the bill', d: 'to share the cost of a meal or drinks', e: 'Shall we split the bill?' },
    { w: 'lowkey', d: 'a little; quietly, without making it obvious', e: 'I’m lowkey nervous about the interview.' }
  ],

  routine: [
    { id: 'review', t: 'Review words', d: 'Flashcards: what is due today', w: 1, ex: 'how-to-learn', c: '#475569' },
    { id: 'listen', t: 'Listen', d: 'Sound pairs or dictation', w: 1, ex: 3, c: '#1d4ed8' },
    { id: 'read', t: 'Read', d: 'One short text with questions', w: 1, ex: 4, c: '#0e7490' },
    { id: 'speak', t: 'Speak', d: 'Shadowing or a role-play', w: 1.5, ex: 1, c: '#15803d' },
    { id: 'accuracy', t: 'Accuracy', d: 'Gap fill, word order or mistakes', w: 1, ex: 9, c: '#9a3412' }
  ],

  diag: [
    { q: 'In a conversation, I usually…', a: [
      { t: 'understand, but can’t find words fast', ex: [10, 1] },
      { t: 'speak, but people ask me to repeat', ex: [2, 1] },
      { t: 'feel fine — mostly', ex: [] } ] },
    { q: 'When native speakers talk at normal speed…', a: [
      { t: 'I lose them quickly', ex: [3, 2] },
      { t: 'I get the main idea, not details', ex: [3, 4] },
      { t: 'I understand most of it', ex: [] } ] },
    { q: 'When I write a message in English…', a: [
      { t: 'I’m never sure about grammar', ex: [9, 6, 5] },
      { t: 'I use the same simple words again and again', ex: [7, 8] },
      { t: 'it goes quite well', ex: [] } ] },
    { q: 'New words…', a: [
      { t: 'disappear from my head in a few days', ex: ['fc', 8] },
      { t: 'I know them, but don’t use them', ex: [10, 5] },
      { t: 'stay with me', ex: [] } ] }
  ],

  traps: [
    { bad: 'I am agree. I have 28 years.', good: 'I agree. I’m 28.', ex: 9 },
    { bad: 'She is doctor. I bought car.', good: 'She’s a doctor. I bought a car.', ex: 9 },
    { bad: 'I live here since 2023.', good: 'I’ve lived here since 2023.', ex: 9 },
    { bad: 'sink / tree / vest for think / three / west', good: 'Tongue between teeth for th; round lips for w.', ex: 2 },
    { bad: 'Could you tell me where is the office?', good: 'Could you tell me where the office is?', ex: 6 },
    { bad: 'I don’t know nothing.', good: 'I don’t know anything. (One negative only.)', ex: 9 },
    { bad: 'actual, sympathetic, data, magazine', good: 'current, nice, date, shop', ex: 8 }
  ]
};
