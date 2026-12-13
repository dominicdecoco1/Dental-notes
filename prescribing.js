// Prescribing quick reference shown from the ⋯ menu. One table per region.
// Each row: [drug (brand), prescription line as it goes in the note, cautions].
// Adult doses unless stated. Last reviewed Dec 2026. Always check the current product insert / formulary.

export const RX = {
 sg: {
  title: 'Singapore prescribing (adults, children where shown)',
  src: 'Choice, indications and duration: CDSS/AMS "Use of Antibiotics in Dentistry" (Dec 2024), which adopts AHA 2021 for endocarditis. Doses: HSA-registered product information / Singapore National Drug Formulary (ndf.gov.sg). Cautions: HealthHub medication leaflets. SDC Ethical Code: label "For dental treatment only" and explain purpose, contraindications and side effects.',
  groups: [
   {name:'Antibiotics', note:'Only with systemic signs (fever, malaise, spreading cellulitis, trismus, dysphagia, lymph nodes) or when drainage is not possible. Remove the cause first. 3-7 days, review at day 2-3. Not for pulpitis, localised abscess without systemic signs, dry socket or routine XLA (CDSS).', rows:[
    ['Amoxicillin 500mg caps','1 TDS x 5/7 (15)','First choice (CDSS). Check penicillin allergy. Severe: 1g TDS.'],
    ['Child: Amoxicillin 125mg/5ml oral suspension','__ml TDS x 5/7 (dose 20-40mg/kg/day split TDS)','Weight based per HSA product label, max 500mg a dose. 125mg/5ml: ml = mg ÷ 25. Shake well, keep in fridge, finish the course. Sugar-free if available.'],
    ['Child: Amoxicillin 250mg/5ml oral suspension (forte)','__ml TDS x 5/7 (dose 20-40mg/kg/day split TDS)','Older or heavier children. 250mg/5ml: ml = mg ÷ 50. e.g. 20kg at 40mg/kg/day = about 265mg TDS = 5.3ml TDS. Use the oral syringe.'],
    ['Co-amoxiclav (Augmentin) 625mg tabs','1 TDS x 5/7 (15)','Penicillin. Augmentin 1g BD also licensed. Diarrhoea, liver caution.'],
    ['Metronidazole (Flagyl) 400mg tabs','1 TDS x 5/7 (15)','Add to amoxicillin for spreading infection, or alone for pericoronitis/necrotising gingivitis. No alcohol during and 3 days after (HealthHub metronidazole). Interacts with warfarin.'],
    ['Cephalexin (Keflex) 500mg caps','1 QDS x 5/7 (20)','Penicillin allergy WITHOUT anaphylaxis, angioedema or urticaria (CDSS).'],
    ['Azithromycin (Zithromax) 500mg tabs','1 OD x 3/7 (3)','When penicillins and cephalosporins both contraindicated (CDSS). QT caution.'],
    ['Clarithromycin (Klacid) 250mg tabs','1 BD x 7/7 (14)','Alternative macrolide. Not with statins or warfarin. QT caution.'],
    ['Doxycycline 100mg caps','2 stat, then 1 OD x 5/7 (7)','Multiple allergies. Not in pregnancy; children only short courses (CDSS). Take upright with water.'],
    ['Clindamycin 150mg caps','2 QDS x 5/7 (40)','Severe infection with allergy only. C. difficile diarrhoea risk. Avoid in children (CDSS).'],
   ]},
   {name:'Endocarditis prophylaxis', note:'Highest-risk cardiac patients only (prosthetic/repaired valve, previous IE, certain congenital heart disease) for procedures manipulating gingiva or periapex or perforating mucosa. Single dose 30-60 min before (CDSS 2024).', rows:[
    ['Amoxicillin 500mg caps','4 caps (2g) stat, 30-60 min pre-op (4)','Child 50mg/kg.'],
    ['Cephalexin 500mg caps','4 caps (2g) stat (4)','Penicillin allergy without anaphylaxis/angioedema/urticaria. Child 50mg/kg.'],
    ['Azithromycin or clarithromycin 500mg','1 tab (500mg) stat (1)','Penicillin allergy. Child 15mg/kg.'],
    ['Doxycycline 100mg','1 cap (100mg) stat (1)','Penicillin allergy. Not in pregnancy.'],
   ]},
   {name:'Painkillers', note:'NSAID cautions (HealthHub NSAIDs): stomach ulcer/bleeding, asthma, kidney or heart disease, stroke, blood thinners, ACE inhibitors/ARBs, diuretics, oral steroids, pregnancy.', rows:[
    ['Paracetamol (Panadol) 500mg tabs','2 QDS PRN x 5/7 (40)','Max 4g/day. Liver disease, heavy alcohol: lower dose. No other paracetamol products.'],
    ['Ibuprofen (Brufen/Nurofen) 400mg tabs','1 TDS after food x 5/7 (15)','Up to QDS, max 2.4g/day. Best combined with paracetamol after XLA.'],
    ['Mefenamic acid (Ponstan) 500mg tabs','1 TDS after food x 5/7 (15)','Max 7 days. NSAID cautions.'],
    ['Etoricoxib (Arcoxia) 90mg tabs','1 OD x 5/7 (5)','Acute pain max 8 days. Not with uncontrolled high BP, heart disease or stroke.'],
    ['Celecoxib (Celebrex) 200mg caps','2 stat, then 1 BD x 5/7 (12)','Not with sulfonamide allergy or heart disease. Max 400mg/day after day 1.'],
    ['Naproxen sodium (Synflex) 275mg tabs','2 stat, then 1 TDS after food x 5/7 (17)','Max 1375mg/day. NSAID cautions.'],
   ]},
   {name:'Mouthwashes and topicals', rows:[
    ['Chlorhexidine 0.12% mouthwash (e.g. Oradex)','15ml rinse 1 min BD x 7/7 (1 bottle)','Stains, alters taste. 30 min apart from toothpaste. Rare allergy.'],
    ['Benzydamine 0.15% (Difflam) rinse','15ml rinse every 1.5-3h PRN x 7/7 (1 bottle)','Stinging: dilute with water. Max 7 days.'],
    ['Triamcinolone 0.1% oral paste (Kenalog in Orabase / Oracort)','Thin layer BD-TDS after meals and at night (1 tube)','Ulcers/lichen planus. Not for infected lesions. Can cause candida.'],
   ]},
   {name:'Antifungals and antivirals', rows:[
    ['Nystatin 100,000 units/ml suspension','1ml QDS after food x 7/7 (30ml)','Hold in mouth, remove dentures. Continue 48h after healing.'],
    ['Miconazole 2% oral gel (Daktarin)','2.5ml QDS after food x 7/7 (1 tube)','Continue 7 days after healing. NOT with warfarin or statins.'],
    ['Fluconazole 50mg caps','1 OD x 7/7 (7)','Up to 14 days. Not with warfarin or statins.'],
    ['Aciclovir 200mg tabs','1 five times daily x 5/7 (25)','Severe herpes or immunocompromised.'],
    ['Aciclovir 5% cream','Apply 5 times daily x 5/7 (2g tube)','Cold sores, start at tingle.'],
   ]},
  ],
 },
 uk: {
  title: 'UK prescribing (adults, children where shown)',
  src: 'SDCEP Drug Prescribing for Dentistry 3rd ed (2016, updated 2021) and sdcepdentalprescribing.nhs.scot; SDCEP Antibiotic Prophylaxis against Infective Endocarditis 2nd ed (2026); NICE CG64; Delivering Better Oral Health (2021); BNF. Check the BNF for current details.',
  groups: [
   {name:'Antibiotics', note:'Only for spreading infection or systemic signs, or when drainage is not possible. Local measures first. Review at day 3. Not for pulpitis or dry socket (SDCEP).', rows:[
    ['Phenoxymethylpenicillin 250mg tabs','2 tabs (500mg) QDS x 5/7 (40)','First line. Severe: 1g QDS.'],
    ['Amoxicillin 500mg caps','1 TDS x 5/7 (15)','If QDS dosing is a problem. Severe: 1g TDS.'],
    ['Child 6 months-1 yr: Amoxicillin 125mg/5ml oral suspension SF','5ml (125mg) TDS x 5/7 (75ml)','Sugar-free. Severe infection: dose can be doubled (BNFc).'],
    ['Child 1-4 yrs: Amoxicillin 250mg/5ml oral suspension SF','5ml (250mg) TDS x 5/7 (75ml)','Sugar-free. Severe infection: dose can be doubled (BNFc).'],
    ['Child 5-17 yrs: Amoxicillin 250mg/5ml oral suspension SF','10ml (500mg) TDS x 5/7 (150ml)','Or 500mg caps if able to swallow. Severe infection: dose can be doubled (BNFc).'],
    ['Metronidazole 400mg tabs','1 TDS x 5/7 (15)','Penicillin allergy, or added for spreading infection. Pericoronitis/necrotising gingivitis: x 3/7 (9). No alcohol. Not with warfarin.'],
    ['Clarithromycin 250mg tabs','1 BD x 7/7 (14)','Penicillin allergy, severe. Not with warfarin or statins.'],
    ['Clindamycin 150mg caps','1 QDS x 5/7 (20)','Severe or non-responding only. C. difficile risk.'],
   ]},
   {name:'Endocarditis prophylaxis', note:'Not routine (NICE CG64). High-risk patients for extractions, oral surgery, I&D, perio/endo surgery, implants, after shared decision. 30-60 min before (SDCEP 2026).', rows:[
    ['Amoxicillin 500mg caps','4 caps (2g) stat (4), or 3g sachet','Child 50mg/kg, max 2g.'],
    ['Clarithromycin or azithromycin 500mg','1 tab stat (1)','Penicillin allergy. Child 15mg/kg. Clindamycin no longer advised.'],
   ]},
   {name:'Painkillers', rows:[
    ['Ibuprofen 400mg tabs','1 QDS after food x 5/7 (20)','Max 2.4g/day. NSAID cautions: GI, renal, asthma, anticoagulants, pregnancy.'],
    ['Paracetamol 500mg tabs','2 QDS x 5/7 (40)','Max 4g/day. Best combined with ibuprofen after XLA.'],
    ['Diclofenac 50mg tabs','1 TDS x 5/7 (15)','Max 150mg/day. NSAID cautions, CV risk.'],
   ]},
   {name:'Mouthwashes, topicals and fluoride', rows:[
    ['Chlorhexidine 0.2% mouthwash','10ml rinse 1 min BD (300ml)','Stains. 30 min apart from toothpaste.'],
    ['Benzydamine 0.15% rinse or spray','15ml every 1.5-3h PRN, max 7 days (300ml)','Dilute if it stings.'],
    ['Sodium fluoride 2800ppm toothpaste (Duraphat 2800)','Brush BD, spit don’t rinse (75ml)','High caries risk, age 10+.'],
    ['Sodium fluoride 5000ppm toothpaste (Duraphat 5000)','Brush TDS, spit don’t rinse (51g)','High caries risk, age 16+.'],
   ]},
   {name:'Antifungals and antivirals', rows:[
    ['Fluconazole 50mg caps','1 OD x 7/7 (7)','Up to 14 days. Not with warfarin or statins.'],
    ['Miconazole 20mg/g oral gel','Pea-sized amount QDS after food (80g)','Continue 7 days after healing. Not with warfarin or statins.'],
    ['Nystatin 100,000 units/ml','1ml QDS after food x 7/7 (30ml)','Continue 48h after healing.'],
    ['Miconazole 2% cream','Apply BD (20g)','Angular cheilitis. Continue 10 days after healing.'],
    ['Aciclovir 200mg tabs','1 five times daily x 5/7 (25)','Severe or immunocompromised.'],
    ['Aciclovir 5% cream','Apply 5 times daily x 5/7 (2g)','Cold sores.'],
   ]},
  ],
 },
};

