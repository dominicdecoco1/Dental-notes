// Quick-reference tabs (⋯ menu): MRONJ and Dental trauma.
// Each item: {name, group, tags, region?: 'uk'|'sg', parts: [[label, text]]}. A text can be a string or {sg, uk}.
// Source tags in brackets, e.g. "(SDCEP MRONJ)", become links via LINKS in prescribing.js.
// Paraphrased from the cited guidance plus Brandon's own study notes. Last reviewed Dec 2026.
// Singapore mode cites Singapore sources only; trauma follows IADT 2020 in both regions (no Singapore-specific
// trauma guideline was found; NDCS patient advice is consistent with it).

export const REFS = {
 mronj: {
  title: 'MRONJ',
  hint: 'Tap a topic to open it.',
  src: {
   sg: 'Singapore: Chan et al, "MRONJ in osteoporotic patients: prevention and management", Singapore Med J 2018;59(2):70-5 (SMJ 2018); TTSH dental advice for patients on antiresorptives (TTSH). Plus your MRONJ notes.',
   uk: 'UK: SDCEP "Oral Health Management of Patients at Risk of MRONJ" (2017, still current) (SDCEP MRONJ). Plus your MRONJ notes.',
  },
  items: [
   {name:'What counts as MRONJ', group:'Basics', tags:'definition diagnosis exposed bone', parts:[
    ['Definition', 'Exposed bone, or bone that can be probed through a fistula, in the jaws for more than 8 weeks; current or past antiresorptive or anti-angiogenic drug; no radiotherapy to the jaws or jaw metastases.'],
    ['Signs', 'Non-healing socket, exposed bone, pain, swelling, pus, loose teeth, numb lip, sinus tract. Can occur spontaneously.'],
   ]},
   {name:'Drugs to ask about', group:'Basics', tags:'bisphosphonate alendronate fosamax risedronate actonel ibandronate zoledronic aclasta zometa denosumab prolia xgeva bevacizumab sunitinib antiresorptive antiangiogenic', parts:[
    ['Bisphosphonates', 'Alendronate (Fosamax, weekly tab), risedronate (Actonel), ibandronate (tab or 3-monthly IV), zoledronic acid (Aclasta yearly IV for osteoporosis; Zometa 3-4 weekly for cancer). Stay in bone for years (alendronate half-life about 10 years).'],
    ['Denosumab', 'Prolia 6-monthly injection (osteoporosis); Xgeva monthly (cancer). Effect wears off within about 6 months of stopping.'],
    ['Anti-angiogenics', 'Cancer drugs such as bevacizumab and sunitinib: count as higher risk.'],
    ['Record', 'Drug, reason (osteoporosis or cancer), how long, steroids, last dose/injection date.'],
   ]},
   {name:'Risk level', group:'Assess', tags:'low risk high risk category steroids cancer duration', parts:[
    ['Lower risk', {uk:'Osteoporosis or other non-cancer bone disease on oral bisphosphonates, or quarterly/yearly IV bisphosphonates, for under 5 years; or denosumab for osteoporosis; and NOT on systemic steroids (SDCEP MRONJ).', sg:'Oral bisphosphonates for osteoporosis: risk about 0.02-0.07% (SMJ 2018).'}],
    ['Higher risk', {uk:'Bisphosphonates for osteoporosis for 5 years or more; any antiresorptive plus systemic steroids; cancer patients on antiresorptive or anti-angiogenic drugs; previous MRONJ (SDCEP MRONJ).', sg:'Oral bisphosphonates for over 4 years, IV bisphosphonates and denosumab carry more risk; cancer doses the most (SMJ 2018).'}],
    ['Adds risk', 'Dental infection, extractions and other invasive treatment, ill-fitting dentures (constant mucosal trauma), systemic steroids, chemotherapy, diabetes, smoking, older age, dialysis.'],
   ]},
   {name:'Before the drug starts', group:'Prevent', tags:'dental clearance screening prevention before starting', parts:[
    ['Aim', {uk:'Get the patient dentally fit before or as the drug starts, without delaying urgent cancer treatment. Remove teeth with poor prognosis early (SDCEP MRONJ).', sg:'Dental clearance before starting; allow about a month to treat acute problems, infections and periodontal disease (SMJ 2018; TTSH).'}],
    ['Prevention', 'OHI, high-fluoride toothpaste if caries risk, diet advice, check dentures fit, stop smoking, regular check-ups. Tell the patient about MRONJ and to report any exposed bone or non-healing area.'],
   ]},
   {name:'Extractions and invasive treatment', group:'Treat', tags:'extraction xla surgery invasive drug holiday antibiotics chlorhexidine consent', parts:[
    ['First', 'Consider alternatives to extraction where possible (e.g. RCT, or decoronation and retaining the root).'],
    ['Where', {uk:'Lower- and higher-risk non-cancer patients can be treated in primary care. Cancer patients: liaise with their oncology team/specialist (SDCEP MRONJ).', sg:'Routine and invasive treatment can usually be done in primary dental care (SMJ 2018).'}],
    ['How', 'Consent including MRONJ risk. Atraumatic extraction, smooth sharp bone, close the socket where possible.'],
    ['Drug holiday', {uk:'Not recommended by SDCEP; do not ask the patient to stop their drug (SDCEP MRONJ).', sg:'Only decided with the prescribing doctor. AAOMS suggests at least 2 months off before extraction for long-term users, but benefit is unproven and it may be unsafe with high fracture risk (SMJ 2018).'}],
    ['Antibiotics / CHX', {uk:'Not routinely needed just because of MRONJ risk (SDCEP MRONJ).', sg:'Prophylactic antibiotics not needed unless another condition requires them (SMJ 2018).'}],
    ['Review', 'Check healing; if the socket has not healed by 8 weeks, treat as suspected MRONJ and refer.'],
   ]},
   {name:'Implants', group:'Treat', tags:'implant', parts:[
    ['Advice', {uk:'Higher-risk and cancer patients: avoid implants. Lower risk: discuss and record the MRONJ risk.', sg:'Avoid implants in cancer patients on these drugs. Oral bisphosphonates under 5 years for osteoporosis have not been linked to more implant problems (SMJ 2018).'}],
   ]},
   {name:'Suspected MRONJ', group:'Refer', tags:'refer referral exposed bone management', parts:[
    ['Do', {uk:'Refer to oral surgery/OMFS. Meanwhile: CHX rinse, pain relief, antibiotics only if infected; smooth sharp edges, no surgical debridement in practice. Tell the GP/prescriber (SDCEP MRONJ).', sg:'No elective dental surgery. Refer promptly to an oral and maxillofacial surgeon (e.g. NDCS or hospital OMS). Treatment ranges from monitoring to debridement or resection (SMJ 2018).'}],
   ]},
  ],
 },
 trauma: {
  title: 'Dental trauma',
  hint: 'Tap an injury to open it. Follow-up = clinical and radiographic review.',
  src: {
   sg: 'IADT Dental Trauma Guidelines 2020 (IADT 2020), international: no Singapore-specific trauma guideline found. NDCS patient advice on avulsion and trauma in children (NDCS). Plus your Paeds Dental Trauma Symposium notes.',
   uk: 'IADT Dental Trauma Guidelines 2020 (IADT 2020) and the Dental Trauma Guide. Plus your Paeds Dental Trauma Symposium notes.',
  },
  items: [
   {name:'History and exam (all injuries)', group:'Assess', tags:'history examination radiograph trauma stamp tetanus safeguarding head injury', parts:[
    ['History', 'When (time since injury), where (soil: tetanus), how (does the story fit? safeguarding). Loss of consciousness, vomiting, headache: medical/A&E first. Missing fragment: inhaled? (chest x-ray).'],
    ['Trauma stamp', 'For 12-22 (and 32-42): colour, TTP, mobility, EPT, ethyl chloride (baseline; may read negative at first), apex open or closed. No sensibility tests on primary teeth.'],
    ['Radiographs', 'Periapical plus 2 different angulations, upper standard occlusal; soft-tissue view of the lip for fragments. Photos recommended.'],
    ['Splint', 'Passive, flexible (e.g. 0.4mm wire or nylon line with composite), off the gingiva, leaving palatal access for endo.'],
    ['Aftercare', 'Soft diet, soft brush, CHX 0.12-0.2% BD for 1-2 weeks, avoid contact sport; tetanus check if contaminated.'],
   ]},
   {name:'Avulsion: first aid (phone advice)', group:'Permanent teeth', tags:'avulsion knocked out first aid storage milk replant phone', parts:[
    ['Advice', {sg:'Pick up by the crown, not the root. If dirty, rinse briefly (under 10 s) in milk, saline or cold water. Replant at once and bite on gauze. Never replant a baby tooth (NDCS).', uk:'Pick up by the crown, not the root. If dirty, rinse briefly in milk, saline or saliva. Replant at once and bite on gauze. Never replant a baby tooth (IADT 2020).'}],
    ['If not possible', 'Store in milk (best), then HBSS, saliva (spit in a cup) or saline. Not water if anything else is available; never dry or in tissue. Come in immediately: under 30 minutes is best.'],
   ]},
   {name:'Avulsion: in the surgery', group:'Permanent teeth', tags:'avulsion replant splint root canal antibiotics extra-oral dry time', parts:[
    ['Treat', 'Already replanted: leave it, clean, check position. Not replanted: rinse root with saline, irrigate socket, replant under LA. Even after over 60 min dry, replant (expect ankylosis).'],
    ['Splint', 'Flexible splint 2 weeks.'],
    ['Endo', 'Closed apex: start RCT within 2 weeks (CaOH dressing). Open apex: may revascularise; monitor, RCT/regenerative endo if it necroses.'],
    ['Meds', 'Systemic antibiotics (e.g. amoxicillin, child dose by weight), tetanus check, CHX rinse.'],
    ['Follow-up', '2 wk (splint off), 4 wk, 3 m, 6 m, 1 y, then yearly for at least 5 y.'],
   ]},
   {name:'Enamel or enamel-dentine fracture', group:'Permanent teeth', tags:'crown fracture uncomplicated ed# enamel dentine fragment', parts:[
    ['Treat', 'Enamel only: smooth or bond fragment. Dentine: cover dentine (GI or bonded composite; CaOH liner if close to pulp), then composite or re-bond the fragment.'],
    ['Follow-up', '6-8 wk and 1 y.'],
   ]},
   {name:'Complicated crown fracture (pulp exposed)', group:'Permanent teeth', tags:'edp# pulp exposure cvek pulpotomy complicated crown fracture', parts:[
    ['Treat', 'Immature or vital: partial (Cvek) pulpotomy. Under LA and dam, remove 1-3mm of pulp, saline, haemostasis with damp pledget, cover with non-setting CaOH, MTA or Biodentine, seal and composite. Mature with other injuries or old exposure: pulpectomy/RCT.'],
    ['Follow-up', '6-8 wk, 3 m, 6 m, 1 y.'],
   ]},
   {name:'Crown-root fracture', group:'Permanent teeth', tags:'crown root fracture', parts:[
    ['Treat', 'Emergency: stabilise the loose fragment to the tooth, or remove it and cover exposed pulp/dentine. Later options: restore, RCT and post crown, ortho or surgical extrusion, decoronation, extraction.'],
    ['Follow-up', '6-8 wk, 3 m, 6 m, 1 y, then yearly for 5 y.'],
   ]},
   {name:'Root fracture', group:'Permanent teeth', tags:'root fracture splint', parts:[
    ['Treat', 'Reposition the coronal fragment and splint. Monitor the pulp; if it necroses, RCT the coronal part only.'],
    ['Splint', '4 weeks; up to 4 months if the fracture is near the neck of the tooth.'],
    ['Follow-up', '4 wk (splint off), 6-8 wk, 4 m, 6 m, 1 y, then yearly for 5 y.'],
   ]},
   {name:'Alveolar fracture', group:'Permanent teeth', tags:'alveolar bone fracture segment', parts:[
    ['Treat', 'Reposition the segment under LA and splint; suture gingiva. Check the occlusion.'],
    ['Splint', '4 weeks.'],
    ['Follow-up', '4 wk (splint off), 6-8 wk, 4 m, 6 m, 1 y, then yearly for 5 y.'],
   ]},
   {name:'Concussion', group:'Permanent teeth', tags:'concussion tender not mobile', parts:[
    ['Signs', 'Tender to touch or percussion, not mobile or displaced.'],
    ['Treat', 'None. Monitor the pulp.'],
    ['Follow-up', '4 wk and 1 y.'],
   ]},
   {name:'Subluxation', group:'Permanent teeth', tags:'subluxation mobile loose not displaced', parts:[
    ['Signs', 'Mobile, not displaced; may bleed from the gingival crevice.'],
    ['Treat', 'Usually none. Flexible splint for up to 2 weeks only for comfort.'],
    ['Follow-up', '2 wk, 12 wk, 6 m, 1 y.'],
   ]},
   {name:'Extrusive luxation', group:'Permanent teeth', tags:'extrusion extruded longer', parts:[
    ['Treat', 'Reposition gently under LA and splint. Mature tooth: pulp necrosis likely, so RCT if signs appear.'],
    ['Splint', '2 weeks.'],
    ['Follow-up', '2 wk (splint off), 4 wk, 8 wk, 12 wk, 6 m, 1 y, then yearly for 5 y.'],
   ]},
   {name:'Lateral luxation', group:'Permanent teeth', tags:'lateral luxation displaced locked metallic', parts:[
    ['Signs', 'Displaced (often crown palatal), locked in bone, metallic percussion note.'],
    ['Treat', 'Disimpact and reposition under LA, then splint. Mature apex: RCT if necrosis.'],
    ['Splint', '4 weeks.'],
    ['Follow-up', '2 wk, 4 wk (splint off), 8 wk, 12 wk, 6 m, 1 y, then yearly for 5 y.'],
   ]},
   {name:'Intrusive luxation', group:'Permanent teeth', tags:'intrusion intruded pushed in', parts:[
    ['Immature', 'Let it re-erupt on its own whatever the depth; if no movement in 4 weeks, ortho repositioning.'],
    ['Mature', 'Under 3mm: let it re-erupt; if none in 8 weeks, reposition surgically (splint 4 wk) or orthodontically. 3-7mm: surgical (preferred) or ortho. Over 7mm: surgical.'],
    ['Endo', 'Mature tooth: pulp almost always necroses: start RCT within 2 weeks (CaOH dressing) to prevent resorption.'],
    ['Follow-up', '2 wk, 4 wk, 8 wk, 12 wk, 6 m, 1 y, then yearly for 5 y.'],
   ]},
   {name:'Primary teeth: key rules', group:'Primary teeth', tags:'primary baby deciduous child successor', parts:[
    ['Rules', {sg:'Protect the developing successor. Never replant an avulsed primary tooth (NDCS). Sensibility tests are unreliable.', uk:'Protect the developing successor. Never replant an avulsed primary tooth (IADT 2020). Sensibility tests are unreliable.'}],
    ['Aftercare', 'Soft diet, brush with soft brush, CHX on a swab or gauze BD for 1 week. Warn parents about colour change, swelling or a sinus.'],
   ]},
   {name:'Primary: fractures', group:'Primary teeth', tags:'primary crown fracture root fracture', parts:[
    ['Crown', 'Smooth or restore (GI/composite). Pulp exposed: partial pulpotomy if cooperative, otherwise extract.'],
    ['Root', 'Not displaced: monitor. Coronal fragment displaced: extract it, leave the apical part to resorb.'],
   ]},
   {name:'Primary: luxations and avulsion', group:'Primary teeth', tags:'primary luxation intrusion extrusion lateral avulsion concussion subluxation', parts:[
    ['Concussion / subluxation', 'Monitor only.'],
    ['Extrusion', 'Under 3mm in an immature tooth: gently reposition or leave. Severe or nearly exfoliating: extract.'],
    ['Lateral luxation', 'No occlusal interference: let it reposition on its own (usually within 6 months). Interference: gentle repositioning under LA or slight grinding. Severe: extract.'],
    ['Intrusion', 'Usually re-erupts within 6 months: monitor. Extract only if pushed into the successor or infected.'],
    ['Avulsion', 'Do not replant.'],
    ['Follow-up', 'Typically 1 wk, 6-8 wk and 1 y; longer for intrusion and avulsion (check the successor erupts).'],
   ]},
  ],
 },
};
