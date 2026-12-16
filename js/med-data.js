/* NeoGlot · Medical English B1–B2 — course content.
   Simplified for teaching English. Not clinical guidance. */
window.MED = {
  level: 'B1–B2',
  dash: { sub: 'Medical English · B1–B2 — anatomy, wounds and real situations with patients and colleagues', note: 'e.g. take a history from a patient with a cut hand' },
  ai: { teacher: 'a friendly medical English teacher', learner: 'a nurse, paramedic, doctor or healthcare student at level B1–B2 whose first language is Ukrainian, Russian, Belarusian or Polish' },
  focus: {
    balanced: [4, 1, 6, 12, 5, 8, 3, 7, 10, 2, 9, 11],
    speaking: [3, 12, 1, 2, 4, 10, 6, 8, 5, 7, 9, 11],
    listening: [1, 2, 3, 12, 5, 4, 6, 11, 7, 8, 9, 10],
    words: [8, 9, 4, 6, 10, 7, 11, 5, 2, 1, 3, 12]
  },

  exercises: [
    {
      id: 1, kind: 'read', audio: true, skill: 'Listening · handover', name: 'Listening',
      title: 'Handover in the emergency department',
      task: 'Play the recording: a nurse hands over a patient to a doctor. Listen as many times as you need, then answer the questions. The transcript opens when you check your answers.',
      why: 'In hospitals, the most important information is passed on by voice — at handovers, on the phone and on ward rounds. Listening for the key facts (what happened, what was done, what happens next) is a core clinical skill.',
      mins: 6,
      byline: 'Recording: Nurse Anna hands over a patient to Dr Patel (about one minute)',
      text: [
        'Anna: Dr Patel, this is Mr Tomasz Nowak, forty-two. He cut his left forearm on a broken window about an hour ago while he was repairing his shed.',
        'Dr Patel: How much is it bleeding?',
        'Anna: It was bleeding quite heavily when he arrived, but we applied direct pressure and raised his arm, and now the bleeding is {controlled}. It’s a {laceration}, about five centimetres long, on the {anterior} forearm, just below the elbow. The edges are irregular.',
        'Dr Patel: Any numbness or weakness in the hand?',
        'Anna: No. He can move all his fingers and his {sensation} is normal. {Capillary refill} is under two seconds.',
        'Dr Patel: Good. Is there any glass in the wound?',
        'Anna: I can’t see any, but I think we should request an X-ray to be sure. He doesn’t remember his last {tetanus} jab — he thinks it was more than ten years ago.',
        'Dr Patel: OK. Let’s get the X-ray first, then I’ll {irrigate} the wound and close it. Please give him a tetanus booster and write it in the notes.'
      ],
      gloss: {
        controlled: 'under control — it has stopped or is much less now',
        laceration: 'a tear in the skin with irregular edges',
        anterior: 'at the front of the body or of a body part. The opposite is posterior.',
        sensation: 'feeling — the ability to feel touch, for example in the fingers',
        'Capillary refill': 'a quick test: press on a nail until it goes white and count how fast the colour returns. Under two seconds is normal.',
        tetanus: 'a serious infection caused by bacteria from soil. A vaccine (a “jab”) protects against it.',
        irrigate: 'to wash a wound with a steady stream of liquid, such as saline'
      },
      questions: [
        { q: 'How did Mr Nowak get injured?', opts: ['He fell off a ladder in his shed.', 'He cut his arm on broken window glass.', 'A dog bit him.'], a: 1 },
        { q: 'Where exactly is the wound?', opts: ['On the back of his left hand.', 'On the front of his left forearm, below the elbow.', 'On his right upper arm.'], a: 1 },
        { q: 'What stopped the heavy bleeding?', opts: ['A tourniquet.', 'Direct pressure and raising the arm.', 'Stitches.'], a: 1 },
        { q: 'Why does Anna suggest an X-ray?', opts: ['To check for a broken bone.', 'To look for glass in the wound.', 'Because his hand feels numb.'], a: 1 },
        { q: 'What does Dr Patel ask Anna to give the patient?', opts: ['A tetanus booster.', 'A course of antibiotics.', 'A blood transfusion.'], a: 0 }
      ]
    },
    {
      id: 2, kind: 'dictate', skill: 'Listening · spelling', name: 'Dictation',
      title: 'Write what you hear',
      task: 'Listen as many times as you need, then type the sentence. Spelling counts — British and American spellings are both accepted.',
      why: 'Many medical words don’t look the way they sound: haemorrhage, sutures, saline. Writing them from dictation connects the sound with the spelling, so you can write notes and understand colleagues.',
      mins: 5,
      items: [
        { text: 'The patient has a small abrasion on her right knee.' },
        { text: 'Please apply firm pressure to the wound for ten minutes.' },
        { text: 'There is swelling and redness around the stitches.' },
        { text: 'The femur is the longest bone in the human body.' },
        { text: 'We need to clean the wound with saline before we close it.' },
        { text: 'The haemorrhage was controlled with direct pressure.' }
      ]
    },
    {
      id: 3, kind: 'shadow', skill: 'Speaking · medical terms', name: 'Pronunciation',
      title: 'Say medical words clearly',
      task: 'Play the sentence, then press Record and repeat it. Green words were recognised; red ones need another try.',
      why: 'Patients and colleagues must understand you the first time. Many medical words are stressed differently from Polish, Ukrainian or Russian, and a word with the wrong stress can be impossible to recognise.',
      mins: 5,
      items: [
        { text: 'The haemorrhage was controlled with direct pressure.', tip: 'HAEMORRHAGE = HEM-uh-rij. “ae” sounds like e, and the ending is /rɪdʒ/, not “rage”.' },
        { text: 'There is some oedema around the ankle.', tip: 'OEDEMA = i-DEE-muh, stress on the second syllable. ANKLE has no “l” sound in the middle: ANG-kul.' },
        { text: 'We will give you a local anaesthetic before the stitches.', tip: 'an-uhs-THET-ik: “th” as in think, stress on THET. STITCH-iz.' },
        { text: 'The X-ray shows a fracture of the tibia.', tip: 'FRAK-chuh, not “frak-tu-ra”. TIB-ee-uh, stress on the first syllable.' },
        { text: 'Is the pain worse when you breathe in?', tip: 'BREATHE /briːð/ is the verb (long vowel, voiced th). BREATH /breθ/ is the noun.' },
        { text: 'The abdomen is soft and not tender.', tip: 'AB-duh-muhn: stress on the first syllable. TEN-der.' }
      ]
    },
    {
      id: 4, kind: 'label', skill: 'Vocabulary · anatomy', name: 'Anatomy finder',
      title: 'Find it on the body',
      task: 'Read the medical word and click the right point on the body. The figure faces you, so the patient’s right side is on your left.',
      why: 'Medical English uses Latin and Greek names for body parts. Linking each word to a place on the body — not to a translation — makes it stick, and helps you explain it to patients in everyday words.',
      mins: 5,
      items: [
        { id: 'patella' }, { id: 'clavicle' }, { id: 'sternum' }, { id: 'femur' }, { id: 'tibia' }, { id: 'humerus' },
        { id: 'carpals' }, { id: 'mandible' }, { id: 'heart' }, { id: 'liver' }, { id: 'appendix' }, { id: 'spleen' }
      ]
    },
    {
      id: 5, kind: 'read', skill: 'Reading · patient information', name: 'Reading',
      title: 'How a wound heals',
      task: 'Read the leaflet (or listen to it), then answer the questions. Click a highlighted word to see its meaning.',
      why: 'Patient leaflets use clear, simple English about complex processes. Reading them teaches you the key words — and how to explain healing to patients in plain language.',
      mins: 6,
      byline: 'From a patient information leaflet, adapted for learners',
      text: [
        'When the skin is broken, the body starts to repair it within seconds. Healing happens in four phases that overlap: {haemostasis}, inflammation, proliferation and remodelling.',
        'In the first phase, blood vessels narrow and {platelets} stick together to form a clot, which stops the bleeding. Next comes inflammation, which usually lasts a few days. The area around the wound may be red, warm and slightly swollen. This is normal: white blood cells are cleaning the wound and fighting bacteria.',
        'During proliferation, the body builds new tissue. Healthy {granulation tissue} is red or pink and looks slightly bumpy. The edges of the wound contract and pull closer together, and new skin cells move across the surface.',
        'Remodelling is the longest phase. It can continue for a year or more. The new collagen becomes stronger and the scar slowly becomes flatter and paler, but a scar is never quite as strong as the original skin.',
        'Some things slow healing down: smoking, diabetes, poor nutrition, pressure on the wound and infection. Signs of infection include increasing pain, spreading redness, {pus} and a high temperature. Most wounds heal faster when they are kept clean and slightly moist under a suitable dressing, rather than left to dry out under a hard {scab}.'
      ],
      gloss: {
        haemostasis: 'the process that stops bleeding (haem- = blood, -stasis = standing still)',
        platelets: 'tiny cells in the blood that help it to clot',
        'granulation tissue': 'new, healthy tissue that fills a healing wound; it is red and bumpy',
        pus: 'thick yellow or green liquid in an infected wound',
        scab: 'the hard, dry crust that forms over a wound'
      },
      questions: [
        { q: 'What happens in the first phase of healing?', opts: ['New skin cells cover the wound.', 'A clot forms and the bleeding stops.', 'The scar becomes paler.'], a: 1 },
        { q: 'According to the leaflet, redness and warmth in the first few days are…', opts: ['always a sign of infection.', 'a normal part of inflammation.', 'caused by the dressing.'], a: 1 },
        { q: 'What does healthy granulation tissue look like?', opts: ['Black and dry.', 'Yellow and soft.', 'Red or pink and slightly bumpy.'], a: 2 },
        { q: 'Which phase lasts the longest?', opts: ['Haemostasis.', 'Inflammation.', 'Remodelling.'], a: 2 },
        { q: 'Which of these is NOT given as a sign of infection?', opts: ['Spreading redness.', 'Pus.', 'A small, dry scab.'], a: 2 },
        { q: 'What does the leaflet say about moist wound healing?', opts: ['Most wounds heal faster when they are kept clean and slightly moist.', 'Wounds should always be left open to the air.', 'A hard scab protects the wound best.'], a: 0 }
      ]
    },
    {
      id: 6, kind: 'sort', skill: 'Vocabulary · wound types', name: 'Wound classifier',
      title: 'Which wound is it?',
      task: 'Read the description and choose the type of wound.',
      why: 'The precise word — laceration, not just “cut” — makes notes and handovers clear. The type of wound also often decides how it is cleaned, closed and followed up.',
      mins: 5,
      cats: ['Abrasion', 'Laceration', 'Incision', 'Puncture wound', 'Avulsion', 'Contusion', 'Burn'],
      items: [
        { d: 'A cyclist fell on the road. The skin on her elbow is scraped away, with lots of small grazes and some grit in it.', a: 0, note: 'An abrasion (a graze) is a superficial wound: the top layers of skin are rubbed off. Clean it carefully — grit left in the skin can cause infection and dark marks.' },
        { d: 'A long, clean, straight cut made with a scalpel during an operation.', a: 2, note: 'An incision is a clean cut with straight edges made by a sharp blade, for example a surgical incision.' },
        { d: 'A man stepped on a rusty nail. There is a small but deep hole in the sole of his foot.', a: 3, note: 'A puncture wound is small on the surface but can be deep. It is hard to clean, so check the patient’s tetanus status.' },
        { d: 'A child hit her forehead on the corner of a table. The wound has jagged, irregular edges.', a: 1, note: 'A laceration is a tear in the skin with irregular edges, often caused by blunt force. Head and face lacerations often bleed a lot because of the rich blood supply.' },
        { d: 'After a football match, a player has a painful blue-purple area on his thigh. The skin is not broken.', a: 5, note: 'A contusion (a bruise) is bleeding under the skin after a blow; the skin stays intact. A larger collection of blood is called a haematoma.' },
        { d: 'A worker’s glove was caught in a machine. A flap of skin has been torn away from the back of his hand.', a: 4, note: 'In an avulsion, skin and tissue are torn away from the body — partly, as a flap, or completely. Keep any torn tissue clean and moist for the surgical team.' },
        { d: 'A cook spilled boiling water on her forearm. The skin is red and very painful, with blisters.', a: 6, note: 'This is a scald — a burn caused by hot liquid. Blisters suggest a partial-thickness burn. Cool it under cool running water for 20 minutes.' },
        { d: 'A patient has a straight, clean cut on his finger from a sharp kitchen knife.', a: 2, note: 'A cut from a sharp edge with straight, clean edges is an incision (an incised wound), even when it happens by accident.' },
        { d: 'A cat bit a woman’s hand. There are two small, deep holes from the teeth.', a: 3, note: 'Cat bites usually cause puncture wounds. They look small but carry a high risk of infection, so they need medical review and sometimes antibiotics.' },
        { d: 'A man touched a hot pan for a moment. The skin is red and sore, but there are no blisters.', a: 6, note: 'Red, painful skin without blisters is a superficial (first-degree) burn: only the epidermis is damaged. It usually heals in about a week.' }
      ]
    },
    {
      id: 7, kind: 'gap', skill: 'Grammar · clinical collocations', name: 'Gap fill',
      title: 'Cleaning and closing a cut',
      task: 'Choose the right word for each gap, then press Check.',
      why: 'Clinical English is full of fixed word partners: you apply pressure, irrigate a wound and remove sutures. Learning them inside a real procedure helps you use them naturally.',
      mins: 5,
      text: 'A patient comes in with a cut on his hand. First, wash your hands and [0] gloves. If the wound is still bleeding, [1] firm pressure with a clean pad and raise the hand above the level of the heart.\n\nWhen the bleeding has stopped, [2] the wound with saline or clean running water to remove dirt. Check carefully for foreign bodies such as glass, and ask the patient to move his fingers to make sure that the tendons and nerves are not [3].\n\nSmall cuts with straight edges can often be closed with adhesive strips or tissue glue. Deeper wounds may need [4], which are removed after five to fourteen days, depending on the part of the body. Finally, cover the wound with a sterile [5].\n\nBefore the patient goes home, explain the signs of infection: increasing pain, spreading redness, swelling or [6]. Ask him to come back [7] he notices any of them, and check when he last had a tetanus vaccination.',
      gaps: [
        { opts: ['put on', 'dress', 'wear on'], a: 0, why: 'You put on gloves (the action) and wear them (the state). “Dress” is used for wounds: to dress a wound = to put a dressing on it.' },
        { opts: ['apply', 'make', 'do'], a: 0, why: 'Apply pressure is the standard collocation. You can also say “press firmly on the wound”.' },
        { opts: ['irrigate', 'wet', 'pour'], a: 0, why: 'Irrigate = wash a wound with a steady flow of liquid. You pour water, but you irrigate a wound.' },
        { opts: ['damaged', 'damage', 'damaging'], a: 0, why: 'Passive with a past participle: the tendons are not damaged.' },
        { opts: ['sutures', 'seams', 'needles'], a: 0, why: 'Sutures (stitches) close deeper wounds. A seam joins two pieces of cloth.' },
        { opts: ['dressing', 'plaster cast', 'tourniquet'], a: 0, why: 'A sterile dressing covers the wound. A plaster cast holds a broken bone; a tourniquet stops severe bleeding from a limb.' },
        { opts: ['pus', 'itching', 'bruising'], a: 0, why: 'Pus — thick yellow or green discharge — is a typical sign of infection. Mild itching is common while a wound heals.' },
        { opts: ['if', 'unless', 'until'], a: 0, why: '“Come back if you notice…” is a condition. “Unless” means “if not”.' }
      ]
    },
    {
      id: 8, kind: 'match', skill: 'Vocabulary · ward talk', name: 'Slang match',
      title: 'Ward slang and patient talk',
      task: 'Click a word, then click its meaning. Some words come from staff, some from patients.',
      why: 'Real hospitals don’t speak textbook English. Colleagues use short forms, and patients describe symptoms in everyday words — you need to understand both.',
      mins: 4,
      pairs: [
        { w: 'obs', d: 'observations: blood pressure, pulse, temperature, breathing rate', ex: 'Can you do his obs every hour, please?' },
        { w: 'bloods', d: 'blood tests', ex: 'We’ve sent off her bloods — the results will be back in about an hour.' },
        { w: 'NBM', d: 'nil by mouth: the patient must not eat or drink', ex: 'He’s NBM from midnight because of his operation.' },
        { w: 'stat', d: 'immediately (on a prescription or an order)', ex: 'Give one dose of the antibiotic stat.' },
        { w: 'a frequent flyer', d: 'a patient who comes back to hospital very often (informal)', ex: 'He’s been a bit of a frequent flyer in A&E this winter.' },
        { w: 'the runs', d: 'diarrhoea (a patient’s everyday word)', ex: 'I’ve had the runs since Sunday.' },
        { w: 'pins and needles', d: 'a tingling feeling, often in the hands or feet', ex: 'I get pins and needles in my fingers at night.' },
        { w: 'waterworks', d: 'the bladder and the urinary system (informal)', ex: 'Any problems with your waterworks?' },
        { w: 'on the mend', d: 'getting better after an illness or injury', ex: 'The wound looks clean — you’re definitely on the mend.' }
      ]
    },
    {
      id: 9, kind: 'match', skill: 'Vocabulary · word building', name: 'Word parts',
      title: 'Build medical words',
      task: 'Match each word part with its meaning, then read the example to see it in a real word.',
      why: 'A few hundred Greek and Latin parts build thousands of medical words. If you know that -itis means inflammation and derm- means skin, you understand dermatitis without a dictionary.',
      mins: 4,
      pairs: [
        { w: '-itis', d: 'inflammation', ex: 'Appendicitis is inflammation of the appendix.' },
        { w: '-ectomy', d: 'surgical removal', ex: 'An appendicectomy is an operation to remove the appendix.' },
        { w: '-algia', d: 'pain', ex: 'Neuralgia is pain along a nerve.' },
        { w: 'haem- / haemat-', d: 'blood', ex: 'A haematoma is a collection of blood under the skin.' },
        { w: 'derm-', d: 'skin', ex: 'A dermatologist treats skin conditions.' },
        { w: 'oste-', d: 'bone', ex: 'Osteoporosis makes the bones weak and fragile.' },
        { w: 'cardi-', d: 'heart', ex: 'A cardiologist is a heart specialist.' },
        { w: 'hepat-', d: 'liver', ex: 'Hepatitis is inflammation of the liver.' },
        { w: 'sub-', d: 'under, below', ex: 'A subcutaneous injection goes under the skin.' },
        { w: '-plasty', d: 'surgery to repair or reshape', ex: 'Rhinoplasty is surgery to reshape the nose.' }
      ]
    },
    {
      id: 10, kind: 'spot', skill: 'Accuracy · typical mistakes', name: 'Fix the mistake',
      title: 'Spot the error',
      task: 'Each sentence has one mistake that Slavic speakers often make at work. Click the wrong word.',
      why: 'These errors come from translating word by word. In a clinical setting they can confuse colleagues and patients, and noticing them in other people’s sentences helps you avoid them.',
      mins: 4,
      items: [
        { s: 'He has had pain in his stomach since two days.', bad: [7], fix: 'He has had pain in his stomach for two days.', why: '“For” + a period of time (for two days); “since” + a point in time (since Monday).' },
        { s: 'The wound is bleeding very strong.', bad: [5], fix: 'The wound is bleeding very heavily.', why: 'We say bleeding heavily (an adverb), not strong. Heavy bleeding = a lot of blood.' },
        { s: 'I will make you an injection in the arm.', bad: [2], fix: 'I will give you an injection in the arm.', why: 'In English you give an injection. Slavic languages “make” one: зрабіць укол, зробити укол, zrobić zastrzyk.' },
        { s: 'His temperature is thirty-nine grades.', bad: [4], fix: 'His temperature is thirty-nine degrees.', why: 'Temperature is measured in degrees: 39 °C = thirty-nine degrees Celsius. Grades are marks at school.' },
        { s: 'The X-ray shows that two vertebra are fractured.', bad: [5], fix: 'The X-ray shows that two vertebrae are fractured.', why: 'Latin plurals: one vertebra, two vertebrae; one bacterium, many bacteria.' },
        { s: 'The patient was operated last week.', bad: [3], fix: 'The patient was operated on last week.', why: 'The surgeon operated on him → he was operated on. Don’t forget the “on”.' },
        { s: 'You must to keep the dressing dry for two days.', bad: [2], fix: 'You must keep the dressing dry for two days.', why: 'Modal verbs (must, can, should) are followed by the infinitive without “to”.' },
        { s: 'Where does it hurts?', bad: [3], fix: 'Where does it hurt?', why: 'After does, use the base form: does it hurt, not does it hurts.' },
        { s: 'The nurse controlled the wound every hour.', bad: [2], fix: 'The nurse checked the wound every hour.', why: 'False friend: kontrolować / контролировать = to check. In English, control means to manage or stop something: the bleeding was controlled.' }
      ]
    },
    {
      id: 11, kind: 'choice', fixed: true, skill: 'Reading · interesting facts', name: 'Fact or myth?',
      title: 'Fact or myth?',
      task: 'Read the statement and decide: fact or myth? Then read the explanation — it’s full of useful words.',
      why: 'Myths about wounds and the body are common, also among patients. Knowing the facts — and how to explain them simply in English — helps you correct them politely.',
      mins: 4,
      wrong: 'Not quite.',
      items: [
        { s: 'An adult human skeleton has 206 bones.', opts: ['Fact', 'Myth'], a: 0, note: 'Fact. Babies are born with around 300 bones and bony parts; many of them fuse together as the child grows.' },
        { s: 'You should put butter or oil on a burn.', opts: ['Fact', 'Myth'], a: 1, note: 'Myth. Fat keeps the heat in. Cool the burn under cool running water for 20 minutes, then cover it loosely with cling film or a clean, non-fluffy dressing.' },
        { s: 'Wounds heal best if you let them dry out and form a hard scab.', opts: ['Fact', 'Myth'], a: 1, note: 'Myth. Most wounds heal faster in a clean, slightly moist environment under a suitable dressing.' },
        { s: 'The femur (thigh bone) is the longest bone in the body.', opts: ['Fact', 'Myth'], a: 0, note: 'Fact. It is also one of the strongest. A fracture of the femur can cause a lot of blood loss.' },
        { s: 'Hydrogen peroxide is the best liquid for cleaning a wound.', opts: ['Fact', 'Myth'], a: 1, note: 'Myth. It can damage healthy cells and slow healing. Clean running water or saline is usually enough.' },
        { s: 'Cuts on the face usually heal faster than cuts on the lower leg.', opts: ['Fact', 'Myth'], a: 0, note: 'Fact. The face has a very rich blood supply, so wounds there heal quickly and get infected less often.' },
        { s: 'If something is stuck deep in a wound, you should pull it out straight away.', opts: ['Fact', 'Myth'], a: 1, note: 'Myth. The object may be stopping the bleeding. Leave it in place, press around it — not on it — and get medical help.' },
        { s: 'Your heart is on the far left side of your chest.', opts: ['Fact', 'Myth'], a: 1, note: 'Myth. The heart lies in the middle of the chest, behind the sternum (breastbone), and points slightly to the left.' },
        { s: 'Stitches on the face are usually removed sooner than stitches on the back.', opts: ['Fact', 'Myth'], a: 0, note: 'Fact. On the face they often come out after about five days; on the back after ten to fourteen days.' },
        { s: 'A tourniquet is the first thing to try for any bleeding cut.', opts: ['Fact', 'Myth'], a: 1, note: 'Myth. Start with firm, direct pressure. A tourniquet is only for life-threatening bleeding from a limb that pressure cannot stop.' }
      ]
    },
    {
      id: 12, kind: 'role', skill: 'Speaking · clinical communication', name: 'Real-life conversations',
      title: 'With patients and colleagues',
      task: 'Listen to the other person, then answer out loud (or type). Try to use the phrases in the checklist.',
      why: 'Good clinical communication is clear, kind and structured. Practising typical situations out loud means the words are ready when you need them.',
      mins: 7,
      items: [
        {
          place: 'Emergency department — a patient with a cut hand', who: 'Patient', ini: 'PT',
          line: 'Hello… I cut my hand on a kitchen knife and it won’t stop bleeding.',
          task: 'Introduce yourself and reassure the patient. Ask when it happened and check that they can move and feel their fingers. Ask about their last tetanus vaccination.',
          targets: [
            { label: 'introduce yourself (My name is… / I’m…)', re: "my name is|i'm|i am" },
            { label: 'reassure (don’t worry / we’ll…)', re: "don't worry|do not worry|we'll|we will|you're in good|take care of" },
            { label: 'ask when it happened', re: 'when did|how long ago|what time' },
            { label: 'check the fingers (move / feel)', re: 'move|feel|numb|tingl' },
            { label: 'ask about tetanus', re: 'tetanus|jab|vaccin' }
          ],
          model: 'Hello, my name is Olena, I’m one of the nurses. Don’t worry, we’ll take care of that. Keep pressing on it with this pad. When did it happen? Can you move all your fingers for me? And can you feel me touching your fingertips? Do you know when you last had a tetanus jab?'
        },
        {
          place: 'Going home — explaining wound care', who: 'Patient', ini: 'PT',
          line: 'So I can go home now? What do I need to do with these stitches?',
          task: 'Explain how to keep the wound clean and dry, when the stitches will be removed, and which signs of infection mean that the patient should come back.',
          targets: [
            { label: 'keep it clean and dry', re: 'clean|dry' },
            { label: 'when the stitches come out', re: 'remov|take out|taken out|come out|days' },
            { label: 'signs of infection', re: 'infect|red|swell|swollen|pus|fever|temperature' },
            { label: 'come back / contact us', re: 'come back|contact|call|ring|see your|gp|doctor' }
          ],
          model: 'Yes, you can go home. Keep the dressing clean and dry for the next two days; after that you can shower, but pat the wound dry. The stitches need to come out in about ten days at your GP surgery. If the wound gets more painful, red or swollen, if you see any pus or if you get a temperature, please come back or call your GP straight away.'
        },
        {
          place: 'Phone call — an SBAR handover to a doctor', who: 'Doctor on the phone', ini: 'DR',
          line: 'Hi, this is Dr Evans, the on-call doctor. You bleeped me?',
          task: 'Use SBAR. Situation: who you are and the problem (a wound that looks infected). Background: an operation three days ago. Assessment: temperature, redness, discharge. Request: ask the doctor to review the patient.',
          targets: [
            { label: 'Situation: who you are + the problem', re: "this is|i'm|i am|calling about" },
            { label: 'Background: the operation', re: 'operation|surgery|post-op|days ago|replacement' },
            { label: 'Assessment: temperature / redness / pus', re: 'temperature|fever|red|pus|discharge|swollen|swelling' },
            { label: 'Request: come and review', re: 'review|come and see|could you|can you|please' }
          ],
          model: 'Hi Dr Evans, this is Marta, a staff nurse on Ward 6. I’m calling about Mr Brown in bed 4, because I’m worried his wound is infected. He had a hip replacement three days ago. His temperature is 38.4, the wound edges are red and swollen, and there is some yellow discharge. Could you come and review him in the next hour, please?'
        },
        {
          place: 'Treatment room — before stitches', who: 'Patient', ini: 'PT',
          line: 'Is it going to hurt? I’m really scared of needles.',
          task: 'Show empathy. Explain that you will give a local anaesthetic first, what the patient will feel, and that they can ask you to stop at any time.',
          targets: [
            { label: 'empathy (I understand / that’s normal)', re: 'understand|normal|lot of people|many people|completely' },
            { label: 'local anaesthetic / numb', re: 'anaesthetic|anesthetic|numb' },
            { label: 'what they will feel (scratch / sting / pressure)', re: 'sting|scratch|pinch|pressure|feel' },
            { label: 'they can stop you', re: 'stop|tell me|let me know|pause' }
          ],
          model: 'I completely understand — a lot of people feel the same. First I’ll give you a local anaesthetic, so the area goes numb. You’ll feel a sharp scratch and some stinging for a few seconds, and after that only a bit of pressure, not pain. If anything hurts, just tell me and I’ll stop.'
        }
      ]
    }
  ],

  /* Body diagram. The figure faces the viewer: the patient’s right side is on the left (x < 100). */
  body: {
    layers: [{ k: 'body', t: 'Bones & regions' }, { k: 'organs', t: 'Organs' }],
    points: [
      { id: 'cranium', layer: 'body', x: 100, y: 20, term: 'cranium', lay: 'skull', adj: 'cranial', pron: 'KRAY-nee-um', ex: 'The CT scan showed no fracture of the cranium.', note: 'The cranium is the part of the skull that protects the brain.' },
      { id: 'mandible', layer: 'body', x: 100, y: 60, term: 'mandible', lay: 'lower jaw', adj: 'mandibular', pron: 'MAN-di-bul', ex: 'There is swelling along the left side of the mandible.', note: 'The mandible is the lower jaw — the bone that moves when you speak and chew.' },
      { id: 'cervical', layer: 'body', x: 100, y: 75, term: 'cervical spine', lay: 'neck (the spine in the neck)', adj: 'cervical', pron: 'SER-vi-kul SPINE', ex: 'Keep his head still — we must protect the cervical spine.', note: 'The cervical spine is the part of the spine in the neck: seven vertebrae, C1 to C7.' },
      { id: 'clavicle', layer: 'body', x: 78, y: 92, term: 'clavicle', lay: 'collarbone', adj: 'clavicular', pron: 'KLAV-i-kul', ex: 'She fell on her shoulder and fractured her clavicle.', note: 'The clavicle (collarbone) connects the sternum to the shoulder. It is one of the most commonly broken bones.' },
      { id: 'sternum', layer: 'body', x: 100, y: 115, term: 'sternum', lay: 'breastbone', adj: 'sternal', pron: 'STER-num', ex: 'Chest compressions are done on the lower half of the sternum.', note: 'The sternum (breastbone) is the flat bone in the middle of the chest. Most ribs attach to it.' },
      { id: 'ribs', layer: 'body', x: 122, y: 136, term: 'rib cage', lay: 'ribs', adj: 'costal (intercostal = between the ribs)', pron: 'RIB kayj', ex: 'There is bruising over the left rib cage.', note: 'The rib cage — twelve pairs of ribs — protects the heart and lungs.' },
      { id: 'humerus', layer: 'body', x: 55, y: 130, term: 'humerus', lay: 'upper arm bone', adj: 'humeral', pron: 'HYOO-mer-us', ex: 'The X-ray shows a fracture of the right humerus.', note: 'The humerus is the bone of the upper arm, between the shoulder and the elbow.' },
      { id: 'fossa', layer: 'body', x: 151, y: 160, term: 'antecubital fossa', lay: 'the inside of the elbow', adj: '—', pron: 'an-tee-KYOO-bi-tul FOS-uh', ex: 'I’m going to take blood from the antecubital fossa.', note: 'The antecubital fossa is the hollow on the inside of the elbow — a common place to take blood.' },
      { id: 'radius', layer: 'body', x: 155, y: 192, term: 'radius and ulna', lay: 'forearm bones', adj: 'radial / ulnar', pron: 'RAY-dee-us, UL-nuh', ex: 'A fall on an outstretched hand often fractures the end of the radius.', note: 'The forearm has two bones: the radius on the thumb side and the ulna on the little-finger side.' },
      { id: 'carpals', layer: 'body', x: 158, y: 224, term: 'carpals', lay: 'wrist bones', adj: 'carpal', pron: 'KAR-pulz', ex: 'Carpal tunnel syndrome causes pins and needles in the fingers.', note: 'The wrist has eight small carpal bones. You know the adjective from carpal tunnel syndrome.' },
      { id: 'phalanges', layer: 'body', x: 40, y: 249, term: 'phalanges', lay: 'finger and toe bones', adj: 'phalangeal', pron: 'fuh-LAN-jeez', ex: 'He crushed his fingertip and broke the distal phalanx.', note: 'The phalanges are the bones of the fingers and toes. One bone is a phalanx.' },
      { id: 'umbilicus', layer: 'body', x: 100, y: 176, term: 'umbilicus', lay: 'navel, belly button', adj: 'umbilical', pron: 'um-BIL-i-kus', ex: 'The pain started around the umbilicus and moved to the right lower abdomen.', note: 'The umbilicus (belly button) is a useful landmark for describing abdominal pain.' },
      { id: 'pelvis', layer: 'body', x: 74, y: 212, term: 'pelvis', lay: 'hip bones', adj: 'pelvic', pron: 'PEL-vis', ex: 'After the car accident, they checked his pelvis for fractures.', note: 'The pelvis is the ring of bones at the bottom of the trunk. It connects the spine to the legs.' },
      { id: 'femur', layer: 'body', x: 81, y: 270, term: 'femur', lay: 'thigh bone', adj: 'femoral', pron: 'FEE-mur', ex: 'Older patients who fall often fracture the neck of the femur.', note: 'The femur (thigh bone) is the longest and strongest bone in the body.' },
      { id: 'patella', layer: 'body', x: 120, y: 312, term: 'patella', lay: 'kneecap', adj: 'patellar', pron: 'puh-TEL-uh', ex: 'Tap just below the patella to test the knee reflex.', note: 'The patella (kneecap) is a small bone that protects the front of the knee joint.' },
      { id: 'tibia', layer: 'body', x: 80, y: 352, term: 'tibia', lay: 'shin bone', adj: 'tibial', pron: 'TIB-ee-uh', ex: 'There is a deep laceration over the tibia.', note: 'The tibia (shin bone) is the large bone at the front of the lower leg. The thin bone next to it is the fibula.' },
      { id: 'malleolus', layer: 'body', x: 128, y: 390, term: 'lateral malleolus', lay: 'the bony bump on the outside of the ankle', adj: 'malleolar', pron: 'LAT-er-ul mal-EE-uh-lus', ex: 'There is swelling over the lateral malleolus.', note: 'The malleoli are the bony bumps on each side of the ankle: the medial (inside) and the lateral (outside) malleolus.' },
      { id: 'metatarsals', layer: 'body', x: 72, y: 404, term: 'metatarsals', lay: 'the long bones of the foot', adj: 'metatarsal', pron: 'met-uh-TAR-sulz', ex: 'Dropping something heavy on the foot can break a metatarsal.', note: 'The five metatarsals are the long bones in the middle of the foot.' },
      { id: 'brain', layer: 'organs', x: 100, y: 28, term: 'brain', lay: 'brain', adj: 'cerebral', pron: 'brayn — SER-uh-brul', ex: 'A stroke happens when the blood supply to part of the brain stops.', note: 'The brain is protected by the cranium. The adjective is cerebral, as in cerebral haemorrhage.' },
      { id: 'thyroid', layer: 'organs', x: 100, y: 76, term: 'thyroid gland', lay: 'a gland in the front of the neck', adj: 'thyroid', pron: 'THY-royd', ex: 'The thyroid gland controls how fast the body uses energy.', note: 'The thyroid is a butterfly-shaped gland at the front of the neck.' },
      { id: 'lungs', layer: 'organs', x: 80, y: 124, term: 'lungs', lay: 'lungs', adj: 'pulmonary', pron: 'PUL-mun-ree', ex: 'A pulmonary embolism is a blood clot in the lungs.', note: 'The lungs bring oxygen into the body. The adjective is pulmonary, from Latin pulmo.' },
      { id: 'heart', layer: 'organs', x: 110, y: 128, term: 'heart', lay: 'heart', adj: 'cardiac', pron: 'KAR-dee-ak', ex: 'He was admitted with chest pain to rule out a cardiac problem.', note: 'The heart lies in the middle of the chest, behind the sternum, and points slightly to the left.' },
      { id: 'liver', layer: 'organs', x: 82, y: 158, term: 'liver', lay: 'liver', adj: 'hepatic', pron: 'LIV-er — heh-PAT-ik', ex: 'The liver is in the right upper quadrant of the abdomen.', note: 'The liver sits under the ribs on the right side. The adjective is hepatic.' },
      { id: 'stomach', layer: 'organs', x: 115, y: 156, term: 'stomach', lay: 'stomach', adj: 'gastric', pron: 'STUM-uk — GAS-trik', ex: 'A gastric ulcer can cause pain after meals.', note: 'The stomach is in the left upper part of the abdomen. The adjective is gastric.' },
      { id: 'spleen', layer: 'organs', x: 128, y: 152, term: 'spleen', lay: 'spleen', adj: 'splenic', pron: 'spleen — SPLEN-ik', ex: 'After the bike accident, they scanned his abdomen to check the spleen.', note: 'The spleen lies under the ribs on the left side. It can tear and bleed after a blow to the abdomen.' },
      { id: 'intestine', layer: 'organs', x: 100, y: 192, term: 'small intestine', lay: 'small bowel, gut', adj: 'intestinal', pron: 'in-TES-tin', ex: 'The small intestine absorbs most of the nutrients from food.', note: 'The small intestine (small bowel) is around six metres long, folded into loops.' },
      { id: 'colon', layer: 'organs', x: 125, y: 194, term: 'colon', lay: 'large bowel', adj: 'colonic', pron: 'KOH-lon', ex: 'A colonoscopy looks inside the colon with a camera.', note: 'The colon (large bowel) frames the small intestine and absorbs water.' },
      { id: 'appendix', layer: 'organs', x: 80, y: 208, term: 'appendix', lay: 'appendix', adj: 'appendiceal', pron: 'uh-PEN-diks', ex: 'Pain in the right lower quadrant may be appendicitis.', note: 'The appendix is a small tube attached to the large bowel in the right lower part of the abdomen.' },
      { id: 'bladder', layer: 'organs', x: 100, y: 222, term: 'bladder', lay: 'bladder', adj: 'urinary (vesical)', pron: 'BLAD-er', ex: 'A urinary catheter drains urine from the bladder.', note: 'The bladder stores urine. It sits low in the pelvis, behind the pubic bone.' }
    ]
  },

  directions: [
    { a: 'anterior', b: 'posterior', d: 'at the front / at the back', ex: 'The sternum is anterior to the heart.' },
    { a: 'superior', b: 'inferior', d: 'above / below', ex: 'The knee is superior to the ankle.' },
    { a: 'medial', b: 'lateral', d: 'closer to / further from the midline of the body', ex: 'The nose is medial to the eyes.' },
    { a: 'proximal', b: 'distal', d: 'closer to / further from the trunk (on a limb)', ex: 'The wrist is distal to the elbow.' },
    { a: 'superficial', b: 'deep', d: 'near the surface / further inside', ex: 'An abrasion is a superficial wound.' }
  ],
  dirQuiz: [
    { s: 'The elbow is ___ to the wrist.', o: ['proximal', 'distal'], a: 0 },
    { s: 'The ears are ___ to the nose.', o: ['medial', 'lateral'], a: 1 },
    { s: 'The heart is ___ to the diaphragm.', o: ['superior', 'inferior'], a: 0 },
    { s: 'The spine is ___ to the sternum.', o: ['anterior', 'posterior'], a: 1 },
    { s: 'The fingertips are the most ___ part of the arm.', o: ['proximal', 'distal'], a: 1 },
    { s: 'A graze that damages only the top layer of skin is ___.', o: ['superficial', 'deep'], a: 0 },
    { s: 'In the anatomical position, the big toe is on the ___ side of the foot.', o: ['medial', 'lateral'], a: 0 },
    { s: 'The umbilicus is on the ___ side of the body.', o: ['anterior', 'posterior'], a: 0 }
  ],
  lay: [
    ['tummy, belly', 'abdomen'], ['collarbone', 'clavicle'], ['breastbone', 'sternum'], ['kneecap', 'patella'],
    ['shin bone', 'tibia'], ['thigh bone', 'femur'], ['windpipe', 'trachea'], ['food pipe, gullet', 'oesophagus'],
    ['voice box', 'larynx'], ['belly button', 'umbilicus'], ['armpit', 'axilla'], ['groin', 'inguinal region'],
    ['bruise', 'contusion'], ['graze', 'abrasion'], ['stitches', 'sutures'], ['swelling', 'oedema'], ['black eye', 'periorbital haematoma']
  ],

  wounds: {
    types: [
      { t: 'Abrasion', lay: 'graze', d: 'The top layers of skin are scraped off by friction.', c: 'a fall on a rough surface', h: 'Clean thoroughly and remove all grit. Cover with a non-stick dressing.' },
      { t: 'Laceration', lay: 'tear, cut with uneven edges', d: 'A tear in the skin with irregular edges, usually from blunt force.', c: 'a blow to the head, a fall against a corner', h: 'Stop the bleeding, irrigate, look for foreign bodies; close with strips, glue or sutures.' },
      { t: 'Incision', lay: 'clean cut', d: 'A clean cut with straight edges made by a sharp object.', c: 'a knife, glass, a scalpel', h: 'Check nerves, tendons and blood vessels. Usually easy to close.' },
      { t: 'Puncture wound', lay: 'small deep wound', d: 'A small entry hole that may be deep.', c: 'a nail, a needle, a bite', h: 'Irrigate, don’t close it tightly, check tetanus status and watch for infection.' },
      { t: 'Avulsion', lay: 'skin torn away', d: 'Skin and tissue torn away from the body — partly (a flap) or completely.', c: 'machinery, dog bites, a ring caught on something', h: 'Control the bleeding; keep the flap or tissue clean and moist; refer to surgery.' },
      { t: 'Contusion', lay: 'bruise', d: 'Bleeding under intact skin after a blow. A larger collection of blood is a haematoma.', c: 'a kick, a fall, a sports injury', h: 'Rest, a cold pack wrapped in a cloth, elevation; check for deeper injury.' },
      { t: 'Bite', lay: 'bite', d: 'A wound from human or animal teeth — often a puncture wound or a laceration.', c: 'dogs, cats, people', h: 'Irrigate well, assess the infection risk, consider antibiotics, tetanus and (abroad) rabies.' },
      { t: 'Burn', lay: 'burn, scald', d: 'Damage to the skin and tissue from heat, chemicals, electricity or radiation. A scald is a burn from hot liquid.', c: 'hot water, fire, hot surfaces, chemicals', h: 'Cool under running water for 20 minutes, remove jewellery, cover loosely with cling film.' }
    ],
    classes: [
      { k: 'depth', t: 'Burn depth', cols: ['Depth', 'Layers damaged', 'Looks like', 'Pain', 'Healing'], rows: [
        ['Superficial (first-degree)', 'epidermis only', 'red and dry, no blisters', 'painful', 'about a week, no scar'],
        ['Superficial partial-thickness', 'epidermis and upper dermis', 'red, moist, blisters; turns white when pressed', 'very painful', '1–3 weeks, little or no scar'],
        ['Deep partial-thickness', 'epidermis and deep dermis', 'blotchy red or white; may blister', 'less painful, feels pressure', 'more than 3 weeks, often scars; may need a graft'],
        ['Full-thickness (third-degree)', 'all layers of skin, sometimes deeper', 'white, leathery or charred', 'often painless — nerves are destroyed', 'does not heal by itself; needs surgery']
      ] },
      { k: 'contam', t: 'Contamination (surgical wounds)', cols: ['Class', 'Name', 'Meaning', 'Example'], rows: [
        ['I', 'Clean', 'no infection; the respiratory, digestive and urinary tracts are not opened', 'hernia repair'],
        ['II', 'Clean-contaminated', 'these tracts are opened in a controlled way', 'removal of the gallbladder'],
        ['III', 'Contaminated', 'fresh accidental wounds, a major break in sterile technique, spillage from the bowel', 'a fresh open fracture'],
        ['IV', 'Dirty-infected', 'old wounds with dead tissue, existing infection or a perforated organ', 'a burst appendix with pus']
      ] },
      { k: 'heal', t: 'Healing (intention)', cols: ['Type', 'What happens', 'Typical wounds'], rows: [
        ['Primary intention', 'the edges are brought together with sutures, staples, glue or strips; heals fast with a thin scar', 'surgical incisions, clean cuts'],
        ['Secondary intention', 'the wound is left open and fills with granulation tissue from the bottom up; slower, with a larger scar', 'large abrasions, ulcers, infected wounds'],
        ['Tertiary intention (delayed primary closure)', 'the wound is left open for a few days to clean it or treat infection, then closed', 'contaminated wounds, some bites']
      ] },
      { k: 'ulcer', t: 'Pressure ulcers', cols: ['Category', 'What you see'], rows: [
        ['Category 1', 'intact skin with a red area that does not turn white when you press it'],
        ['Category 2', 'partial-thickness skin loss: a shallow open wound or a blister'],
        ['Category 3', 'full-thickness skin loss; fat may be visible, but not bone, tendon or muscle'],
        ['Category 4', 'full-thickness tissue loss with exposed bone, tendon or muscle'],
        ['Unstageable', 'the base is covered with slough or eschar, so the depth cannot be seen']
      ], foot: 'Other chronic wounds: venous leg ulcers, arterial ulcers and diabetic foot ulcers.' }
    ],
    steps: [
      'Wash your hands and put on gloves.',
      'Apply firm, direct pressure with a clean pad and raise the injured part.',
      'When the bleeding stops, irrigate the wound with clean water or saline.',
      'Check for foreign bodies and for nerve and tendon damage.',
      'Close the wound if needed: adhesive strips, glue or sutures.',
      'Cover it with a sterile dressing.',
      'Check tetanus status and explain the signs of infection.'
    ],
    nines: [
      { k: 'head', t: 'Head and neck', p: 9 }, { k: 'arm-r', t: 'Right arm', p: 9 }, { k: 'arm-l', t: 'Left arm', p: 9 },
      { k: 'trunk', t: 'Front of the trunk (chest and abdomen)', p: 18 }, { k: 'back', t: 'Back of the trunk', p: 18 },
      { k: 'leg-r', t: 'Right leg', p: 18 }, { k: 'leg-l', t: 'Left leg', p: 18 }, { k: 'perineum', t: 'Genital area (perineum)', p: 1 }
    ],
    describe: {
      type: [['laceration', 'a cut'], ['abrasion', 'a graze'], ['incised wound', 'a clean cut'], ['puncture wound', 'a small, deep wound'], ['avulsion', 'a wound where the skin has been torn away'], ['burn', 'a burn'], ['pressure ulcer', 'a pressure sore'], ['surgical wound', 'the wound from your operation']],
      side: [['right', 'right'], ['left', 'left'], ['', '']],
      aspect: [['anterior', 'front'], ['posterior', 'back'], ['medial', 'inner side'], ['lateral', 'outer side'], ['', '']],
      site: [['forearm', 'forearm'], ['hand', 'hand'], ['upper arm', 'upper arm'], ['thigh', 'thigh'], ['knee', 'knee'], ['lower leg', 'lower leg'], ['heel', 'heel'], ['forehead', 'forehead'], ['scalp', 'scalp'], ['abdomen', 'tummy'], ['sacrum', 'lower back, just above the buttocks']],
      edges: [['regular', 'The edges are straight and clean.'], ['irregular', 'The edges are uneven.'], ['gaping', 'The edges are open and apart.'], ['well approximated', 'The edges are closed and lie neatly together.']],
      bed: [['red granulation tissue', 'There is new, healthy red tissue in the wound.'], ['yellow slough', 'There is some yellow tissue that needs cleaning.'], ['black necrotic tissue (eschar)', 'There is some black, dead tissue.'], ['pink epithelial tissue', 'New pink skin is growing over it.'], ['not visible', '']],
      exudate: [['no', 'It is dry.'], ['low serous', 'There is a little clear fluid.'], ['moderate serous', 'There is quite a lot of clear fluid.'], ['serosanguineous', 'The fluid is slightly bloody.'], ['purulent', 'There is pus, which can be a sign of infection.']],
      skin: [['intact and healthy', 'The skin around it looks healthy.'], ['erythema', 'The skin around it is red.'], ['oedema', 'The skin around it is swollen.'], ['maceration', 'The skin around it is white and soft because it has been too wet.'], ['warm to the touch', 'The skin around it feels warm.']]
    }
  },

  facts: [
    { t: 'Anatomy', h: 'Born with about 300 bones', f: 'A newborn baby has around 270–300 bones and bony parts. Many of them fuse as the child grows, so an adult skeleton has 206.' },
    { t: 'Anatomy', h: 'The longest bone', f: 'The femur (thigh bone) is the longest and strongest bone in the body — about a quarter of a person’s height.' },
    { t: 'Anatomy', h: 'The smallest bone', f: 'The stapes, in the middle ear, is about three millimetres long. It passes sound vibrations to the inner ear.' },
    { t: 'Anatomy', h: 'Your largest organ', f: 'The skin is the body’s largest organ. In an adult it covers about 1.5 to 2 square metres.' },
    { t: 'Anatomy', h: '100,000 beats a day', f: 'At rest, the heart beats about 60–100 times a minute — roughly 100,000 times a day.' },
    { t: 'Anatomy', h: 'A liver that grows back', f: 'The liver can regenerate. After part of it is removed, the rest can grow back to almost its full size within a few months — which makes living liver donation possible.' },
    { t: 'Anatomy', h: 'No blood vessels in the cornea', f: 'The cornea, the clear front of the eye, has no blood vessels. It gets most of its oxygen directly from the air.' },
    { t: 'Anatomy', h: 'Six metres of small bowel', f: 'The small intestine is around six metres long, but it fits in the abdomen because it is folded into loops.' },
    { t: 'Wounds', h: 'Four phases of healing', f: 'Wounds heal in four overlapping phases: haemostasis, inflammation, proliferation and remodelling. Remodelling can go on for a year or more.' },
    { t: 'Wounds', h: 'Scars are weaker', f: 'Even after full healing, scar tissue reaches only about 80% of the strength of normal skin.' },
    { t: 'Wounds', h: 'Moist is better', f: 'In 1962, George Winter showed that wounds covered with a film dressing healed much faster than wounds left to dry. Modern dressings keep wounds slightly moist.' },
    { t: 'Wounds', h: '20 minutes of cool water', f: 'The best first aid for a burn is cool running water for 20 minutes. It still helps if it starts up to three hours after the injury. Don’t use ice.' },
    { t: 'Wounds', h: 'Tetanus lives in soil', f: 'The bacterium that causes tetanus, Clostridium tetani, lives in soil and dust. That is why deep or dirty wounds need a check of the patient’s vaccinations.' },
    { t: 'Wounds', h: 'Honey on wounds', f: 'Honey was used on wounds in ancient Egypt. Today, sterile medical-grade honey is still used in some modern dressings.' },
    { t: 'Wounds', h: 'Maggots that clean wounds', f: 'Sterile fly larvae (maggots) are sometimes used to clean chronic wounds. They eat dead tissue and leave most healthy tissue alone.' },
    { t: 'Wounds', h: 'The face heals fast', f: 'Cuts on the face and scalp heal quickly and rarely get infected, because these areas have a very rich blood supply. The same blood supply makes them bleed a lot.' },
    { t: 'Wounds', h: 'Pressure ulcers start fast', f: 'In a person who cannot move, a pressure ulcer can start to form within a few hours. Regular changes of position are the main way to prevent them.' },
    { t: 'History', h: 'Antiseptic surgery', f: 'In the 1860s, the British surgeon Joseph Lister began cleaning wounds and instruments with carbolic acid. Deaths from infection after surgery fell sharply.' },
    { t: 'History', h: 'Wash your hands', f: 'In 1847, Ignaz Semmelweis showed that when doctors washed their hands with a chlorine solution, far fewer mothers died of infection after childbirth.' },
    { t: 'History', h: 'Nursing and statistics', f: 'Florence Nightingale used diagrams to show that, in the Crimean War, more soldiers died from preventable diseases than from their wounds.' },
    { t: 'Words', h: 'A little mouse', f: 'The word muscle comes from Latin musculus, “little mouse” — perhaps because a moving muscle looks like a mouse under the skin.' },
    { t: 'Words', h: 'A little key', f: 'Clavicle comes from Latin clavicula, “little key”, probably because of its shape.' },
    { t: 'Words', h: 'A flute in your leg', f: 'In Latin, tibia also meant a flute or pipe — early flutes were sometimes made from animal shin bones.' },
    { t: 'Words', h: 'Words for stitching', f: 'Suture comes from Latin suere, “to sew”. In everyday English, patients usually say stitches.' },
    { t: 'Words', h: 'Stopping the blood', f: 'Haemostasis means “stopping blood”: Greek haima, blood, and stasis, standing still. Many blood words start with haem-: haemoglobin, haemorrhage, haematoma.' }
  ]
};