// Extra search words, so a search finds a row even when the word isn't printed (e.g. "herpes", "painkiller").
export const TAGS = [
 [/amoxicillin|augmentin|co-amoxiclav|metronidazole|cephalexin|azithromycin|clarithromycin|doxycycline|clindamycin|phenoxymethylpenicillin/i,'antibiotic antibiotics infection abscess swelling cellulitis pericoronitis penicillin'],
 [/paracetamol|ibuprofen|mefenamic|etoricoxib|celecoxib|naproxen|diclofenac/i,'painkiller painkillers analgesic analgesia pain toothache post-op'],
 [/ibuprofen|mefenamic|etoricoxib|celecoxib|naproxen|diclofenac/i,'nsaid nsaids anti-inflammatory'],
 [/child|suspension/i,'child children kids paediatric pediatric paeds syrup liquid suspension'],
 [/aciclovir/i,'antiviral antivirals herpes cold sore shingles gingivostomatitis virus'],
 [/nystatin|miconazole|fluconazole/i,'antifungal antifungals candida candidosis thrush fungal denture stomatitis angular cheilitis'],
 [/chlorhexidine|benzydamine/i,'mouthwash rinse ulcer sore gums'],
 [/triamcinolone/i,'steroid ulcer aphthous lichen planus'],
 [/fluoride/i,'caries decay prevention toothpaste'],
];

