// Prescribing quick reference shown from the ⋯ menu. One table per region.
// Each row: [drug (brand), prescription line as it goes in the note, cautions].
// Adult doses unless stated. Last reviewed Dec 2026. Always check the current product insert / formulary.

export const RX = {
 sg: {
  title: 'Singapore prescribing (adults, children where shown)',
  src: 'Choice, indications and duration: CDSS/AMS "Use of Antibiotics in Dentistry" (Dec 2024), which adopts AHA 2021 for endocarditis. Doses: HSA-registered product information / Singapore National Drug Formulary (ndf.gov.sg). Cautions: HealthHub medication leaflets. SDC Ethical Code: label "For dental treatment only" and explain purpose, contraindications and side effects.',
  groups: [
   {name:'Antibiotics', note:'Only with systemic signs (fever, malaise, spreading cellulitis, trismus, dysphagia, lymph nodes) or when drainage is not possible. Remove the cause first. 3-7 days, review at day 2-3. Not for pulpitis, localised abscess without systemic signs, dry socket or routine XLA (CDSS).', rows:[
    ['Amoxicillin 500mg caps','1 TDS x 5/7 (15)','Check penicillin allergy. Severe: 1g TDS.'],
    ['Child: Amoxicillin 125mg/5ml oral suspension','__ml TDS x 5/7 (dose 20-40mg/kg/day split TDS)','Dose by weight (HSA label), max 500mg a dose. ml = mg ÷ 25. Shake, keep in fridge. Sugar-free if available.'],
    ['Child: Amoxicillin 250mg/5ml oral suspension (forte)','__ml TDS x 5/7 (dose 20-40mg/kg/day split TDS)','Older or heavier children. ml = mg ÷ 50, e.g. 20kg at 40mg/kg/day = 5.3ml TDS.'],
    ['Co-amoxiclav (Augmentin) 625mg tabs','1 TDS x 5/7 (15)','Penicillin. 1g BD also licensed. Diarrhoea, liver caution.'],
    ['Metronidazole (Flagyl) 400mg tabs','1 TDS x 5/7 (15)','No alcohol during and 3 days after (HealthHub metronidazole). Interacts with warfarin.'],
    ['Cephalexin (Keflex) 500mg caps','1 QDS x 5/7 (20)','Not if penicillin allergy was anaphylaxis, angioedema or urticaria.'],
    ['Azithromycin (Zithromax) 500mg tabs','1 OD x 3/7 (3)','QT caution.'],
    ['Clarithromycin (Klacid) 250mg tabs','1 BD x 7/7 (14)','Not with statins or warfarin. QT caution.'],
    ['Doxycycline 100mg caps','2 stat, then 1 OD x 5/7 (7)','Not in pregnancy; children only short courses (CDSS). Take upright with water.'],
    ['Clindamycin 150mg caps','2 QDS x 5/7 (40)','C. difficile diarrhoea risk. Avoid in children (CDSS).'],
   ]},
   {name:'Endocarditis prophylaxis', note:'Highest-risk cardiac patients only (prosthetic/repaired valve, previous IE, certain congenital heart disease) for procedures manipulating gingiva or periapex or perforating mucosa. Single dose 30-60 min before (CDSS 2024).', rows:[
    ['Amoxicillin 500mg caps','4 caps (2g) stat, 30-60 min pre-op (4)','Child 50mg/kg.'],
    ['Cephalexin 500mg caps','4 caps (2g) stat (4)','Penicillin allergy, not anaphylaxis/angioedema/urticaria. Child 50mg/kg.'],
    ['Azithromycin or clarithromycin 500mg','1 tab (500mg) stat (1)','Penicillin allergy. Child 15mg/kg.'],
    ['Doxycycline 100mg','1 cap (100mg) stat (1)','Penicillin allergy. Not in pregnancy.'],
   ]},
   {name:'Painkillers', note:'NSAID cautions (HealthHub NSAIDs): stomach ulcer/bleeding, asthma, kidney or heart disease, stroke, blood thinners, ACE inhibitors/ARBs, diuretics, oral steroids, pregnancy.', rows:[
    ['Paracetamol (Panadol) 500mg tabs','2 QDS PRN x 5/7 (40)','Max 4g/day. Liver disease, heavy alcohol: lower dose. No other paracetamol products.'],
    ['Ibuprofen (Brufen/Nurofen) 400mg tabs','1 TDS after food x 5/7 (15)','Up to QDS, max 2.4g/day. Best combined with paracetamol after XLA.'],
    ['Mefenamic acid (Ponstan) 500mg tabs','1 TDS after food x 5/7 (15)','Max 7 days.'],
    ['Etoricoxib (Arcoxia) 90mg tabs','1 OD x 5/7 (5)','Max 8 days. Not with uncontrolled high BP, heart disease or stroke.'],
    ['Celecoxib (Celebrex) 200mg caps','2 stat, then 1 BD x 5/7 (12)','Not with sulfonamide allergy or heart disease. Max 400mg/day after day 1.'],
    ['Naproxen sodium (Synflex) 275mg tabs','2 stat, then 1 TDS after food x 5/7 (17)','Max 1375mg/day.'],
   ]},
   {name:'Mouthwashes and topicals', rows:[
    ['Chlorhexidine 0.12% mouthwash (e.g. Oradex)','15ml rinse 1 min BD x 7/7 (1 bottle)','Stains, alters taste. 30 min apart from toothpaste. Rare allergy.'],
    ['Benzydamine 0.15% (Difflam) rinse','15ml rinse every 1.5-3h PRN x 7/7 (1 bottle)','Stinging: dilute with water. Max 7 days.'],
    ['Triamcinolone 0.1% oral paste (Kenalog in Orabase / Oracort)','Thin layer BD-TDS after meals and at night (1 tube)','Not for infected lesions. Can cause candida.'],
   ]},
   {name:'Antifungals and antivirals', rows:[
    ['Nystatin 100,000 units/ml suspension','1ml QDS after food x 7/7 (30ml)','Hold in mouth, remove dentures. Continue 48h after healing.'],
    ['Miconazole 2% oral gel (Daktarin)','2.5ml QDS after food x 7/7 (1 tube)','Continue 7 days after healing. NOT with warfarin or statins.'],
    ['Fluconazole 50mg caps','1 OD x 7/7 (7)','Up to 14 days. Not with warfarin or statins.'],
    ['Aciclovir 200mg tabs','1 five times daily x 5/7 (25)',''],
    ['Aciclovir 5% cream','Apply 5 times daily x 5/7 (2g tube)',''],
   ]},
  ],
 },
 uk: {
  title: 'UK prescribing (adults, children where shown)',
  src: 'SDCEP Drug Prescribing for Dentistry 3rd ed (2016, updated 2021) and sdcepdentalprescribing.nhs.scot; SDCEP Antibiotic Prophylaxis against Infective Endocarditis 2nd ed (2026); NICE CG64; Delivering Better Oral Health (2021); BNF. Check the BNF for current details.',
  groups: [
   {name:'Antibiotics', note:'Only for spreading infection or systemic signs, or when drainage is not possible. Local measures first. Review at day 3. Not for pulpitis or dry socket (SDCEP).', rows:[
    ['Phenoxymethylpenicillin 250mg tabs','2 tabs (500mg) QDS x 5/7 (40)','Severe: 1g QDS.'],
    ['Amoxicillin 500mg caps','1 TDS x 5/7 (15)','Severe: 1g TDS.'],
    ['Child 6 months-1 yr: Amoxicillin 125mg/5ml oral suspension SF','5ml (125mg) TDS x 5/7 (75ml)','Severe: dose can be doubled (BNFc).'],
    ['Child 1-4 yrs: Amoxicillin 250mg/5ml oral suspension SF','5ml (250mg) TDS x 5/7 (75ml)','Severe: dose can be doubled (BNFc).'],
    ['Child 5-17 yrs: Amoxicillin 250mg/5ml oral suspension SF','10ml (500mg) TDS x 5/7 (150ml)','Or 500mg caps. Severe: dose can be doubled (BNFc).'],
    ['Metronidazole 400mg tabs','1 TDS x 5/7 (15)','Pericoronitis/necrotising gingivitis: x 3/7 (9). No alcohol. Not with warfarin.'],
    ['Clarithromycin 250mg tabs','1 BD x 7/7 (14)','Not with warfarin or statins.'],
    ['Clindamycin 150mg caps','1 QDS x 5/7 (20)','C. difficile risk.'],
   ]},
   {name:'Endocarditis prophylaxis', note:'Not routine (NICE CG64). High-risk patients for extractions, oral surgery, I&D, perio/endo surgery, implants, after shared decision. 30-60 min before (SDCEP 2026).', rows:[
    ['Amoxicillin 500mg caps','4 caps (2g) stat (4), or 3g sachet','Child 50mg/kg, max 2g.'],
    ['Clarithromycin or azithromycin 500mg','1 tab stat (1)','Penicillin allergy. Child 15mg/kg. Clindamycin no longer advised.'],
   ]},
   {name:'Painkillers', note:'NSAID cautions: stomach ulcer/bleeding, asthma, kidney or heart disease, anticoagulants, pregnancy.', rows:[
    ['Ibuprofen 400mg tabs','1 QDS after food x 5/7 (20)','Max 2.4g/day.'],
    ['Paracetamol 500mg tabs','2 QDS x 5/7 (40)','Max 4g/day. Best combined with ibuprofen after XLA.'],
    ['Diclofenac 50mg tabs','1 TDS x 5/7 (15)','Max 150mg/day. Higher CV risk.'],
   ]},
   {name:'Mouthwashes, topicals and fluoride', rows:[
    ['Chlorhexidine 0.2% mouthwash','10ml rinse 1 min BD (300ml)','Stains. 30 min apart from toothpaste.'],
    ['Benzydamine 0.15% rinse or spray','15ml every 1.5-3h PRN, max 7 days (300ml)','Dilute if it stings.'],
    ['Sodium fluoride 2800ppm toothpaste (Duraphat 2800)','Brush BD, spit don’t rinse (75ml)','Age 10+.'],
    ['Sodium fluoride 5000ppm toothpaste (Duraphat 5000)','Brush TDS, spit don’t rinse (51g)','Age 16+.'],
   ]},
   {name:'Antifungals and antivirals', rows:[
    ['Fluconazole 50mg caps','1 OD x 7/7 (7)','Up to 14 days. Not with warfarin or statins.'],
    ['Miconazole 20mg/g oral gel','Pea-sized amount QDS after food (80g)','Continue 7 days after healing. Not with warfarin or statins.'],
    ['Nystatin 100,000 units/ml','1ml QDS after food x 7/7 (30ml)','Continue 48h after healing.'],
    ['Miconazole 2% cream','Apply BD (20g)','Continue 10 days after healing.'],
    ['Aciclovir 200mg tabs','1 five times daily x 5/7 (25)',''],
    ['Aciclovir 5% cream','Apply 5 times daily x 5/7 (2g)',''],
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
 'SDCEP MRONJ': 'https://www.sdcep.org.uk/published-guidance/medication-related-osteonecrosis-of-the-jaw/',
 'SMJ 2018': 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6119741',
 'TTSH': 'https://www.nhghealth.com.sg/find-care/HealthLibrary/dental-advice-for-patients-on-antiresorptive-medications-tan-tock-seng-hospital',
 'IADT 2020': 'https://iadt-dentaltrauma.org/for-professionals.html',
 'NDCS': 'https://www.ndcs.com.sg/symptoms-treatments/dental-trauma-in-children',
};
// Links for the sources line at the bottom of each table.
export const SRC_LINKS = {
 sg: [['CDSS Use of Antibiotics in Dentistry 2024', CDSS_URL], ['SDC Ethical Code', 'https://isomer-user-content.by.gov.sg/76/1e20f689-b063-4ed6-af4e-6e5e2e41e6cc/final-sdc-eceg-2018.pdf'], ['National Drug Formulary', 'https://www.ndf.gov.sg'], ['HealthHub NSAIDs', 'https://healthhub.sg/a-z/medications/non-steroidal-anti-inflammatory-drugs-oral'], ['HealthHub metronidazole', 'https://www.healthhub.sg/a-z/medications/metronidazole']],
 uk: [['SDCEP Drug Prescribing', 'https://sdcepdentalprescribing.nhs.scot/'], ['SDCEP IE prophylaxis 2026', 'https://www.antibioticprophylaxis.sdcep.org.uk/'], ['NICE CG64', 'https://www.nice.org.uk/guidance/cg64'], ['BNF', 'https://bnf.nice.org.uk/']],
};

// What each drug is used for in dentistry ("Use for" line; searchable). Kept short: the group note above
// each table already gives the shared criteria (e.g. when antibiotics are justified), so it isn't repeated here.
// [drug-name regex, text, optional {sg, uk} override]. Endocarditis rows have no line: the group note covers them.
export const IND = [
 [/^Child.*Amoxicillin/i, 'Child with dental abscess plus systemic signs.'],
 [/Amoxicillin/i, 'First choice: acute dental/periodontal abscess, pericoronitis.', {uk:'Abscess or pericoronitis when QDS penicillin V is impractical.'}],
 [/Phenoxymethylpenicillin/i, 'First choice: acute dental/periodontal abscess, pericoronitis.'],
 [/Augmentin|Co-amoxiclav/i, 'Not improving after 2-3 days on amoxicillin.'],
 [/Metronidazole/i, 'Necrotising gingivitis; pericoronitis; add to amoxicillin for severe or spreading infection.', {uk:'Necrotising gingivitis; pericoronitis; penicillin allergy; add to a penicillin if spreading.'}],
 [/Cephalexin/i, 'Penicillin allergy (non-severe) (CDSS).'],
 [/Azithromycin/i, 'Penicillins and cephalosporins both unsuitable (CDSS).'],
 [/Clarithromycin/i, 'Alternative to azithromycin.', {uk:'Penicillin allergy.'}],
 [/Doxycycline/i, 'Multiple antibiotic allergies (CDSS).'],
 [/Clindamycin/i, 'Severe infection with penicillin allergy, or not responding.'],
 [/Paracetamol/i, 'Mild to moderate pain; when NSAIDs are unsuitable.'],
 [/Ibuprofen/i, 'Inflammatory pain: pulpitis, post-XLA/surgery, pericoronitis, TMD. Best with paracetamol.'],
 [/Diclofenac/i, 'Inflammatory pain not controlled by ibuprofen.'],
 [/Mefenamic/i, 'Mild to moderate dental and post-op pain.'],
 [/Etoricoxib/i, 'Moderate to severe pain after surgical XLA, third molars, implants.'],
 [/Celecoxib/i, 'Post-op pain when stomach risk is a concern.'],
 [/Naproxen/i, 'Post-op pain; TMD and muscle pain.'],
 [/Chlorhexidine/i, 'Necrotising gingivitis, pericoronitis, post-op when brushing is hard, denture soak.'],
 [/Benzydamine/i, 'Painful ulcers, gingivostomatitis, mucositis, post-op soreness.'],
 [/Triamcinolone/i, 'Aphthous ulcers; symptomatic lichen planus.'],
 [/Nystatin/i, 'Thrush, erythematous candidosis, denture stomatitis.'],
 [/Miconazole.*gel|oral gel/i, 'Candidosis, denture stomatitis (apply to denture), angular cheilitis.'],
 [/Miconazole.*cream/i, 'Angular cheilitis.'],
 [/Fluconazole/i, 'Candidosis not responding to topicals, or immunocompromised.'],
 [/Aciclovir.*tabs/i, 'Primary herpetic gingivostomatitis (within 72h), severe herpes, immunocompromised.'],
 [/Aciclovir.*cream/i, 'Cold sores, start at the tingle.'],
 [/fluoride/i, 'High caries risk, root caries, dry mouth, ortho appliances.'],
];
export function indicationFor(drug, region, group){
 if (/Endocarditis/i.test(group||'')) return '';
 for (const [re, t, o] of IND) if (re.test(drug)) return (o && o[region]) || t;
 return '';
}
