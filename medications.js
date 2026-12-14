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

// Commonly encountered medications in the UK (UK mode only).
// Brands are common UK examples; many patients get generics, so check the patient's own list.
// Dental points paraphrase SDCEP (anticoagulants/antiplatelets 2022, MRONJ, Drug Prescribing),
// the BNF and standard dental pharmacology. Clinical judgement first.
export const MEDS_UK = [
 {group:"Blood thinners", items:[
  ["Warfarin","Marevan (mostly generic)","AF, DVT/PE, mechanical valves","Check INR within 24 h (72 h if stable) before XLA; treat in practice if INR <4 with local haemostasis (SDCEP). Avoid NSAIDs. Metronidazole, fluconazole, miconazole (incl. Daktarin oral gel: contraindicated) and erythromycin/clarithromycin raise INR: avoid or liaise."],
  ["Apixaban","Eliquis","AF, DVT/PE","Twice daily. Low-risk procedures: treat without interruption. Higher-risk: miss the morning dose, treat early in the day, restart 4 h after haemostasis (SDCEP)."],
  ["Rivaroxaban","Xarelto","AF, DVT/PE","Once daily. Higher-risk procedures: delay the morning dose until 4 h after haemostasis, treat early in the day (SDCEP)."],
  ["Dabigatran","Pradaxa","AF, DVT/PE","Twice daily; renally cleared so lasts longer in kidney disease. Higher-risk: miss the morning dose (SDCEP)."],
  ["Edoxaban","Lixiana","AF, DVT/PE","Once daily. Higher-risk: delay the morning dose until 4 h after haemostasis (SDCEP)."],
  ["Aspirin (low dose)","Generic 75mg, Nu-Seals","Heart attack/stroke prevention","Do not stop. Treat with local haemostatic measures. Avoid adding NSAIDs."],
  ["Clopidogrel","Plavix (mostly generic)","Stents, stroke, peripheral arterial disease","Do not stop. Dual antiplatelets (with aspirin) = more bleeding: limit the extent of treatment per visit, local measures, consider referral if extensive."],
  ["Ticagrelor / prasugrel","Brilique / Efient","After heart attack or stents (with aspirin)","As clopidogrel: never stop without the cardiologist. Higher bleeding risk; stage treatment, local measures."]
 ]},
 {group:"Blood pressure and heart", items:[
  ["Amlodipine","Istin (mostly generic)","High BP, angina","Gingival overgrowth (calcium channel blocker). Postural hypotension: sit up slowly."],
  ["Nifedipine","Adalat LA, Coracten","High BP, angina, Raynaud's","Gingival overgrowth (most common CCB cause). OHI, perio care."],
  ["Ramipril / lisinopril / perindopril","Tritace, Zestril, Coversyl","High BP, heart failure, kidney protection","Dry cough, rarely angioedema (lips/tongue swelling). NSAIDs reduce effect and can harm kidneys: prefer paracetamol, short NSAID courses only."],
  ["Losartan / candesartan","Cozaar, Amias","High BP, heart failure","NSAIDs reduce effect and can harm kidneys (esp. with diuretics): prefer paracetamol."],
  ["Bisoprolol / atenolol","Cardicor, Tenormin","High BP, angina, AF, heart failure","Adrenaline in LA: standard dental doses fine; aspirate, avoid large volumes. Postural hypotension."],
  ["Bendroflumethiazide / indapamide","Generic, Natrilix","High BP","Dry mouth. NSAIDs reduce effect."],
  ["Furosemide","Generic (Lasix)","Heart failure, fluid retention","Dry mouth. Heart failure: keep appointments short, treat sitting up. Avoid NSAIDs."],
  ["Digoxin","Lanoxin","AF, heart failure","Toxicity risk with clarithromycin/erythromycin: avoid. Nausea/arrhythmia possible; fit for short appointments."],
  ["GTN spray","Glyceryl trinitrate (GTN)","Angina","Ask them to bring it. Angina attack: GTN 2 puffs sublingual, emergency drug kit."],
  ["Amiodarone","Generic","Arrhythmias","Avoid with clarithromycin/erythromycin and azoles (QT prolongation). Can cause taste disturbance."]
 ]},
 {group:"Cholesterol", items:[
  ["Atorvastatin / simvastatin","Lipitor, Zocor (mostly generic)","Cholesterol, heart/stroke prevention","Clarithromycin/erythromycin raise statin levels (muscle damage): avoid, or prescribe an alternative antibiotic. Fluconazole/itraconazole similar with simvastatin."],
  ["Ezetimibe","Ezetrol","Cholesterol","No significant dental issues."]
 ]},
 {group:"Diabetes", items:[
  ["Metformin","Glucophage","Type 2 diabetes","Taste disturbance. Hypo risk low alone. Ask about control (HbA1c): poor control = more perio disease and slower healing."],
  ["Gliclazide","Diamicron","Type 2 diabetes","Hypoglycaemia risk: make sure they have eaten; morning appointments; glucose in the emergency kit. Fluconazole/miconazole raise levels."],
  ["SGLT2 inhibitors (dapagliflozin, empagliflozin)","Forxiga, Jardiance","Type 2 diabetes, heart failure, kidney disease","Dehydration and rare ketoacidosis if fasting: avoid long fasts (e.g. sedation/GA) without advice. Thrush risk."],
  ["DPP-4 inhibitors (sitagliptin, linagliptin)","Januvia, Trajenta","Type 2 diabetes","Low hypo risk alone. No major dental issues."],
  ["GLP-1 injections (semaglutide, liraglutide, tirzepatide)","Ozempic, Wegovy, Mounjaro","Type 2 diabetes, weight loss","Nausea, reflux, delayed stomach emptying: aspiration risk under sedation/GA (tell the sedationist). Dry mouth."],
  ["Insulin","NovoRapid, Lantus, Humulin, Tresiba","Type 1 and 2 diabetes","Hypoglycaemia risk: check they have eaten and taken usual dose; morning appointments; glucose/Glucogel in the kit. Poor control = slower healing, infection."]
 ]},
 {group:"Bone (MRONJ risk)", items:[
  ["Alendronic acid / risedronate","Fosamax, Actonel (mostly generic)","Osteoporosis","Oral bisphosphonate: low MRONJ risk if <5 years and no steroids; higher if >=5 years or with steroids (SDCEP). Do not stop. Prevention first; atraumatic XLA, review healing."],
  ["Ibandronic acid","Bonviva","Osteoporosis","Oral monthly or IV 3-monthly. Same MRONJ approach as other bisphosphonates."],
  ["Zoledronic acid","Aclasta (yearly, osteoporosis), Zometa (cancer)","Osteoporosis; bone metastases/myeloma","Yearly osteoporosis dose: low-moderate risk. Monthly cancer dose: HIGH MRONJ risk: avoid XLA where possible, consider specialist referral (SDCEP)."],
  ["Denosumab","Prolia (osteoporosis), Xgeva (cancer)","Osteoporosis; bone metastases","Prolia 6-monthly: MRONJ risk; effect wears off quickly, do not delay doses (rebound fractures), plan XLA with the prescriber. Xgeva monthly = HIGH risk."],
  ["Romosozumab","Evenity","Severe osteoporosis","MRONJ reported: manage as antiresorptive."]
 ]},
 {group:"Steroids and immune system", items:[
  ["Prednisolone","Generic","Asthma, COPD, arthritis, IBD, many others","Long-term: MRONJ risk higher with bisphosphonates; adrenal crisis risk with surgery/infection (steroid emergency card); poor healing, oral thrush."],
  ["Methotrexate","Generic (weekly)","Rheumatoid arthritis, psoriasis","Mouth ulcers (sign of toxicity: check FBC with GP). Infection risk. Avoid NSAIDs and never prescribe trimethoprim/co-trimoxazole."],
  ["Hydroxychloroquine","Quenil (generic)","Lupus, rheumatoid arthritis","Rare oral pigmentation. Avoid with QT-prolonging antibiotics (azithro/clarithromycin) where possible."],
  ["Azathioprine / mycophenolate","Imuran, CellCept","Transplant, autoimmune disease, IBD","Immunosuppressed: infection, slow healing, oral ulcers/thrush."],
  ["Tacrolimus / ciclosporin","Prograf, Neoral","Organ transplant","Ciclosporin: gingival overgrowth. Clarithromycin/erythromycin, fluconazole and miconazole raise levels (toxicity): avoid. Infection risk."],
  ["Biologics (adalimumab, etanercept, infliximab)","Humira, Enbrel, Remicade","RA, psoriasis, IBD","Increased infection risk. Treat infections promptly; liaise if surgery planned."]
 ]},
 {group:"Stomach", items:[
  ["Omeprazole / lansoprazole","Losec, Zoton (mostly generic)","Reflux, ulcers, stomach protection with NSAIDs","Ask about reflux: erosion (palatal surfaces). Long-term use may mean they're on NSAIDs or antiplatelets."],
  ["Mesalazine","Asacol, Octasa, Pentasa","Ulcerative colitis","Crohn's/UC: oral ulcers, cobblestoning. Avoid NSAIDs (flares)."]
 ]},
 {group:"Lungs and allergy", items:[
  ["Salbutamol inhaler","Ventolin","Asthma, COPD","Bring inhaler. Dry mouth, caries risk. Asthma: caution with NSAIDs (bronchospasm in some)."],
  ["Steroid inhalers (beclometasone, fluticasone, budesonide)","Clenil, Fostair, Seretide, Symbicort","Asthma, COPD","Oral thrush: rinse after use. Dry mouth."],
  ["Montelukast","Singulair","Asthma, allergic rhinitis","No major dental issues."],
  ["Antihistamines (cetirizine, loratadine, fexofenadine)","Zirtek, Clarityn, Telfast","Hay fever, urticaria","Dry mouth."],
  ["Adrenaline auto-injector","EpiPen, Jext, Emerade","Anaphylaxis","Severe allergy: record the trigger. Have the emergency kit ready."]
 ]},
 {group:"Mental health and nerves", items:[
  ["Sertraline / citalopram / fluoxetine","Lustral, Cipramil, Prozac (mostly generic)","Depression, anxiety","Dry mouth, bruxism. SSRIs + NSAIDs/aspirin = more bleeding. Citalopram: avoid clarithro/erythromycin (QT)."],
  ["Mirtazapine","Generic (Zispin)","Depression, sleep","Dry mouth, sugar cravings: caries risk."],
  ["Amitriptyline","Generic","Depression, nerve pain, migraine","Dry mouth. Adrenaline in LA fine at normal dental doses."],
  ["Diazepam / zopiclone","Generic","Anxiety, sleep","Sedation additive with other sedatives; consider when planning sedation."],
  ["Quetiapine / olanzapine","Seroquel, Zyprexa","Schizophrenia, bipolar","Dry mouth, weight gain, postural hypotension."],
  ["Lithium","Priadel, Camcolit","Bipolar disorder","NSAIDs and metronidazole raise lithium levels (toxicity): avoid NSAIDs, use paracetamol. Dry mouth, metallic taste."],
  ["Donepezil","Aricept","Dementia","Consent/capacity. Dry mouth or excess saliva. Simple, short treatment plans."],
  ["Levodopa (co-careldopa)","Sinemet, Madopar","Parkinson's disease","Tremor, dry mouth. Short morning appointments when meds working."],
  ["Gabapentin / pregabalin","Neurontin, Lyrica","Nerve pain, epilepsy, anxiety","Dry mouth, drowsiness."],
  ["Tramadol / codeine / morphine","Zydol, generic, Zomorph","Moderate to severe pain","Dry mouth, constipation. Avoid prescribing extra opioids; tramadol + SSRIs: serotonin syndrome risk."]
 ]},
 {group:"Epilepsy", items:[
  ["Sodium valproate","Epilim","Epilepsy, bipolar","Can affect platelets: more bleeding. Aspirin raises levels."],
  ["Phenytoin","Epanutin","Epilepsy","Gingival overgrowth. Fluconazole/miconazole and metronidazole raise levels."],
  ["Carbamazepine","Tegretol","Epilepsy, trigeminal neuralgia","Clarithromycin/erythromycin and fluconazole raise levels (toxicity). Rarely low blood counts: bleeding/infection."],
  ["Levetiracetam / lamotrigine","Keppra, Lamictal","Epilepsy","Few dental interactions. Ask about seizure control and triggers."]
 ]},
 {group:"Thyroid, gout, prostate", items:[
  ["Levothyroxine","Generic","Underactive thyroid","Usually no issues if well controlled."],
  ["Carbimazole","Generic","Overactive thyroid","Rare agranulocytosis: sore throat/mouth ulcers + fever = urgent blood test."],
  ["Allopurinol","Generic (Zyloric)","Gout","Rare severe skin/oral reactions. No major dental issues."],
  ["Colchicine","Generic","Gout","Clarithromycin/erythromycin raise levels (toxic): avoid."],
  ["Tamsulosin / finasteride","Generic","Enlarged prostate","Tamsulosin: postural hypotension, sit up slowly."]
 ]},
 {group:"Cancer and others", items:[
  ["Tamoxifen / letrozole / anastrozole","Generic (Femara, Arimidex)","Breast cancer","Often paired with bone drugs (check for bisphosphonates/denosumab)."],
  ["Oral chemotherapy and targeted therapy (e.g. capecitabine, sunitinib)","Xeloda, Sutent","Cancer","Mucositis, infection, bleeding. Some targeted drugs (anti-angiogenics) carry MRONJ risk. Liaise with oncology before invasive treatment."],
  ["HRT / contraceptive pill","Many brands","Menopause, contraception","No reduced effect with most antibiotics (only enzyme inducers like rifampicin). Gingival changes."],
  ["Isotretinoin","Roaccutane","Severe acne","Dry lips and mouth; delay elective surgery/aesthetic work during treatment."],
  ["Methadone / buprenorphine","Generic (Physeptone), Subutex, Espranor","Opioid substitution","Sugar-containing methadone: caries risk. Dry mouth. Avoid prescribing opioids; anxious patients, short appointments."]
 ]}
];