// Source tags in brackets become coloured links. Key = text inside the brackets.
const CDSS_URL='https://www.ams.edu.sg/view-pdf.aspx?file=media%5c7397_fi_330.pdf&ofile=Use+of+Antibiotics+in+Dentistry+v.12122024.pdf';
export const LINKS = {
 'CDSS': CDSS_URL,
 'CDSS 2024': CDSS_URL,
 'HealthHub NSAIDs': 'https://healthhub.sg/a-z/medications/non-steroidal-anti-inflammatory-drugs-oral',
 'HealthHub metronidazole': 'https://www.healthhub.sg/a-z/medications/metronidazole',
 'ndf.gov.sg': 'https://www.ndf.gov.sg',
 'SDCEP': 'https://sdcepdentalprescribing.nhs.scot/',
 'SDCEP 2026': 'https://www.antibioticprophylaxis.sdcep.org.uk/',
 'NICE CG64': 'https://www.nice.org.uk/guidance/cg64',
 'BNFc': 'https://bnfc.nice.org.uk/drugs/amoxicillin/',
};
// Links for the sources line at the bottom of each table.
export const SRC_LINKS = {
 sg: [['CDSS Use of Antibiotics in Dentistry 2024', CDSS_URL], ['SDC Ethical Code', 'https://isomer-user-content.by.gov.sg/76/1e20f689-b063-4ed6-af4e-6e5e2e41e6cc/final-sdc-eceg-2018.pdf'], ['National Drug Formulary', 'https://www.ndf.gov.sg'], ['HealthHub NSAIDs', 'https://healthhub.sg/a-z/medications/non-steroidal-anti-inflammatory-drugs-oral'], ['HealthHub metronidazole', 'https://www.healthhub.sg/a-z/medications/metronidazole']],
 uk: [['SDCEP Drug Prescribing', 'https://sdcepdentalprescribing.nhs.scot/'], ['SDCEP IE prophylaxis 2026', 'https://www.antibioticprophylaxis.sdcep.org.uk/'], ['NICE CG64', 'https://www.nice.org.uk/guidance/cg64'], ['BNF', 'https://bnf.nice.org.uk/']],
};

