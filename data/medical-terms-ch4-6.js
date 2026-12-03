(() => {
  'use strict';

  const respiratory = '4 Respiratory System C27 2026.ppt';
  const combined = '5 and 6 Urinary and Reproductive Systems C27 2026.pptx';
  const cite = (deck, slides) => `${deck} · slide ${slides}`;
  function chapter(id, unit, title, summary, deck, notes, questions) {
    return {
      id, course: 'Medical Terms', unit, title, summary, source: deck,
      lesson: notes.map(([slides, head, text]) => ({head, text, source: cite(deck, slides)})),
      items: questions.map(([key, slide, q, a, wrong, why]) => ({
        id: `${id}-${key}`, q, a, wrong, why, source: cite(deck, slide)
      })),
      numerics: [], visuals: []
    };
  }

  window.RAD145_DATA.modules.push(
    chapter('med-c4-respiratory', 'Chapter 4 · Respiratory System', 'Respiratory System',
      'Airflow, gas exchange, respiratory word parts, and diagnostic terminology.', respiratory,
      [
        ['2–3', 'Airflow and gas exchange', 'Air passes through the pharynx, larynx and trachea toward the bronchi. The bronchi branch in the lungs. Oxygen and carbon dioxide are exchanged across the alveolar walls.'],
        ['4, 7, 12, 14–15, 20–23', 'Read the word parts', 'Capn/o points to carbon dioxide, ox/o to oxygen, pulmon/o to lung, and thorac/o to chest. Compare -pnea (breathing), -scope (viewing instrument), -scopy (visual examination), and -centesis (puncture to withdraw fluid).'],
        ['26–28', 'Terms built from word parts', 'Dyspnea means difficult breathing, and apnea means absence of breathing. Contrast pneumonectomy (lung removal) with tracheostomy (creation of an opening into the trachea).'],
        ['30–41, 46, 50, 55–62', 'Clinical terms and procedures', 'The lecture introduces asthma, COPD, emphysema, sputum, and tuberculosis. CXR and chest CT are imaging terms. V/Q compares ventilation with perfusion. Bronchoscopy, laryngoscopy, mediastinoscopy, lung biopsy, and thoracentesis describe different examinations or procedures.']
      ],
      [
        ['gas-exchange', 2, 'Where does gas exchange occur in the lungs?', 'Alveoli', ['Trachea','Main bronchi','Larynx'], 'Alveolar walls are the interface for oxygen and carbon dioxide exchange.'],
        ['windpipe', 2, 'Which structure carries air from the larynx toward the main bronchi?', 'Trachea', ['Pharynx','Esophagus','Nasal cavity'], 'The trachea is the windpipe leading to the main bronchi.'],
        ['speech', 3, 'Which respiratory function directly supports speaking?', 'Providing airflow for speech', ['Exchanging gases across alveolar walls','Warming inhaled air','Supporting the sense of smell'], 'Airflow supplies the air used to produce voice.'],
        ['carbon-dioxide', 7, 'Which gas does capn/o refer to?', 'Carbon dioxide', ['Oxygen','Nitrogen','Carbon monoxide'], 'Capn/o identifies carbon dioxide in respiratory terms.'],
        ['pulmon', 15, 'What structure does pulmon/o denote?', 'Lung', ['Larynx','Trachea','Pharynx'], 'Pulmon/o is the combining form for lung.'],
        ['puncture', 22, 'Which suffix denotes a puncture to remove fluid?', '-centesis', ['-ectomy','-scopy','-meter'], 'The suffix identifies the action of puncturing to withdraw fluid.'],
        ['scope', 23, 'Which suffix identifies a viewing instrument?', '-scope', ['-scopy','-stomy','-thorax'], '-scope names the instrument and -scopy names the examination.'],
        ['low-oxygen', 26, 'Which term names a low-oxygen condition?', 'Hypoxia', ['Hyperoxia','Hypercapnia','Hypocapnia'], 'Hypo- indicates low and ox refers to oxygen.'],
        ['dyspnea', 27, 'Which term describes difficult breathing?', 'Dyspnea', ['Apnea','Hyperpnea','Hypoxia'], 'Dys- describes difficulty and -pnea refers to breathing.'],
        ['lung-removal', 27, 'Which term means surgical removal of a lung?', 'Pneumonectomy', ['Thoracotomy','Tracheostomy','Laryngectomy'], 'Pneumon- refers to lung and -ectomy indicates removal.'],
        ['airway-opening', 28, 'Which procedure creates a tracheal opening to maintain an airway?', 'Tracheostomy', ['Thoracentesis','Laryngoscopy','Pneumonectomy'], 'Tracheo- identifies the trachea and -stomy identifies an opening.'],
        ['cxr', 32, 'What does CXR denote in this lecture?', 'Chest radiograph', ['Chest computed tomography','Chest magnetic resonance angiography','Ventilation-perfusion scan'], 'CXR is shorthand for a chest X-ray.'],
        ['pulmonary-embolism', 50, 'What does PE stand for on the slide about pulmonary emboli?', 'Pulmonary embolism', ['Pulmonary edema','Pleural effusion','Pulmonary emphysema'], 'The slide applies PE to emboli in the pulmonary circulation.'],
        ['vq', 55, 'What does the Q in a V/Q scan represent?', 'Perfusion', ['Ventilation','Diffusion','Oxygenation'], 'Q identifies blood flow, while V identifies ventilation.'],
        ['bronchoscopy', 56, 'Which procedure visually examines the bronchi?', 'Bronchoscopy', ['Laryngoscopy','Mediastinoscopy','Thoracentesis'], 'Broncho- identifies the bronchi and -scopy means visual examination.'],
        ['thoracentesis', 62, 'Which term describes puncture to withdraw fluid from the chest?', 'Thoracentesis', ['Thoracotomy','Tracheostomy','Bronchoscopy'], 'Thorac- identifies the chest and -centesis denotes puncture to remove fluid.']
      ]),
    chapter('med-c5-urinary', 'Chapter 5 · Urinary System', 'Urinary System',
      'Urinary anatomy, terminology, pathology, and procedures.', combined,
      [
        ['2–6, 18–19', 'Urinary organs and urine flow', 'The nephron is the functional unit of the kidney. Ureters carry urine from kidneys to bladder. The urethra carries urine from the bladder to the outside. The urinary system contributes to waste removal and fluid, electrolyte, and blood pressure regulation.'],
        ['7–20', 'Locate the structure in the word', 'Nephr/o and ren/o refer to kidney, pyel/o to renal pelvis, and cyst/o to bladder in this context. Compare ureter/o with urethr/o. Lith/o means stone and -tripsy denotes crushing.'],
        ['21–28', 'Decode urinary terms', 'Anuria means absence of urine. Cystolithiasis names stones in the bladder and ureterolithiasis names a stone in the ureter. UA means urinalysis and UTI means urinary tract infection.'],
        ['57–64, 78–97, 106–113', 'Later urinary pathology', 'Distinguish nephrolithiasis from a ureteral stone by location. The case sequence also names interstitial nephritis, nephrotic syndrome, polycystic kidney disease, hydronephrosis, pyelonephritis, renal cell carcinoma, Wilms tumor, horseshoe kidney, and bladder cancer.'],
        ['114–128', 'Later urinary procedures', 'The sequence includes urinary bladder stoma, lithotripsy, kidney transplant, dialysis, peritoneal dialysis, retrograde pyelography, cystoscopy, and radiographic tomography. ESWL is extracorporeal shock wave lithotripsy.']
      ],
      [
        ['nephron', 6, 'What is the functional unit of the kidney?', 'Nephron', ['Ureter','Renal pelvis','Urinary meatus'], 'The nephron is the kidney’s functional unit.'],
        ['renal-pelvis', 15, 'What does pyel/o refer to?', 'Renal pelvis', ['Renal cortex','Urinary bladder','Urethra'], 'Pyel/o identifies the renal pelvis.'],
        ['urine-to-bladder', 18, 'Which structure delivers urine from a kidney to the bladder?', 'Ureter', ['Urethra','Renal artery','Renal vein'], 'A ureter connects a kidney to the bladder.'],
        ['urine-to-outside', 19, 'Which structure carries urine from the bladder to the outside?', 'Urethra', ['Ureter','Renal pelvis','Nephron'], 'The urethra is the outflow passage from the bladder.'],
        ['crushing', 20, 'Which suffix means surgical crushing?', '-tripsy', ['-pexy','-plasty','-rrhaphy'], '-tripsy denotes crushing, as in lithotripsy.'],
        ['anuria', 21, 'Which term means absence of urine?', 'Anuria', ['Nocturia','Ureterolithiasis','Cystolithiasis'], 'An- marks absence and -uria refers to a urine condition.'],
        ['bladder-stone', 23, 'Which term denotes a stone condition in the bladder?', 'Cystolithiasis', ['Ureterolithiasis','Nephrolithiasis','Hydronephrosis'], 'Cyst/o identifies the bladder and lith refers to a stone.'],
        ['kidney-suture', 24, 'Which term means surgical suturing of the kidney?', 'Nephrorrhaphy', ['Nephroplasty','Nephrostomy','Urethropexy'], 'Nephr/o refers to kidney and -rrhaphy means suturing.'],
        ['ureter-stone', 25, 'Which term specifically names a stone in the ureter?', 'Ureterolithiasis', ['Cystolithiasis','Nephrolithiasis','Hydronephrosis'], 'The root ureter/o identifies the stone’s location.'],
        ['ua', 28, 'What does UA mean in the urinary chapter?', 'Urinalysis', ['Urinary tract infection','Urography','Urethroscopy'], 'The abbreviation list defines UA as urinalysis.'],
        ['kidney-stone', 61, 'Which diagnosis denotes kidney stones?', 'Nephrolithiasis', ['Cystolithiasis','Ureterolithiasis','Glomerulonephritis'], 'Nephr/o identifies the kidney and lith identifies a stone.'],
        ['protein-loss', 83, 'Which syndrome does the urinary lecture associate with excessive urinary protein loss?', 'Nephrotic syndrome', ['Hydronephrosis','Horseshoe kidney','Nephrolithiasis'], 'The slide highlights excessive loss of protein in urine as a feature of nephrotic syndrome.'],
        ['wilms', 106, 'Which lecture example names a malignant kidney tumor occurring in childhood?', 'Wilms tumor', ['Bladder carcinoma','Polycystic kidney disease','Horseshoe kidney'], 'The slide identifies Wilms tumor as a childhood renal malignancy.'],
        ['eswl', 117, 'What does ESWL stand for?', 'Extracorporeal shock wave lithotripsy', ['Retrograde pyelography','Peritoneal dialysis','Radiographic tomography'], 'ESWL is the shock-wave stone-fragmentation procedure named in the lecture.'],
        ['dialysis', 121, 'Which treatment is specifically identified as using the peritoneal route?', 'Peritoneal dialysis', ['Kidney transplant','Retrograde pyelography','Cystoscopy'], 'Peritoneal dialysis is the distinct dialysis method named on this slide.'],
        ['bladder-exam', 123, 'Which procedure name denotes visual examination of the urinary bladder?', 'Cystoscopy', ['Urography','Lithotripsy','Nephrostomy'], 'Cyst/o refers to the bladder here and -scopy indicates visual examination.']
      ]),
    chapter('med-c6-reproductive', 'Chapter 6 · Reproductive System', 'Reproductive System',
      'Female and male reproductive anatomy, word parts, procedures, and abbreviations.', combined,
      [
        ['30–33', 'Structures and combining forms', 'The female slide lists ovaries, uterine tubes, uterus, endometrium, cervix, and vagina. The male slide lists testes, epididymis, vas deferens, seminal vesicles, and prostate. Oophor/o denotes ovary, salping/o denotes uterine tube here, orchid/o denotes testis, and prostat/o denotes prostate.'],
        ['34–38', 'Decode procedures and conditions', 'Compare -ptosis (downward displacement), -rrhexis (rupture), and -pexy (fixation). Hysterectomy removes the uterus. Mastitis denotes inflammation of the breast. Orchidectomy and orchidopexy distinguish testicular removal from fixation.'],
        ['39–40, 48, 50–54', 'Abbreviations', 'D&C is dilation and curettage, PID is pelvic inflammatory disease, and HSG is hysterosalpingogram. PSA means prostate-specific antigen, DRE means digital rectal examination, ED means erectile dysfunction, and TURP means transurethral resection of the prostate.'],
        ['42–49', 'Condition and examination names', 'The lecture includes endometriosis, fibroid tumor, Pap smear, colposcopy-related terminology, mammography, and sexually transmitted infections. The STI slide distinguishes bacterial examples from viral examples such as HPV.']
      ],
      [
        ['endometrium', 31, 'Which structure does endometri/o name?', 'Endometrium', ['Cervix','Ovary','Vagina'], 'Endometri/o is the combining form for the endometrium.'],
        ['salping', 31, 'What does salping/o name in this reproductive chapter?', 'Uterine tube', ['Ovary','Cervix','Vagina'], 'In reproductive terminology it refers to the fallopian or uterine tube.'],
        ['orchid', 33, 'What does orchid/o refer to?', 'Testis', ['Prostate','Scrotum','Vas deferens'], 'Orchid/o identifies the testis.'],
        ['rupture', 34, 'Which suffix means rupture?', '-rrhexis', ['-ptosis','-pexy','-rrhaphy'], '-rrhexis identifies rupture, while -rrhaphy means suturing.'],
        ['uterus-removal', 35, 'Which procedure removes the uterus?', 'Hysterectomy', ['Hysteropexy','Orchidectomy','Mammoplasty'], 'Hyster/o identifies the uterus and -ectomy indicates removal.'],
        ['hsg', 36, 'Which term names an X-ray image of the uterus and uterine tubes?', 'Hysterosalpingogram', ['Cystogram','Mammogram','Urogram'], 'Hyster/o identifies the uterus, salping/o the uterine tubes, and -gram the image.'],
        ['mastitis', 37, 'Which term denotes inflammation of the breast?', 'Mastitis', ['Mammoplasty','Oophoroma','Salpingocele'], 'Mast/o identifies the breast and -itis indicates inflammation.'],
        ['testis-fixation', 38, 'Which procedure means surgical fixation of a testis?', 'Orchidopexy', ['Orchidectomy','Scrotoplasty','Vasectomy'], 'Orchid/o means testis and -pexy means surgical fixation.'],
        ['pid', 39, 'What does PID stand for?', 'Pelvic inflammatory disease', ['Prostate-specific antigen','Human papillomavirus','Benign prostatic hyperplasia'], 'PID is the abbreviation for pelvic inflammatory disease.'],
        ['turp', 39, 'What does TURP stand for?', 'Transurethral resection of the prostate', ['Dilation and curettage','Digital rectal examination','Prostate-specific antigen assay'], 'TURP names resection of the prostate through the urethra.'],
        ['dre', 40, 'What does DRE stand for?', 'Digital rectal examination', ['Dilation and curettage','Transurethral resection of the prostate','Prostate-specific antigen assay'], 'DRE names the digital rectal examination.'],
        ['dc', 41, 'Which procedure does D&C abbreviate?', 'Dilation and curettage', ['Hysterectomy','Colposcopy','Mammography'], 'The two letters identify dilation and curettage.'],
        ['fibroid', 43, 'Which term is paired with benign fibroid tumor in this lecture?', 'Myoma', ['Endometriosis','Mastitis','Colpoptosis'], 'The fibroid slide pairs the term with myoma and describes it as benign.'],
        ['sti-virus', 49, 'Which sexually transmitted agent on the slide is viral?', 'Human papillomavirus', ['Syphilis bacterium','Gonorrhea bacterium','Trichomonas parasite'], 'HPV is viral, unlike the bacterial and protozoan examples.'],
        ['psa', 51, 'What does PSA stand for?', 'Prostate-specific antigen', ['Pelvic inflammatory disease','Human papillomavirus','Benign prostatic hyperplasia'], 'PSA names the prostate-specific antigen.']
      ])
  );
})();
