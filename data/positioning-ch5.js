(() => {
  'use strict';

  function module(id, unit, title, summary, source, notes, questions) {
    return {
      id, course: 'Radiographic Positioning', unit: 'Chapter 5 · ' + unit,
      title, summary, source,
      lesson: notes.map(([head, slides, text]) => ({
        head, text, source: source + ', slides ' + slides
      })),
      items: questions.map(([key, slide, q, a, wrong, why]) => ({
        id: id + '-' + key, q, a, wrong, why, source: source + ', slide ' + slide
      })),
      numerics: [], visuals: []
    };
  }

  window.RAD145_DATA.modules.push(
    module('pos-c5-ident', 'Image Identification', 'Basics of Image Identification',
      'Identify projection, position or method, and primary anatomy.', 'Basics of Image Identification.pptx',
      [
        ['What to name', '1–2', 'Identify the projection, position, or method and the primary anatomy. The first example is a PA hand.'],
        ['Lateral and oblique examples', '3–5', 'The lateral thumb example is mediolateral. The oblique hand example uses external (lateral) rotation. The lateral forearm example is lateromedial.'],
        ['Named methods and other identifiers', '6–7', 'The Stecher example evaluates the wrist. The instructor notes that anatomy is often omitted when naming a method, with exceptions such as Lawrence. Include side or digit number when asked.'],
        ['AP versus PA recognition', '8–10', 'The final three slides are visual AP-versus-PA recognition exercises with side markers. Use the original lecture for the images. These slides do not print an answer key.']
      ],
      [
        ['pa-hand', 2, 'What is the name of the first illustrated projection?', 'PA hand', ['AP hand','PA wrist','AP forearm'], 'The example identifies the projection as PA and the anatomy as hand.'],
        ['thumb', 3, 'What is the beam direction in the illustrated lateral thumb?', 'Mediolateral', ['Lateromedial','Anteroposterior','Posteroanterior'], 'The slide identifies the lateral thumb as mediolateral.'],
        ['oblique', 4, 'Which rotation is named for the illustrated oblique hand?', 'External rotation', ['Internal rotation','Neutral rotation','No rotation'], 'The instructor labels this external or lateral rotation.'],
        ['forearm', 5, 'What is the beam direction in the illustrated lateral forearm?', 'Lateromedial', ['Mediolateral','Anteroposterior','Posteroanterior'], 'The slide identifies the lateral forearm as lateromedial.'],
        ['stecher', 6, 'What anatomy is named in the Stecher example?', 'Wrist', ['Thumb','Elbow','Shoulder'], 'The method is Stecher and the anatomy is wrist.']
      ]),
    module('pos-c5-l2', 'Lecture 2', 'Humerus and Shoulder Positioning',
      'AP and lateral humerus, trauma positioning, shoulder rotations, and Scapular Y.', 'Lecture 2 - Humerus and Shoulder Positioning.ppt',
      [
        ['AP Humerus', '2–3', '40-inch SID. IR: 14 × 17 LW/P. Upright, epicondyles parallel to the IR. Align IR, humerus and light field. Collimate 1 inch outside soft tissue and approximately 1 inch beyond the shoulder and elbow joints. CR at mid-humerus. Suspend respiration. Evaluate the entire humerus, greater tubercle and head in profile, both epicondyles in profile, and exposure.'],
        ['Lateral humerus (mediolateral)', '4–5', '40-inch SID and 14 × 17 LW/P IR aligned with the humerus. Upright with epicondyles perpendicular to IR. Collimate 1 inch past skin and approximately 1 inch past the shoulder and elbow. CR at mid-humerus. Suspend respiration. Evaluate the entire humerus, lesser tubercle in profile, superimposed epicondyles, and exposure.'],
        ['Lateral humerus (lateromedial)', '6–7', 'The alternate lateral also uses 40-inch SID, 14 × 17 LW/P IR aligned to humerus, and upright epicondyles perpendicular to IR. Collimate 1 inch past skin and approximately 1 inch past both joints. Center mid-humerus and suspend respiration. Evaluate the entire humerus, profiled lesser tubercle, superimposed epicondyles, and exposure.'],
        ['Transthoracic lateral humerus', '11–12', 'Trauma routine pairs AP neutral with transthoracic lateral. Use 40-inch SID, 14 × 17 LW/P IR aligned with the humerus, affected arm against IR, and unaffected arm raised above head. Upright or supine. The slide specifies an orthostatic breathing technique. Evaluate proximal and distal humerus, humeral head and glenoid, neutral rotation, and exposure.'],
        ['AP shoulder with external rotation', '14–15', '40-inch SID, 10 × 12 CW/L IR, upright with epicondyles parallel to IR. Align IR long axis to clavicle. The slide says “inferior angle of clavicle” for collimation, along with lateral and superior soft tissue and medial clavicle. Verify the questionable landmark with the instructor. CR 1 inch inferior to coracoid. Suspend respiration. Evaluate greater tubercle in lateral profile, scapulohumeral joint, proximal humerus, scapula, clavicle and exposure.'],
        ['AP shoulder with internal rotation', '16–17', '40-inch SID, 10 × 12 CW/L IR, upright with epicondyles perpendicular to IR. Align IR long axis to clavicle. Slide 16 repeats the questionable “inferior angle of clavicle” wording, with lateral and superior soft tissue and medial clavicle. CR 1 inch inferior to coracoid. Suspend respiration. Evaluate lesser tubercle in medial profile, scapulohumeral joint, proximal humerus, scapula, clavicle and exposure. Instructor caveat: slide 17 illustrates the lesser tubercle only. Its other anatomy is inaccurate.'],
        ['PA oblique shoulder (Scapular Y)', '18–20', '40-inch SID. IR: 10 × 12 LW/P. Upright with affected shoulder against IR and rotated 45–60° away from IR. Slide 18 names the AC joint and vertebral border and notes the book names the superior angle and AC. Align IR with humerus and scapula. Collimate full length and include lateral soft tissue. Suspend respiration. CR at proximal humerus, 2 inches (5 cm) below top of shoulder. Evaluate scapular body superimposed on end, acromion and coracoid in profile, humeral head and glenoid superimposed on the expected view, and exposure. Slide 20 also labels a dislocated example.']
      ],
      [
        ['ap-sid', 2, 'What SID does the lecture specify for AP humerus?', '40 inches', ['48 inches','60 inches','72 inches'], 'Slide 2 specifies 40 inches.'],
        ['ap-joints', 2, 'Which joints must be included for AP humerus?', 'Shoulder and elbow', ['Elbow and wrist','Shoulder and wrist','Shoulder only'], 'The collimation instructions include both ends of the humerus.'],
        ['ap-center', 2, 'Where is the CR centered for AP humerus?', 'Mid-humerus', ['Humeral head','Distal epicondyles','Coracoid process'], 'The slide specifies mid-humerus centering.'],
        ['lateral-criteria', 5, 'How should the epicondyles appear on the mediolateral humerus image?', 'Superimposed', ['Both in profile','Partially separated','Excluded from the field'], 'Superimposed epicondyles are a lateral criterion.'],
        ['alternate', 6, 'Which alternate lateral is identified in the routine box?', 'Lateromedial', ['Mediolateral','Transthoracic','Recumbent rotational'], 'The box adds lateromedial as the alternate.'],
        ['trauma-arm', 11, 'Where is the unaffected arm placed for the transthoracic lateral?', 'Raised above the head', ['Against the receptor','Across the abdomen','Alongside the torso'], 'The unaffected arm is elevated and the affected arm is against the IR.'],
        ['trauma-breathing', 11, 'What breathing instruction does the transthoracic lateral slide give?', 'Orthostatic breathing technique', ['Suspended breathing','Full inspiration hold','Full expiration hold'], 'The slide explicitly calls for a breathing technique.'],
        ['external', 15, 'Which tubercle should be profiled laterally for AP external rotation?', 'Greater tubercle', ['Lesser tubercle','Supraglenoid tubercle','Infraglenoid tubercle'], 'Greater tubercle lateral profile is the stated criterion.'],
        ['internal', 17, 'What is the limited teaching purpose of the internal-rotation example?', 'Show the lesser tubercle in profile', ['Show normal joint alignment','Demonstrate accurate overall anatomy','Demonstrate the greater tubercle laterally'], 'The instructor cautions that the other anatomy is inaccurate.'],
        ['y-center', 19, 'Where does the lecture center the CR for Scapular Y?', 'Proximal humerus, 2 inches below top of shoulder', ['At the AC joint','Mid-humerus','Mid-vertebral scapular border'], 'Slide 19 gives the continuation centering instruction.']
      ]),
    module('pos-c5-l3', 'Lecture 3', 'Shoulder Positioning',
      'Grashey, AP neutral rotation, and the inferosuperior axial Lawrence method.', 'Lecture 3 - Shoulder Positioning.ppt',
      [
        ['AP Oblique Grashey (“True AP shoulder”)', '2–4', '40-inch SID, 10 × 12 CW/L IR. Upright with affected shoulder against IR, rotate 35–45° toward the affected side, arm neutral. The next slide’s diagram labels 30–45°; confirm which range the instructor expects. Include upper and lateral soft tissue. CR 2 inches inferior and medial to the superolateral shoulder border. Posterior oblique demonstrates profiled glenoid cavity, centered scapulohumeral joint, and optimal exposure.'],
        ['AP shoulder with neutral rotation', '5–6', '40-inch SID, 10 × 12 CW/L aligned with clavicle. Upright, epicondyles 45° to IR. Include inferior angle of scapula, lateral and superior soft tissue, and medial clavicle. CR 1 inch inferior to coracoid. Suspend respiration. Greater tubercle and humeral head are in partial profile, lesser tubercle anterior but not in profile. Slide 6 repeats an image-accuracy caveat about the lesser tubercle that does not align with its neutral-rotation criteria. Follow the written criteria for this review and confirm the example with the instructor.'],
        ['Inferosuperior Axial Shoulder (Lawrence)', '8–9', '40-inch SID, 10 × 12 CW/L. Supine with torso elevated at least 2 inches. Turn and tilt head away. Abduct affected arm 90°, externally rotate palm up if possible, and support distal arm. Align IR long axis with humerus. CR 25–30° medially to axilla. Evaluate anterior profile of lesser tubercle, humeral head and glenoid fossa in profile, and exposure.']
      ],
      [
        ['grashey-rotation', 2, 'How much rotation toward the affected side does this lecture specify for Grashey?', '35–45°', ['15–20°','25–30°','50–60°'], 'The positioning slide specifies 35–45° toward the affected side.'],
        ['grashey-criteria', 4, 'Which cavity should be in profile on the Grashey image?', 'Glenoid cavity', ['Olecranon fossa','Coronoid fossa','Radial fossa'], 'The posterior oblique criteria call for a profiled glenoid cavity.'],
        ['neutral', 5, 'What epicondylar angle to the IR is stated for AP neutral shoulder?', '45°', ['0°','15°','90°'], 'The lecture specifies 45° for neutral rotation.'],
        ['neutral-profile', 6, 'How does the written neutral-rotation criterion describe the greater tubercle?', 'In partial profile', ['In full medial profile','Completely excluded','Fully superimposed on the glenoid'], 'The written slide label describes partial profile.'],
        ['lawrence-cr', 8, 'What CR angulation is specified for inferosuperior axial Lawrence?', '25–30° medially', ['25–30° laterally','10–15° caudad','45° cephalad'], 'The slide directs the CR medially to the axilla.'],
        ['lawrence-arm', 8, 'What affected-arm abduction is specified for Lawrence?', '90°', ['30°','45°','60°'], 'The slide specifies 90° abduction and external rotation if possible.']
      ]),
    module('pos-c5-l4', 'Lecture 4', 'AC and Clavicle Positioning',
      'AC comparison views and AP versus AP axial clavicle.', 'Lecture 4 - AC and Clavicle Positioning.ppt',
      [
        ['AC joints with and without weights', '3–5, 7', 'Upright. The lecture distinguishes bilateral 72-inch SID, 14 × 17 landscape IR, and CR 1 inch above jugular notch from unilateral 40-inch SID, 10 × 12 portrait/landscape IR, and CR at joint. Collimate long and narrow to upper shoulder soft tissue and include the joint(s) and marker(s). For weighted images the continuation specifies centering 1 inch lower, hanging weights from arms, 8–10 lb average in the lecture example, marking weights, and placing the weight of interest on last and off first. The comparison instruction calls for both joints with and without weights. Evaluate both joints, no motion, exposure, correct markers and close collimation. Study-source description; follow facility and instructor guidance for actual cases.'],
        ['AP Clavicle', '9–11', '40-inch SID. Upright with affected clavicle centered to CR and IR, aligned to IR long axis. Collimate to include both AC and SC joints. AEC not recommended in the lecture. CR perpendicular to midclavicle. Evaluate entire clavicle, four-sided collimation and exposure.'],
        ['AP Axial Clavicle', '12–15', '40-inch SID. Upright with clavicle centered and long axis aligned to IR. Include AC and SC joints. Lecture does not recommend AEC. Slide 13 states “CR 15° to 30° to midclavicle” and notes the beam needs to pass from inferior to the clavicle. Evaluate entire clavicle, four-sided collimation, exposure and more clavicle above ribs. The comparison note calls for a 2–3 rib upward shift of the medial end.']
      ],
      [
        ['bilateral-sid', 5, 'What SID is listed for bilateral AC joints?', '72 inches', ['40 inches','48 inches','60 inches'], 'Slide 5 separates bilateral 72 inches from unilateral 40 inches.'],
        ['unilateral-ir', 5, 'What IR size is listed for unilateral AC joints?', '10 × 12 inches', ['8 × 10 inches','11 × 14 inches','14 × 17 inches'], 'The unilateral panel lists 10 × 12.'],
        ['weighted-center', 5, 'What centering adjustment is specified for the weighted AC image?', '1 inch lower', ['1 inch higher','2 inches lower','No adjustment'], 'The comparison continuation specifies 1 inch lower.'],
        ['marker', 7, 'Which marker detail is explicitly required in the AC comparison criteria?', 'Weights noted on the image', ['SID written on the image','IR size on the image','CR angle on the image'], 'Correct markers include whether weights were used.'],
        ['ap-cr', 10, 'What is the CR direction for AP clavicle?', 'Perpendicular to midclavicle', ['15–30° to midclavicle','Perpendicular to jugular notch','Perpendicular to coracoid'], 'The plain AP uses a perpendicular CR to midclavicle.'],
        ['axial', 14, 'What distinction should the AP axial clavicle image show?', 'More clavicle above the ribs', ['More clavicle below the ribs','Both epicondyles in profile','Lesser tubercle in profile'], 'The axial criterion is more clavicle projected above the ribs.']
      ]),
    module('pos-c5-l5', 'Lecture 5', 'Scapula Positioning',
      'AP scapula and lateral views for the body versus upper scapula.', 'Lecture 5 - Scapula.ppt',
      [
        ['AP scapula', '7–9', '40-inch SID, 10 × 12 LW/P aligned vertically to scapular long axis. Upright or supine, abduct arm 90° to flatten scapula and reduce bony thorax overlap. Collimate full IR. Breathing technique optional. CR to midscapula. Evaluate entire scapula, lateral border free of ribs and lungs, and exposure.'],
        ['Lateral scapula for Body', '10–11, 15', '40-inch SID, 10 × 12 LW/P aligned to scapula. Upright or recumbent, rotated 45–60° until AC joint and medial scapular border are perpendicular to IR. Abduct arm anteriorly and elevate it. Collimate full IR. CR to mid-vertebral border. Evaluate superimposed scapular borders, body free from ribs, and arm elevated.'],
        ['Lateral scapula for Acromion and Coracoid (joint)', '12–13', '40-inch SID, 10 × 12 LW/P aligned to scapula. Upright or recumbent, rotated 45–60° until AC joint and medial scapular border are perpendicular to IR. Abduct arm posteriorly with forearm on lower back. Collimate full IR. The continuation identifies the upper scapula target; the paired slides do not state a separate numerical CR angle or breathing instruction.']
      ],
      [
        ['ap-arm', 7, 'How is the arm positioned for AP scapula?', 'Abducted 90°', ['Abducted 45°','Adducted at the side','Forearm resting on lower back'], 'The 90° abduction reduces overlap with the bony thorax.'],
        ['ap-center', 8, 'Where is the CR placed for AP scapula?', 'Midscapula', ['Midclavicle','AC joint','Mid-humerus'], 'The continuation slide specifies midscapula.'],
        ['ap-criteria', 9, 'Which scapular border should be free of ribs and lungs on AP scapula?', 'Lateral border', ['Medial border','Superior border','Vertebral border'], 'The AP evaluation slide specifies the lateral border.'],
        ['body-arm', 10, 'What arm placement distinguishes the lateral scapular body setup?', 'Abducted anteriorly and elevated', ['Abducted posteriorly with forearm on lower back','Adducted at the side','Unaffected arm elevated above the head'], 'The body view uses anterior abduction and elevation.'],
        ['body-center', 11, 'What CR center is specified for the lateral scapular body?', 'Mid-vertebral border', ['Midclavicle','AC joint','Coracoid process'], 'The body continuation specifies mid-vertebral border.'],
        ['upper-arm', 12, 'Where does the forearm rest for the lateral acromion/coracoid view?', 'On the lower back', ['Across the forehead','On top of the shoulder','Against the anterior chest'], 'The arm is abducted posteriorly and the forearm rests on the lower back.'],
        ['body-criteria', 15, 'What relationship of the scapular borders is expected on the lateral body image?', 'Superimposed', ['Widely separated','Only the superior border visible','Both borders projected through ribs'], 'The source criterion is superimposed borders free of rib overlap.']
      ])
  );

  const visualRoot = 'assets/positioning/ch5/';
  const reviewModules = new Map(window.RAD145_DATA.modules.map(lesson => [lesson.id, lesson]));
  function addProof(moduleId, file, label) {
    reviewModules.get(moduleId).visuals.push({src: visualRoot + file, label, alt: label});
  }
  for (let slide = 2; slide <= 10; slide++) {
    addProof('pos-c5-ident', `image-identification-slide-${String(slide).padStart(2, '0')}.jpg`,
      `Review proof · Basics of Image Identification · slide ${slide}`);
  }
  const proofPairs = [
    ["ap-humerus","AP Humerus","2","2, 3",""],
    ["lateral-humerus-mediolateral","Lateral Humerus (Mediolateral)","2","4, 5",""],
    ["lateral-humerus-lateromedial","Lateral Humerus (Lateromedial)","2","6, 7",""],
    ["transthoracic-lateral-humerus","Transthoracic Lateral Humerus","2","11, 12",""],
    ["ap-shoulder-external","AP Shoulder — External Rotation","2","14, 15",""],
    ["ap-shoulder-internal","AP Shoulder — Internal Rotation","2","16, 17","Instructor: lesser tubercle only; other anatomy is inaccurate."],
    ["pa-oblique-shoulder-scap-y","PA Oblique Shoulder — Scapular Y","2","18, 19, 20","Radiograph is the dislocated example."],
    ["ap-oblique-grashey","AP Oblique Grashey — True AP Shoulder","3","2, 3, 4",""],
    ["ap-shoulder-neutral","AP Shoulder — Neutral Rotation","3","5, 6","Source slide repeats an image-accuracy caveat."],
    ["inferosuperior-axial-lawrence","Inferosuperior Axial Shoulder — Lawrence","3","8, 9","Technique proof mislabels the evaluation criteria."],
    ["ac-joints-weight-comparison","AC Joints — With and Without Weights","4","3, 4, 5, 7","Review original weight labels on both radiographs."],
    ["ap-clavicle","AP Clavicle","4","9, 10, 11",""],
    ["ap-axial-clavicle","AP Axial Clavicle","4","12, 13, 14, 15",""],
    ["ap-scapula","AP Scapula","5","7, 8, 9",""],
    ["lateral-scapula-body","Lateral Scapula — Body","5","10, 11, 15",""],
    ["lateral-scapula-upper","Lateral Scapula — Acromion and Coracoid","5","12, 13","Photo repeats the body-view setup; upper-view match is unconfirmed."]
  ];
  for (const [stem, title, lecture, slides, caution] of proofPairs) {
    const label = `Review proof · ${title} · Lecture ${lecture}, slides ${slides}`;
    addProof('pos-c5-l' + lecture, stem + '-01-technique.jpg', label + ' · Technique');
    addProof('pos-c5-l' + lecture, stem + '-02-examples.jpg',
      label + ' · Examples' + (caution ? ' · ' + caution : ''));
  }
})();
