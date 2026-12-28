/* NeoGlot · Medical English — reference data for the wound lab (B1, B2) and the picture dictionary (B1 and up).
   The courses themselves are in js/med/. Simplified for teaching English. Not clinical guidance. */
window.MED = {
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
  }
};