// What each drug is used for in dentistry ("Use for" line in the Prescribing tab; searchable).
// [drug-name regex, text, optional {sg, uk} override]. Endocarditis rows use the group note instead.
export const IND = [
 [/^Child.*Amoxicillin/i, 'Child with dental abscess plus fever, spreading swelling or feeling unwell, when drainage alone is not enough.'],
 [/Amoxicillin/i, 'Acute dental or periodontal abscess with spreading cellulitis or systemic signs (fever, trismus, lymph nodes); pericoronitis with systemic signs; infection where drainage is not possible.', {sg:'First choice for acute dental or periodontal abscess with spreading cellulitis or systemic signs (fever, trismus, lymph nodes), or where drainage is not possible; pericoronitis with systemic signs (CDSS).'}],
 [/Phenoxymethylpenicillin/i, 'First choice for acute dental or periodontal abscess with spreading cellulitis or systemic signs; pericoronitis with systemic signs.'],
 [/Augmentin|Co-amoxiclav/i, 'Spreading dental infection not improving after 2-3 days on amoxicillin (with or without metronidazole).'],
 [/Metronidazole/i, 'Necrotising gingivitis/periodontitis; pericoronitis with systemic signs; added to amoxicillin for spreading or severe abscess (anaerobes).', {uk:'Necrotising gingivitis/periodontitis; pericoronitis with systemic signs; abscess in penicillin allergy; added to a penicillin for spreading infection.'}],
 [/Cephalexin/i, 'Same infections as amoxicillin when the patient has a non-severe penicillin allergy (CDSS).'],
 [/Azithromycin|Clarithromycin/i, 'Same infections as amoxicillin when penicillins (and cephalosporins) cannot be used.', {uk:'Same infections as a penicillin when the patient is penicillin allergic.'}],
 [/Doxycycline/i, 'Same infections as amoxicillin in patients with multiple antibiotic allergies (CDSS).'],
 [/Clindamycin/i, 'Severe or spreading infection in penicillin allergy, or not responding to first-line drugs.'],
 [/Paracetamol/i, 'Mild to moderate toothache and post-op pain; first choice when NSAIDs are unsuitable (asthma, stomach ulcer, kidney disease, pregnancy, anticoagulants).'],
 [/Ibuprofen/i, 'Inflammatory dental pain: pulpitis while awaiting treatment, post-XLA and surgical pain, pericoronitis, periapical pain, TMD/muscle pain.'],
 [/Diclofenac/i, 'Moderate inflammatory dental pain when ibuprofen is not enough: post-op, pericoronitis, TMD.'],
 [/Mefenamic/i, 'Mild to moderate dental and post-op pain.'],
 [/Etoricoxib/i, 'Moderate to severe acute pain after dental surgery, e.g. surgical XLA, third molars, implants (licensed for this).'],
 [/Celecoxib/i, 'Acute post-op dental pain when stomach risk with other NSAIDs is a concern (not heart disease).'],
 [/Naproxen/i, 'Acute dental and post-op pain; TMD and muscle pain.'],
 [/Chlorhexidine/i, 'Necrotising gingivitis (with debridement); post-op plaque control when brushing is hard; pericoronitis; short-term gingivitis control; denture stomatitis (soak dentures).'],
 [/Benzydamine/i, 'Painful mouth: ulcers, herpetic gingivostomatitis, mucositis, post-op soreness, pericoronitis.'],
 [/Triamcinolone/i, 'Recurrent aphthous ulcers; symptomatic oral lichen planus; non-infected traumatic ulcers.'],
 [/Nystatin/i, 'Pseudomembranous candidosis (thrush), erythematous candidosis, denture stomatitis.'],
 [/Miconazole.*gel|oral gel/i, 'Oral candidosis, denture stomatitis (apply to denture fit surface), angular cheilitis.'],
 [/Miconazole.*cream/i, 'Angular cheilitis.'],
 [/Fluconazole/i, 'Candidosis or denture stomatitis not responding to topical treatment, or in immunocompromised patients.'],
 [/Aciclovir.*tabs/i, 'Primary herpetic gingivostomatitis (start within 72h of onset, or any time if immunocompromised); severe recurrent herpes.'],
 [/Aciclovir.*cream/i, 'Herpes labialis (cold sores), start at the tingle.'],
 [/fluoride/i, 'High caries risk: multiple active lesions, dry mouth, orthodontic appliances, root caries.'],
];
export function indicationFor(drug, region, group){
 if (/Endocarditis/i.test(group||'')) return 'Highest-risk cardiac patients before invasive dental procedures (see note above).';
 for (const [re, t, o] of IND) if (re.test(drug)) return (o && o[region]) || t;
 return '';
}
