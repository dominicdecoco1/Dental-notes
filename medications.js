// Commonly encountered medications in Singapore (Singapore mode only).
// Brands are common examples registered/seen in Singapore; check the patient's own labels.
// Dental points are general teaching (HSA product information / Singapore National Drug Formulary,
// CDSS/AMS antibiotic guidance, standard dental pharmacology). Clinical judgement first.
export const MEDS_SG = [
 {group:"Blood thinners", items:[
  ["Warfarin","Orfarin, Marevan","AF, DVT/PE, mechanical valves","Check INR within 24 h (ideally) before XLA; treat in primary care if INR <4 with local haemostatic measures. Avoid NSAIDs. Metronidazole, fluconazole, miconazole (incl. Daktarin oral gel) and erythromycin/clarithromycin raise INR: avoid or liaise."],
  ["Apixaban","Eliquis","AF, DVT/PE","Twice daily. For higher-risk procedures consider missing/delaying the morning dose (per physician/local protocol); low-risk: treat without interruption, early in the day, local haemostasis."],
  ["Rivaroxaban","Xarelto","AF, DVT/PE","Once daily. Higher-risk procedures: treat before the next dose is due or delay the dose; local haemostasis, sutures, oxidised cellulose."],
  ["Dabigatran","Pradaxa","AF, DVT/PE","Renally cleared: longer effect in kidney disease. Same principles as other DOACs."],
  ["Edoxaban","Lixiana","AF, DVT/PE","Once daily. Same DOAC principles."],
  ["Aspirin (low dose)","Cardiprin, Aspirin Protect","Heart attack/stroke prevention","Do not stop. Expect slightly more bleeding; local measures. Avoid adding other NSAIDs."],
  ["Clopidogrel","Plavix","Stents, stroke, peripheral arterial disease","Do not stop (stent thrombosis risk), especially within 12 months of a stent. Dual therapy (with aspirin) = more bleeding: stage extractions, local measures."],
  ["Ticagrelor","Brilinta","Recent heart attack/stents (with aspirin)","As clopidogrel: never stop without the cardiologist. Bleeding risk higher; local measures."]
 ]},
 {group:"Blood pressure and heart", items:[
  ["Amlodipine","Norvasc","High BP, angina","Gingival overgrowth (calcium channel blocker). Postural hypotension: sit up slowly."],
  ["Nifedipine","Adalat LA","High BP, angina","Gingival overgrowth (most common CCB cause). OHI, perio care."],
  ["Losartan / telmisartan / valsartan","Cozaar, Micardis, Diovan","High BP, kidney protection in diabetes","NSAIDs reduce effect and can harm kidneys (esp. with diuretics): prefer paracetamol, short NSAID courses only."],
  ["Enalapril / lisinopril / perindopril","Renitec, Zestril, Coversyl","High BP, heart failure","Dry cough, rarely angio-oedema of lips/tongue. NSAID caution as above."],
  ["Sacubitril/valsartan","Entresto","Heart failure","Angio-oedema risk. NSAID caution. Heart failure: short appointments, sit upright."],
  ["Bisoprolol / atenolol / metoprolol","Concor, Tenormin, Betaloc","High BP, angina, AF, heart failure","Usual LA with adrenaline fine in normal doses. Non-selective propranolol (Inderal): adrenaline can raise BP, limit cartridges."],
  ["Furosemide","Lasix","Heart failure, fluid","Dry mouth. NSAIDs reduce effect and stress kidneys."],
  ["Spironolactone","Aldactone","Heart failure, high BP","High potassium risk with NSAIDs/ACEi."],
  ["Glyceryl trinitrate","GTN spray, Nitrolingual","Angina","Ask them to bring it. Angina in the chair: GTN 1-2 sprays sublingual, oxygen, call 995 if not settling."],
  ["Digoxin","Lanoxin","AF, heart failure","Clarithromycin/erythromycin can raise digoxin levels: avoid."]
 ]},
 {group:"Cholesterol", items:[
  ["Atorvastatin","Lipitor","High cholesterol","Avoid clarithromycin/erythromycin (muscle damage risk), use azithromycin or amoxicillin. Fluconazole caution."],
  ["Simvastatin","Zocor","High cholesterol","Clarithromycin/erythromycin contraindicated (rhabdomyolysis). Fluconazole/miconazole caution."],
  ["Rosuvastatin","Crestor","High cholesterol","Fewer interactions. No special dental precautions."],
  ["Ezetimibe","Ezetrol","High cholesterol","No special dental precautions."]
 ]},
 {group:"Diabetes", items:[
  ["Metformin","Glucophage","Type 2 diabetes","Ask about control (HbA1c). Poor control = more perio disease, slower healing, infection. Keep to normal meal times."],
  ["Gliclazide / glipizide","Diamicron MR, Minidiab","Type 2 diabetes","Hypoglycaemia risk if meal missed (long appointments, after XLA). Miconazole/fluconazole increase hypo risk. Have glucose ready."],
  ["Sitagliptin / linagliptin / vildagliptin","Januvia, Janumet, Trajenta, Galvus","Type 2 diabetes","Low hypo risk on their own."],
  ["Dapagliflozin / empagliflozin","Forxiga, Jardiance","Diabetes, heart failure, kidney disease","Risk of ketoacidosis with normal sugars if fasting/unwell, e.g. before sedation or GA: physician may pause. Dehydration risk."],
  ["Semaglutide / liraglutide / dulaglutide","Ozempic, Wegovy, Victoza, Trulicity","Diabetes, weight loss","Delayed stomach emptying: aspiration risk under sedation/GA, follow fasting advice. Nausea."],
  ["Insulin","Lantus, NovoRapid, Mixtard, Humalog","Diabetes","Hypoglycaemia risk: book after a meal, check they have eaten. Glucose gel/sugary drink ready."]
 ]},
 {group:"Bone (MRONJ risk)", items:[
  ["Alendronate","Fosamax, Fosamax Plus","Osteoporosis","MRONJ risk (low for osteoporosis doses, higher after 5 yrs or with steroids). Prevention first; consent for XLA; no drug holiday needed routinely. See MRONJ tab."],
  ["Risedronate / ibandronate","Actonel, Bonviva","Osteoporosis","As alendronate."],
  ["Zoledronic acid","Aclasta (yearly, osteoporosis), Zometa (cancer)","Osteoporosis, bone metastases, myeloma","Cancer doses (Zometa) = high MRONJ risk: avoid XLA where possible, specialist. Aclasta: as osteoporosis."],
  ["Denosumab","Prolia (osteoporosis), Xgeva (cancer)","Osteoporosis, bone metastases","MRONJ risk; effect wears off ~6 months, never just stop (rebound fractures). Time invasive Tx with the physician. Xgeva = high risk."],
  ["Romosozumab","Evenity","Severe osteoporosis","MRONJ risk reported. Treat as antiresorptive."]
 ]},
 {group:"Steroids and immune system", items:[
  ["Prednisolone","Prednisolone (generic)","Asthma, COPD, rheumatoid arthritis, lupus, many others","Long-term: adrenal suppression (stress/infection), slow healing, infection, candida. MRONJ risk higher with antiresorptives. Usually no extra steroid cover for routine dental Tx."],
  ["Methotrexate","Methotrexate (weekly)","Rheumatoid arthritis, psoriasis","Oral ulcers can signal toxicity. Avoid NSAIDs and do not give co-trimoxazole; penicillins can raise levels. Check blood counts before surgery."],
  ["Hydroxychloroquine","Plaquenil","Lupus, rheumatoid arthritis","Rare oral pigmentation. No special precautions."],
  ["Adalimumab / etanercept / other biologics","Humira, Enbrel, Remicade","Rheumatoid arthritis, Crohn's, psoriasis","Infection risk, slow healing. Liaise before surgery. Some (e.g. bevacizumab-type) cancer biologics carry MRONJ risk."],
  ["Tacrolimus / ciclosporin / mycophenolate","Prograf, Neoral, CellCept","Organ transplant, autoimmune","Infection risk; ciclosporin causes gingival overgrowth. Clarithromycin/erythromycin and azole antifungals raise levels: avoid. Liaise with transplant team before surgery."]
 ]},
 {group:"Stomach", items:[
  ["Omeprazole / esomeprazole / pantoprazole","Losec, Nexium, Controloc","Reflux, ulcers, protecting stomach with NSAIDs/aspirin","Reflux = acid erosion (palatal surfaces). Shows GI risk: be careful with NSAIDs."],
  ["Domperidone / metoclopramide","Motilium, Maxolon","Nausea","Domperidone + clarithromycin/erythromycin or azoles: heart rhythm risk, avoid."]
 ]},
 {group:"Lungs and allergy", items:[
  ["Salbutamol","Ventolin","Asthma (reliever)","Ask them to bring it. Dry mouth, caries risk. Avoid NSAIDs in NSAID-sensitive asthma."],
  ["Inhaled steroid combinations","Seretide, Symbicort, Relvar","Asthma, COPD","Oral candida: rinse after use. Caries/erosion from dry mouth."],
  ["Montelukast","Singulair","Asthma, allergy","No special dental precautions."],
  ["Antihistamines","Zyrtec, Clarityn, Telfast","Allergy, hay fever","Dry mouth."]
 ]},
 {group:"Mental health and nerves", items:[
  ["SSRIs: escitalopram, sertraline, fluoxetine","Lexapro, Zoloft, Prozac","Depression, anxiety","Dry mouth, bruxism. Increased bleeding with NSAIDs/aspirin. Clarithromycin + escitalopram/citalopram: QT risk."],
  ["Amitriptyline","Amitriptyline (generic)","Nerve pain, sleep, migraine, depression","Dry mouth. Adrenaline in usual LA doses is fine; limit cartridges at high TCA doses."],
  ["Gabapentin / pregabalin","Neurontin, Lyrica","Nerve pain, epilepsy, anxiety","Drowsiness, dizziness. Dry mouth."],
  ["Benzodiazepines","Xanax, Valium, Lexotan","Anxiety, sleep","Sedation: escort if taken pre-op. Interaction with other sedatives."],
  ["Antipsychotics: quetiapine, olanzapine, risperidone","Seroquel, Zyprexa, Risperdal","Schizophrenia, bipolar, sleep","Dry mouth, caries; postural hypotension. Avoid clarithromycin/erythromycin with QT-prolonging drugs."],
  ["Lithium","Priadel","Bipolar","NSAIDs raise lithium to toxic levels: use paracetamol. Dry mouth, metallic taste."]
 ]},
 {group:"Epilepsy", items:[
  ["Sodium valproate","Epilim","Epilepsy, bipolar","Bleeding (low platelets) possible: check if extensive surgery. Aspirin interaction."],
  ["Phenytoin","Dilantin","Epilepsy","Gingival overgrowth. Metronidazole and fluconazole raise levels."],
  ["Carbamazepine","Tegretol","Epilepsy, trigeminal neuralgia","Clarithromycin/erythromycin and fluconazole raise levels (toxicity). Rarely low blood counts."],
  ["Levetiracetam","Keppra","Epilepsy","Few interactions. Ask about seizure control and triggers; have a seizure plan."]
 ]},
 {group:"Thyroid, gout, prostate", items:[
  ["Levothyroxine","Euthyrox, Thyrax","Underactive thyroid","Well controlled: no precautions. Uncontrolled overactive thyroid: avoid high adrenaline doses."],
  ["Carbimazole","Neo-Mercazole","Overactive thyroid","Rarely agranulocytosis: sore throat/mouth ulcers + fever = urgent blood count."],
  ["Allopurinol / febuxostat","Zyloric, Feburic","Gout","No special dental precautions."],
  ["Colchicine","Colchicine (generic)","Gout attacks","Clarithromycin/erythromycin raise colchicine to toxic levels: avoid."],
  ["Tamsulosin","Harnal OCAS","Enlarged prostate","Dizziness on standing: sit up slowly."]
 ]},
 {group:"Cancer and others", items:[
  ["Bevacizumab, sunitinib and other anti-angiogenics","Avastin, Sutent","Cancers","MRONJ risk, slow healing. Liaise with oncology before any surgery."],
  ["Chemotherapy (various)","-","Cancers","Mucositis, infection, bleeding: check blood counts and timing with oncology before Tx."],
  ["Isotretinoin","Roaccutane","Severe acne","Dry lips and mouth, slower healing. Delay elective surgery if possible."],
  ["Combined oral contraceptive","Yasmin, Diane-35, Microgynon","Contraception, acne","Normal antibiotics do not need extra contraception (enzyme inducers like rifampicin do)."],
  ["HIV antiretrovirals","Biktarvy, Triumeq","HIV","Many interactions (e.g. with clarithromycin, azoles, midazolam): check before prescribing."]
 ]}
];
