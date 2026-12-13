# Smart Notes clinical knowledge base

What the note writer is told about guidelines, in plain language. The rules themselves live in `knowledge.js`.
They are short paraphrases with a source, not copies of the guidelines. Last reviewed December 2026.

## How it is used
- After the app works out the appointment type, it sends only the rules for that type, plus any rule whose
  trigger words appear in the dictation (e.g. "apixaban", "alendronic acid", "prosthetic valve"). At most 8 rules.
- The note itself still contains only what was said. The rules are used for two things:
  1. **Prescription format**: `Rx: Amoxicillin 500mg caps, 1 TDS x 5/7 (15)`. Say "usual course" to get the standard regimen.
  2. **Guideline checks**: up to 4 short reminders (3 in Singapore mode) shown in a yellow box under the note. They are never copied.
- Singapore mode drops UK-only rules (NICE recall, BPE, FGDP radiographs, DBOH fluoride, NICE TA1) and keeps universal clinical ones.

## Rules and sources
| Rule | When it is used | Region | Source |
|---|---|---|---|
| Anticoagulants and antiplatelets (INR, DOAC dose timing, never-stop list, haemostasis) | drug names said | All | SDCEP Anticoagulants & Antiplatelets 2nd ed (2022) |
| MRONJ risk category and extraction advice | antiresorptive/anti-angiogenic drug, osteoporosis, myeloma | All | SDCEP MRONJ (extant 2024) |
| Infective endocarditis prophylaxis (who, which procedures, amoxicillin 2g/3g, clarithromycin/azithromycin 500mg) | valve, previous IE, congenital heart | All | NICE CG64; SDCEP IE 2nd ed (March 2026) |
| Head and neck radiotherapy (ORN) | radiotherapy said | All | SDCEP ORN principle |
| Penicillin allergy alternatives | allergy said | All | SDCEP Drug Prescribing 3rd ed |
| Drug interactions and cautions (metronidazole, azoles, macrolides, NSAIDs, pregnancy) | drug or condition said | All | SDCEP Drug Prescribing; BNF |
| Long-term steroids, diabetes | said | All | BNF; BSP grading |
| Antibiotics for dental infection, with adult and child regimens | emergency, reviews, infection words | All | SDCEP Drug Prescribing 3rd ed + 2021 update |
| Analgesia (ibuprofen 400mg QDS + paracetamol 1g QDS) | emergency, extractions, implants | All | SDCEP; FDS 2021 |
| Antifungals, antivirals | denture fit/review, candida/herpes words | All | SDCEP Drug Prescribing |
| Recall intervals (adults 3-24m, under 18 3-12m) | recall | UK | NICE CG19; SDCEP OHAR |
| BPE codes and management, BSP 2017 staging/grading | recall, review | UK | BSP 2019; SDCEP Periodontal |
| Radiograph justification, grading, bitewing intervals | recall, emergency, 8s, implants | UK | FGDP Selection Criteria 2018 |
| Oral cancer red flags and referral | exams, reviews, lesion words | All | NICE NG12 |
| Fluoride and prevention | recall | UK | Delivering Better Oral Health v4 (2021) |
| NICE third molar indications | 8s, surgical XLA | UK | NICE TA1 (still current; 2024 review discontinued); FDS/BAOMS 2021 |
| Third molar consent risks, IAN radiographic signs, coronectomy, adjuncts | 8s, surgical XLA | All | FDS/BAOMS 2021 |
| What an extraction record needs | extractions, implant placement | All | SDCEP; OS standards |
| Post-op problems (dry socket, bleeding, altered sensation, OAC) | reviews, extractions | All | FDS 2021; SDCEP |
| Implant risk factors and consent | implant assessment/placement | All | Implant course notes; SDCEP MRONJ |
| Dental trauma record and splint times | trauma words | All | IADT 2020 |

## Not included yet (ideas)
- Singapore-specific rules (MOH clinical practice guidelines, Singapore Dental Council record standards).
- Orthodontic (IOTN, impacted canines) and denture design rules: only useful once there are ortho templates.
