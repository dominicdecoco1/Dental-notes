// Smart Notes clinical knowledge base.
// Short, paraphrased rules (not copied guideline text), each with its source.
// The note writer only gets the rules that match the appointment type (tpl)
// or words in the dictation (kw), so prompts stay small for the free tier.
// region: 'uk' = UK mode only, 'sg' = Singapore mode only, 'all' = both (only if the source is valid for both).
// Singapore rules must cite only Singapore or Singapore-endorsed sources (Brandon's rule, Dec 2026).
// Check sources yearly: guidance changes. Last reviewed Dec 2026.

const SURG = ['xla_simple','xla_surgical','third_molar','implant_place','implant_expose','implant_assess'];
const EXAM = ['recall','emergency'];

export const KB = [
 // ---------- Medical history safety (triggered by what is said) ----------
 {id:'anticoag', region:'uk', kw:/warfarin|apixaban|rivaroxaban|edoxaban|dabigatran|eliquis|xarelto|pradaxa|lixiana|anticoag|blood thinner|heparin|enoxaparin|dalteparin|tinzaparin|clopidogrel|ticagrelor|prasugrel|dipyridamole|antiplatelet|\baspirin/i,
  src:'SDCEP Anticoagulants & Antiplatelets 2nd ed (2022)',
  text:`Bleeding risk. Low risk (no change): infiltration LA, BPE, supragingival scale, supragingival restorations, impressions. Likely to bleed: IDB, 1-3 simple XLA, I&D, RSD, subgingival restorations, endo. Higher risk: complex/adjacent XLA, >3 XLA, flaps, implants, biopsy.
Warfarin: INR ideally within 24h (72h if stable); INR <4 treat without stopping; INR >=4 delay/refer.
DOAC, higher-risk procedure: apixaban/dabigatran miss morning dose; rivaroxaban/edoxaban delay morning dose until 4h after haemostasis. Low-risk: no change.
Antiplatelets (single or dual): don't stop; expect longer bleeding.
Never stop for: prosthetic metal valve, coronary stent, DVT/PE <3 months, cardioversion. Treat early in day, limit area, stage work, sutures + haemostatic packing, discharge only when haemostasis achieved.`},
 {id:'mronj', region:'uk', kw:/bisphosphonate|alendron|risedron|ibandron|zoledron|aclasta|zometa|fosamax|denosumab|prolia|xgeva|romosozumab|evenity|bevacizumab|sunitinib|antiresorptive|anti-resorptive|anti-angiogenic|osteoporosis|myeloma|bone metast|MRONJ|osteonecrosis/i,
  src:'SDCEP MRONJ guidance (extant 2024)',
  text:`MRONJ risk. Low: osteoporosis/non-malignant bone disease on oral or yearly/quarterly IV bisphosphonate <5y, or denosumab, and no systemic steroids. Higher: bisphosphonate >5y, any antiresorptive + systemic steroids, any antiresorptive/anti-angiogenic for cancer, previous MRONJ. Past bisphosphonate (any time) or denosumab in last 9 months counts as current.
Record drug, route, duration, indication, risk category. Prefer non-surgical options (e.g. RCT, retain roots) for higher risk. XLA can be done in primary care with MRONJ risk discussed and consented; no drug holiday, no routine antibiotic prophylaxis; review healing. Exposed bone >8 weeks = suspected MRONJ, refer.`},
 {id:'ie', region:'uk', kw:/endocarditis|prosthetic valve|valve replacement|heart valve|mechanical valve|TAVI|TAVR|congenital heart|cyanotic|ventricular assist|LVAD/i,
  src:'NICE CG64 (2016 "not routinely"); SDCEP Antibiotic Prophylaxis vs IE 2nd ed (Mar 2026)',
  text:`Infective endocarditis. High risk: previous IE, prosthetic/repaired valve, cyanotic CHD (untreated or shunt/conduit), VAD; septal/LAA closure devices only for first 6 months. Moderate risk (rheumatic/degenerative valve disease, bicuspid valve, pacemaker, HCM): no prophylaxis unless cardiology says so.
High risk + XLA/oral surgery/I&D/perio or endo surgery/implants: offer prophylaxis after discussion. Adult: amoxicillin 2g (or 3g sachet) PO 30-60 min pre-op; penicillin allergy: clarithromycin 500mg or azithromycin 500mg. Clindamycin no longer advised. Child: amoxicillin 50mg/kg (max 2g).
Record: discussion, benefits/risks, patient decision, drug and reason. Advise: see GP for fever/sweats/fatigue after dental Tx.`},
 {id:'radio', region:'uk', kw:/radiotherapy|radiation therapy|head and neck cancer|osteoradionecrosis|ORN/i,
  src:'SDCEP Oral Health Management of Patients at Risk of ORN (general principle)',
  text:`Head and neck radiotherapy: risk of osteoradionecrosis after XLA in irradiated field. Record dose field if known; avoid XLA where possible; refer to OMFS/restorative for XLA in irradiated jaw; high fluoride (5000ppm) and dry mouth management.`},
 {id:'allergy_pen', region:'uk', kw:/penicillin allerg|allergic to penicillin|allergy to penicillin|pen allerg/i,
  src:'SDCEP Drug Prescribing for Dentistry 3rd ed',
  text:`Penicillin allergy: no amoxicillin/phenoxymethylpenicillin/co-amoxiclav. Dental abscess alternative: metronidazole 400mg TDS 5/7 (avoid with warfarin). Severe/non-responding: clarithromycin 250mg BD 7/7 or clindamycin 150mg QDS 5/7.`},
 {id:'interact', region:'uk', kw:/metronidazole|flagyl|miconazole|daktarin|fluconazole|clarithromycin|erythromycin|statin|simvastatin|atorvastatin|ibuprofen|nsaid|naproxen|diclofenac|asthma|kidney|renal|ckd|pregnan|breastfeed|stomach ulcer|peptic|crohn|colitis|methotrexate|lithium/i,
  src:'SDCEP Drug Prescribing 3rd ed / cautions supplement; BNF',
  text:`Drug cautions: metronidazole: avoid with warfarin, no alcohol during and 48h after. Miconazole and fluconazole: avoid with warfarin or statins (miconazole gel too). Clarithromycin/erythromycin: avoid with warfarin or statins. NSAIDs: avoid/caution with anticoagulants, peptic ulcer/GI bleed, IBD, CKD, heart failure, NSAID-sensitive asthma, 3rd trimester pregnancy, methotrexate, lithium. Pregnancy: paracetamol preferred; amoxicillin/penicillin V OK; avoid tetracyclines, metronidazole high dose and NSAIDs late pregnancy.`},
 {id:'steroid', region:'uk', kw:/prednisolone|long.?term steroid|oral steroid|adrenal|addison/i,
  src:'General medical principle (BNF)',
  text:`Long-term systemic steroids: higher MRONJ category if on antiresorptives, delayed healing, infection risk, adrenal crisis risk (don't stop steroids; collapse = emergency). Topical steroid use may cause candidosis.`},
 {id:'diabetes', region:'uk', kw:/diabet|HbA1c|insulin|metformin/i,
  src:'BSP/EFP perio grading; implant risk assessment',
  text:`Diabetes: record control (HbA1c if known). Poor control raises perio grade and implant/healing risk; hypo risk: treat after a meal, glucose available (conscious: oral glucose 10-20g; unconscious: glucagon 1mg IM).`},

 // ---------- Prescriptions ----------
 {id:'abx', region:'uk', tpl:['emergency','review','postop_review'], kw:/antibiotic|amoxicillin|amoxil|penicillin|metronidazole|clindamycin|abscess|cellulitis|swelling|pericoronitis|necrotising|ANUG|sinusitis/i,
  src:'SDCEP Drug Prescribing for Dentistry 3rd ed (2016, updated 2021) and sdcepdentalprescribing.nhs.scot',
  text:`Antibiotics only for spreading infection or systemic signs (fever, malaise, lymphadenopathy, trismus, facial swelling) or when drainage isn't possible; local measures first (drain, extirpate, XLA). Not for irreversible pulpitis, dry socket or as a substitute for treatment. Review at day 3.
Adult regimens: phenoxymethylpenicillin 500mg QDS 5/7 (severe: 1g QDS). Amoxicillin 500mg TDS 5/7 (15 caps; severe: 1g TDS). Penicillin allergy: metronidazole 400mg TDS 5/7. Pericoronitis/necrotising gingivitis (if systemic): metronidazole 400mg TDS 3/7. Severe/non-responding: clindamycin 150mg QDS 5/7 or clarithromycin 250mg BD 7/7. Refer urgently if airway/eye threatened, trismus severe, or rapidly spreading.
Child amoxicillin: 6-11 months 125mg TDS; 1-4y 250mg TDS; 5-17y 500mg TDS.`},
 {id:'analgesia', region:'uk', tpl:['emergency','xla_simple','xla_surgical','third_molar','implant_place','postop_review'], kw:/ibuprofen|paracetamol|co-codamol|codeine|painkiller|analgesi|nurofen|panadol/i,
  src:'SDCEP Drug Prescribing 3rd ed; FDS lower third molar guideline 2021',
  text:`Analgesia (adult): ibuprofen 400mg QDS after food (max 2.4g/day) and/or paracetamol 1g QDS (max 4g/day); combined ibuprofen 400mg + paracetamol 1g is most effective after XLA. Diclofenac 50mg TDS (max 150mg). Aspirin not after XLA/surgery. No co-codamol with paracetamol. Codeine-based not recommended for dental pain.`},
 {id:'antifungal', region:'uk', tpl:['denture_review','denture_5'], kw:/candid|thrush|denture stomatitis|angular chei|fungal|nystatin|miconazole|fluconazole/i,
  src:'SDCEP Drug Prescribing 3rd ed',
  text:`Candidosis/denture stomatitis: denture hygiene, leave out at night, then if needed: fluconazole 50mg OD 7/7 (up to 14), or miconazole 20mg/g gel pea-size QDS after food (continue 7 days after healing), or nystatin 100,000 units/ml 1ml QDS 7/7. Azoles: not with warfarin/statins. Angular cheilitis: miconazole 2% cream BD (continue 10 days after healing) or sodium fusidate 2% ointment QDS max 10 days.`},
 {id:'antiviral', region:'uk', kw:/herpe|cold sore|aciclovir|gingivostomatitis|shingles|zoster/i,
  src:'SDCEP Drug Prescribing 3rd ed',
  text:`Herpes: supportive care (fluids, analgesia, chlorhexidine 0.2% 10ml BD). Aciclovir 200mg 5x daily 5/7 if severe/immunocompromised. Herpes labialis: aciclovir 5% cream 5x daily 5/7.`},

 // ---------- Exams, recall, prevention ----------
 {id:'recall_int', region:'uk', tpl:['recall'], kw:/recall|recare|check-?up/i,
  src:'NICE CG19 Dental recall (2004); SDCEP Oral Health Assessment & Review',
  text:`Recall interval set by risk, reviewed each visit. Adults: 3-24 months (3,6,9,12,15,18,21,24). Under 18: 3-12 months. Minimum 3 months for routine recall. New low-risk patient: start conservatively, extend gradually. High risk = short interval; record the reason (caries, perio, cancer risk).`},
 {id:'bpe', region:'uk', tpl:['recall','review'], kw:/BPE|pocket|perio|bleeding gums|gum disease/i,
  src:'BSP BPE guidelines 2019; BSP 2017 classification; SDCEP Prevention & Treatment of Periodontal Diseases (2014)',
  text:`BPE: 0 none; 1 OHI; 2 OHI + remove calculus/plaque-retentive factors; 3 as 2 + 6PPC of that sextant after initial therapy; 4 as 3 + full mouth 6PPC before and after therapy, consider referral; * furcation, examine and consider referral. Radiographs for 3/4 sextants. Under 18: simplified BPE (index teeth 16,11,26,36,31,46), codes 0-2 from age 7, full codes 12-17. Diagnosis (BSP 2017): Periodontitis Stage I-IV (bone loss % of root at worst site), Grade A/B/C (% bone loss / age; smoking/diabetes), stable/in remission/unstable.`},
 {id:'radiographs', region:'uk', tpl:['recall','emergency','third_molar','implant_assess'], kw:/radiograph|x-?ray|bitewing|\bBWs?\b|\bPA\b|OPG|OPT|CBCT/i,
  src:'FGDP(UK) Selection Criteria for Dental Radiography 3rd ed (2018)',
  text:`Every radiograph needs a recorded justification, grade (A acceptable / N not acceptable) and report. Bitewing intervals: high caries risk 6 months (adult and child); moderate 12 months; low risk adults 24 months, children 12-18 months (primary) or 24 months (permanent). OPG not for routine screening. CBCT only if conventional imaging is insufficient and it will change management.`},
 {id:'cancer', region:'uk', tpl:['recall','emergency','review','denture_review'], kw:/ulcer|lump|white patch|red patch|leukoplakia|erythroplakia|lesion|biopsy|smok|alcohol|betel|paan|areca/i,
  src:'NICE NG12 Suspected cancer (UK); general oral medicine principle',
  text:`Oral cancer red flags: unexplained ulcer >3 weeks, lump on lip/in mouth, red or red-white patch (erythroplakia/erythroleukoplakia), unexplained neck lump, unexplained tooth mobility not due to perio. Record site, size, duration, appearance, cause removed? Review traumatic ulcer in 2-3 weeks; if not healed, urgent suspected-cancer referral (UK: 2-week-wait; Singapore: urgent referral to hospital oral medicine/OMFS, e.g. NDCS or NUCOHS). Risk: smoking, alcohol, betel/areca/paan, HPV. Give smoking/alcohol advice.`},
 {id:'fluoride', region:'uk', tpl:['recall'], kw:/fluoride|duraphat|varnish|2800|5000|caries risk|high caries/i,
  src:'Delivering Better Oral Health v4 (OHID 2021); SDCEP Caries in Children 2nd ed',
  text:`Fluoride (DBOH): all children from 3y fluoride varnish 22,600ppm 2x/year (2+ if high risk). Toothpaste: under 3y smear 1000ppm; 3-6y pea-size 1000-1500ppm; 7+ and adults 1350-1500ppm, spit don't rinse. High risk: 2800ppm from 10y, 5000ppm from 16y (prescription); adults high risk varnish 2x/year. Diet: limit sugar frequency to mealtimes.`},

 // ---------- Surgery ----------
 {id:'tm_nice', region:'uk', tpl:['third_molar','xla_surgical'], kw:/wisdom|third molar|pericoronitis|coronectomy/i,
  src:'NICE TA1 Wisdom teeth (2000, still current; 2024 review discontinued); FDS/BAOMS lower third molar guideline (2021)',
  text:`NICE TA1: no prophylactic removal of disease-free 8s. Remove only with pathology: unrestorable caries, untreatable pulpal/periapical disease, cellulitis/abscess/osteomyelitis, resorption of 8 or 7, fracture, follicle cyst/tumour, in field of jaw/tumour surgery, 2nd+ episode of pericoronitis (or one severe episode). Plaque alone or a first mild pericoronitis is not an indication.
FDS 2021: partially erupted mesioangular/horizontal 8 (30-90 degrees) has high risk of distal caries in 7, consider earlier removal. Asymptomatic disease-free 8s: active monitoring (clinical review, radiograph only if indicated). Record the indication.`},
 {id:'tm_consent', region:'uk', tpl:['third_molar','xla_surgical'], kw:/wisdom|third molar|lower eight|coronectomy|ID canal|IAN/i,
  src:'FDS/BAOMS lower third molar guideline (2021); OS teaching notes',
  text:`Lower 8 consent: pain, swelling, bleeding, infection, dry socket (~5% routine, up to ~30% surgical), trismus, bruising, damage to adjacent teeth/restorations, altered sensation lip/chin (IAN) and tongue (lingual), temporary or permanent (permanent roughly <1%), rare jaw fracture. Upper 8: OAC, tuberosity fracture, root in sinus. Alternatives: leave + monitor, coronectomy.
OPG signs of IAN proximity: darkening of root, interruption of canal white lines, canal diversion/narrowing, root deflection. CBCT only if it changes management. Coronectomy: for 8 close to IAN; not if non-vital, caries to pulp, mobile, apical infection, immunocompromised or radiotherapy.
Adjuncts: chlorhexidine pre-op rinse reduces dry socket; dexamethasone 4-8mg pre-op reduces swelling/trismus. Routine antibiotics not advised (about 12 treated to prevent 1 infection).`},
 {id:'xla_core', region:'uk', tpl:['xla_simple','xla_surgical','implant_place','third_molar'],
  src:'SDCEP Anticoagulants (haemostasis); general OS standards',
  text:`Before XLA/surgery the record should show: MH incl. anticoagulants/antiplatelets, antiresorptives, IE risk, allergies; valid consent with risks and alternatives; LA (drug, cartridges, technique, batch); procedure detail (elevators/forceps, sectioning, flap, bone removal, sutures, haemostasis achieved); POIG verbal + written; analgesia advice; emergency contact.`},
 {id:'postop', region:'uk', tpl:['postop_review','review','xla_simple','xla_surgical'], kw:/dry socket|alveolar osteitis|bleeding|numb|altered sensation|paraesthesia|oro-?antral|OAC/i,
  src:'FDS 2021; SDCEP Drug Prescribing (dry socket: no antibiotics)',
  text:`Dry socket: severe pain day 2-4, empty socket. Irrigate saline, LA, antiseptic dressing (e.g. Alvogyl), analgesia; no antibiotics; review. Post-op bleeding: pressure 20 min, LA with adrenaline, haemostat (oxidised cellulose), sutures. Altered sensation: map and record area, time since surgery; IAN/lingual injury not improving by ~3 months, refer. OAC: small may heal, advise no nose blowing; larger/persistent refer for closure.`},
 {id:'implant', region:'uk', tpl:['implant_assess','implant_place'],
  src:'Implant course notes (Cologne risk assessment); SDCEP MRONJ',
  text:`Implant risk factors to record: smoking (cigs/day), diabetes control, perio status (stable before placement), bruxism, MRONJ drugs (antiresorptives, especially IV/cancer = contraindication), radiotherapy, bone volume/quality, soft tissue phenotype, aesthetic risk, patient expectations. Consent: failure, nerve injury, sinus, peri-implantitis, maintenance, alternatives (bridge, denture, leave gap).`},

 // ---------- Singapore ----------
 {id:'ie_sg', region:'sg', kw:/endocarditis|prosthetic valve|valve replacement|heart valve|mechanical valve|TAVI|TAVR|congenital heart|cyanotic|ventricular assist|LVAD/i,
  src:'CDSS/AMS Use of Antibiotics in Dentistry (Dec 2024), which follows AHA 2021',
  text:`Infective endocarditis (Singapore): prophylaxis only for highest-risk cardiac conditions (prosthetic valve or valve repair material, previous IE, certain congenital heart disease, cardiac transplant with valvulopathy) AND procedures involving gingival or periapical manipulation or mucosal perforation. AHA 2021 regimen 30-60 min pre-op: amoxicillin 2g (child 50mg/kg); penicillin allergy: cephalexin 2g (not after anaphylaxis/angioedema/urticaria to penicillin), or azithromycin/clarithromycin 500mg, or doxycycline 100mg. Clindamycin no longer advised. Record discussion and decision.`},
 {id:'abx_sg', region:'sg', tpl:['emergency','review','postop_review'], kw:/antibiotic|amoxicillin|augmentin|co-amoxiclav|penicillin|metronidazole|flagyl|clindamycin|azithromycin|cephalexin|abscess|cellulitis|swelling|pericoronitis|necrotising|ANUG|sinusitis/i,
  src:'CDSS/AMS Use of Antibiotics in Dentistry (Dec 2024); doses per HSA-registered product information / Singapore National Drug Formulary',
  text:`Antibiotics (Singapore CDSS 2024): source control first (drain, extirpate, XLA); antibiotics are not a replacement. Not for irreversible pulpitis, symptomatic apical periodontitis, localised abscess without systemic signs, dry socket, routine XLA or routine implants in healthy patients. Use when systemic signs: fever, malaise, spreading cellulitis, trismus, dysphagia, lymphadenopathy. Empirical: penicillin +/- metronidazole; pus for culture if possible. Duration 3-7 days (3 days may suffice once cause removed); review day 2-3.
Typical adult doses: amoxicillin 500mg TDS; metronidazole 400mg TDS; co-amoxiclav (Augmentin) 625mg TDS. Penicillin allergy: azithromycin if penicillins and cephalosporins contraindicated; cephalexin unless anaphylaxis/angioedema/urticaria history. Children: amoxicillin first choice; avoid clindamycin in children.
Perio: systemic antibiotics only with debridement, not routinely (consider young patients with generalised severe disease).`},
 {id:'immuno_sg', region:'sg', kw:/chemo|neutropen|transplant|HSCT|bone marrow|HIV|immunosuppress|immunocompromis|joint replacement|hip replacement|knee replacement|prosthetic joint/i,
  src:'CDSS/AMS Use of Antibiotics in Dentistry (Dec 2024)',
  text:`Special patients: prosthetic joint: prophylaxis generally not recommended; if high risk (previous joint infection, immunosuppressed, poorly controlled diabetes) decide with orthopaedic surgeon. Chemotherapy neutropenia <1000/mm3: prophylaxis for invasive Tx with oncologist. HIV: not routine; cover if neutrophils <500/mm3. HSCT <12 months or organ transplant: consult transplant team. Well-controlled diabetes: no prophylaxis.`},
 {id:'sdc', region:'sg', tpl:['xla_simple','xla_surgical','third_molar','implant_assess','implant_place','crown_prep','veneer_prep','bridge_prep','emergency'], kw:/consent|prescri|Rx|minor|parent|guardian|chaperone|refer/i,
  src:'Singapore Dental Council Ethical Code & Ethical Guidelines (2018)',
  text:`SDC records and consent: notes must be contemporaneous and detailed enough for another dentist to continue care, including options discussed, consent, drugs and procedures; never alter past entries (add a dated addendum). Consent: benefits, risks, possible complications and alternatives explained; minors or patients lacking capacity: parent/guardian consents. Prescribing: only drugs legally available in Singapore, reasonable quantity, labelled "For dental treatment only", tell patient purpose, contraindications and side effects. Offer a chaperone for sensitive exams. Referral: explain reason and send adequate information.`},
 {id:'analgesia_sg', region:'sg', tpl:['emergency','xla_simple','xla_surgical','third_molar','implant_place','postop_review'], kw:/ibuprofen|nurofen|brufen|paracetamol|panadol|ponstan|mefenamic|arcoxia|etoricoxib|celebrex|celecoxib|naproxen|synflex|tramadol/i,
  src:'HSA-registered product information; HealthHub NSAID leaflet (MOH / National Medication Information workgroup)',
  text:`Analgesics (Singapore product labels): ibuprofen (Brufen/Nurofen) 400mg TDS-QDS after food, max 2.4g/day; paracetamol (Panadol) 1g QDS, max 4g/day; mefenamic acid (Ponstan) 500mg TDS after food, max 7 days; etoricoxib (Arcoxia) 90mg OD for acute pain, max 8 days; celecoxib (Celebrex) 400mg then 200mg BD; naproxen (Synflex) 550mg then 275mg 6-8 hourly. NSAID cautions (HealthHub): allergy to NSAIDs/aspirin, stomach ulcer or bleeding, asthma, kidney or heart disease, stroke; interacts with blood thinners (warfarin, clopidogrel, dabigatran), aspirin, ACE inhibitors/ARBs, diuretics, oral steroids.`},
 {id:'prevent_sg', region:'sg', tpl:['recall'], kw:/fluoride|varnish|toothpaste|caries risk|high caries|recall|check-?up/i,
  src:'HealthHub / Health Promotion Board Singapore',
  text:`Singapore prevention: tap water is fluoridated, so no fluoride supplements. Toothpaste at least 1000ppm; under 3y rice-grain smear only if high caries risk; 3y+ pea-size; spit don't rinse; first dental visit by age 1. Regular check-ups (HealthHub); Singapore has no national recall-interval guideline, so do not flag the interval itself.`},
 {id:'implant_sg', region:'sg', tpl:['implant_assess','implant_place'], kw:/implant/i,
  src:'MOH/AMS Clinical Practice Guidelines: Dental Implants in Edentulism (2012)',
  text:`MOH implant CPG: treat and stabilise periodontitis first, annual review if treated perio. Smokers: higher early failure, advise stopping, close early follow-up. Oral bisphosphonates: implants only with caution, counsel on MRONJ risk, discuss non-invasive alternatives (CPG suggests pre-op serum CTX at least 150pg/ml). Previous head and neck radiotherapy: specialist setting only. Mandibular overdenture: 2 implants is the minimum standard.`},

 {id:'anticoag_sg', region:'sg', kw:/warfarin|apixaban|rivaroxaban|edoxaban|dabigatran|eliquis|xarelto|pradaxa|lixiana|anticoag|blood thinner|heparin|enoxaparin|clopidogrel|plavix|ticagrelor|brilinta|prasugrel|antiplatelet|\baspirin|cardiprin/i,
  src:'National Dental Centre Singapore (SingHealth HealthXchange); CDSS 2024 (medical history check)',
  text:`Blood thinners (NDCS): bleeding can be prolonged, so adapt treatment. Warfarin: check the latest INR before invasive treatment. Patient stops a blood thinner only if their physician instructs; liaise with the physician about DOAC/antiplatelet timing for surgery. Use local haemostasis, monitor bleeding before discharge; tranexamic acid mouthwash in severe cases. Record drug, INR (date) and physician advice.`},
 {id:'mronj_sg', region:'sg', kw:/bisphosphonate|alendron|risedron|ibandron|zoledron|aclasta|zometa|fosamax|denosumab|prolia|xgeva|romosozumab|evenity|antiresorptive|anti-resorptive|osteoporosis|myeloma|bone metast|MRONJ|osteonecrosis/i,
  src:'Chan et al., Singapore Medical Journal 2018;59(2):70-5 (MRONJ in osteoporotic patients); MOH implant CPG 2012',
  text:`MRONJ (SMJ 2018): oral bisphosphonate <4 years = low risk (about 0.1%); higher with >4 years oral, IV bisphosphonates, denosumab; cancer doses much higher. Record drug, route, duration, indication. Before starting: dental clearance, treat infection/perio. Routine Tx and XLA can be done in primary care: atraumatic, close mucosa where possible, review at about 8 weeks. Antibiotic prophylaxis not needed unless other indications. Drug holiday not proven. Established MRONJ (exposed bone): avoid elective surgery, refer promptly to OMFS.`},
 {id:'interact_sg', region:'sg', kw:/metronidazole|flagyl|alcohol|disulfiram|ibuprofen|nsaid|naproxen|diclofenac|mefenamic|ponstan|arcoxia|etoricoxib|asthma|kidney|renal|ckd|stomach ulcer|peptic|pregnan|breastfeed/i,
  src:'HealthHub medication leaflets (MOH / National Medication Information workgroup)',
  text:`Metronidazole (HealthHub): no alcohol during the course and for 3 days after; ask about disulfiram; crosses placenta (caution 1st trimester) and enters breast milk, weigh risk/benefit. NSAIDs: caution with stomach ulcer/bleeding, asthma, kidney/heart disease, stroke, blood thinners, ACE inhibitors/ARBs, diuretics, oral steroids; ask about pregnancy/breastfeeding.`},
 {id:'tm_sg', region:'sg', tpl:['third_molar','xla_surgical'], kw:/wisdom|third molar|pericoronitis|coronectomy/i,
  src:'CDSS/AMS Use of Antibiotics in Dentistry (Dec 2024); SDC Ethical Code (consent)',
  text:`Third molars (Singapore): consent must cover benefits, risks, possible complications (incl. nerve injury for lower 8s) and alternatives, and be recorded (SDC). CDSS 2024: pre-op antibiotic prophylaxis for third molar surgery reduces infection, dry socket and pain but adds mild side effects, so weigh case by case; antibiotics not needed for routine non-infected extractions; not for dry socket.`},
 {id:'cancer_sg', region:'sg', tpl:['recall','emergency','review','denture_review'], kw:/ulcer|lump|white patch|red patch|leukoplakia|erythroplakia|lesion|biopsy|lichen/i,
  src:'National Dental Centre Singapore OMFS (SingHealth "Common oral lesions")',
  text:`Oral lesions (NDCS): ulcers must fully resolve on follow-up; a non-healing ulcer, or erosions not responding to topical therapy, needs biopsy/referral to oral medicine (e.g. NDCS). Suspected malignancy goes on to head and neck oncology (NCCS). Record site, size, duration, appearance and review date.`},

 // ---------- Trauma ----------
 {id:'trauma', region:'uk', tpl:[], kw:/trauma|avuls|knocked out|luxat|intrus|extrus|subluxat|concussion|root fracture|splint|fall|hit in the/i,
  src:'IADT Dental Trauma Guidelines (2020)',
  text:`Trauma record: how/when/where, LOC/head injury, tetanus status, teeth involved, displacement, mobility, TTP, sensibility, colour, radiographs, photos. Splint (flexible): avulsion 2 weeks, extrusion 2 weeks, lateral luxation 4 weeks, root fracture 4 weeks (cervical up to 4 months), alveolar fracture 4 weeks. Avulsed permanent: replant ASAP, closed apex start RCT within 2 weeks; antibiotics + tetanus check. Never replant avulsed primary teeth. Follow up with sensibility tests and PAs.`},
];

// Pick the rules for this note: match appointment type or words in the dictation, filter by region.
export function pickRules(ids, text, region, max=8){
  const t = text || '';
  const out = [];
  for (const r of KB){
    if (r.region !== 'all' && r.region !== region) continue;
    const byTpl = (r.tpl||[]).some(x => ids.includes(x));
    const byKw = r.kw ? r.kw.test(t) : false;
    if (byKw) out.unshift(r); else if (byTpl) out.push(r);
  }
  return out.slice(0, max);
}

export function rulesBlock(rules){
  if (!rules.length) return '';
  return rules.map(r => `[${r.id}] (${r.src})\n${r.text}`).join('\n\n');
}
