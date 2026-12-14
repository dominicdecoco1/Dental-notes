// Dental vocabulary for speech-to-text and the note writer.
// Built from Brandon's note templates, the guideline/prescribing tabs and his study-note topics
// (endo, perio, oral surgery, oral medicine, implants, prosthodontics, paeds/trauma). Generic terms only.

// Short list sent to Whisper with every phrase (its prompt is limited to ~224 tokens), most useful first.
export const WHISPER_CORE = [
  "FDI","BPE","caries","composite","amalgam","GIC","RMGIC","bitewing","periapical","OPG","CBCT",
  "mesial","distal","occlusal","buccal","lingual","palatal","incisal","MOD","DO","MO",
  "calculus","plaque","attrition","abfraction","erosion","gingivitis","periodontitis","recession","furcation",
  "pulpitis","irreversible pulpitis","necrotic","apical periodontitis","abscess","TTP","sensibility","Endo-Frost",
  "RCT","extirpation","obturation","Ledermix","non-setting calcium hydroxide","rubber dam","apex locator",
  "crown","onlay","veneer","bridge","post and core","e.max","zirconia","PFM","impression","shade",
  "XLA","surgical extraction","pericoronitis","dry socket","alveolar osteitis","MRONJ","implant","denture","acrylic","cobalt chrome",
  "IDB","buccal infiltration","Septanest","articaine","lidocaine","Citanest","OHI","S&P","fluoride varnish","Duraphat",
  "Augmentin","amoxicillin","metronidazole","Ponstan","Arcoxia","Panadol","ibuprofen","chlorhexidine","Difflam",
  "atorvastatin","warfarin","apixaban","rivaroxaban","alendronate","denosumab","metformin","amlodipine"
];

// Full glossary sent to the note writer so misheard words are corrected to the right spelling.
export const VOCAB = [
  // Exam and charting
  "E&D","C/O","HPC","MH","SH","E/O","I/O","NAD","BM","FoM","TMJ","MoM","LN","oral cancer screening","OH",
  "BPE","6PPC","BoP","pocket depth","CAL","furcation","mobility","recession","TSL","attrition","abrasion","abfraction","erosion",
  "caries","secondary caries","root caries","arrested caries","demineralisation","fissure sealant","stain",
  "overjet","overbite","crossbite","crowding","Class I","Class II div 1","Class II div 2","Class III","diastema","tori","linea alba",
  // Radiographs and tests
  "bitewing","BW","periapical","PA","OPG","OPT","CBCT","lateral ceph","grade A","grade N","justification",
  "radiolucency","radiopacity","periapical radiolucency","widened PDL","lamina dura","bone loss","horizontal bone loss","vertical bone loss",
  "Endo-Frost","EPT","cold test","TTP","percussion","palpation","sensibility","vitality","Tooth Slooth","transillumination",
  // Diagnoses
  "reversible pulpitis","symptomatic irreversible pulpitis","asymptomatic irreversible pulpitis","pulp necrosis","symptomatic apical periodontitis",
  "asymptomatic apical periodontitis","acute apical abscess","chronic apical abscess","sinus tract","cracked tooth","cracked tooth syndrome","cusp fracture",
  "dentine hypersensitivity","gingivitis","periodontitis","stage","grade","necrotising gingivitis","pericoronitis","alveolar osteitis","dry socket",
  "MIH","hypoplasia","fluorosis","amelogenesis imperfecta","dentinogenesis imperfecta","internal resorption","external cervical resorption",
  "radicular cyst","dentigerous cyst","OKC","denture stomatitis","angular cheilitis","candidosis","aphthous ulcer","traumatic ulcer",
  "lichen planus","lichenoid reaction","leukoplakia","erythroplakia","geographic tongue","herpes labialis","mucocele","fibroepithelial polyp","SCC","MRONJ",
  // Restorative and endo
  "composite","amalgam","GIC","RMGIC","Fuji IX","Biodentine","MTA","Dycal","Vitrebond","Cavit","Kalzinol","IRM","Ledermix","Odontopaste",
  "calcium hydroxide","non-setting calcium hydroxide","sodium hypochlorite","EDTA","rubber dam","OptraGate","matrix band","Tofflemire","sectional matrix",
  "wedge","etch","bond","Filtek","G-aenial","Venus","Ceram.x","SDR","flowable","bulk fill","shade","A2","A3","B1",
  "access","extirpation","pulpotomy","pulpectomy","working length","apex locator","patency","glide path","WaveOne","ProTaper","Reciproc","Hyflex",
  "obturation","gutta percha","AH Plus","sealer","warm vertical","lateral condensation","coronal seal","re-RCT","apicectomy",
  "crown prep","shoulder","chamfer","retraction cord","Expasyl","impression","PVS","alginate","digital scan","iTero","Trios","bite registration",
  "temporary crown","Protemp","TempBond","Rely X","Panavia","e.max","lithium disilicate","zirconia","PFM","gold crown","onlay","overlay","inlay",
  "veneer","composite bonding","bridge","Maryland bridge","adhesive bridge","cantilever","post and core","fibre post","ferrule","pontic","abutment",
  // Oral surgery and implants
  "XLA","simple extraction","surgical extraction","sectioned","raised flap","envelope flap","buccal bone removal","elevator","luxator","forceps",
  "Coupland","Warwick James","Cryer","periotome","haemostasis","Surgicel","Kaltostat","sutures","Vicryl","Vicryl Rapide","Mersilk","socket",
  "oroantral communication","OAC","inferior alveolar nerve","lingual nerve","paraesthesia","coronectomy","third molar","mesioangular","distoangular",
  "horizontal","vertical impaction","operculum","implant","fixture","osseointegration","healing abutment","cover screw","bone graft","Bio-Oss",
  "membrane","sinus lift","torque","ISQ","screw-retained","cement-retained","peri-implantitis","peri-implant mucositis","Straumann","Nobel","Osstem",
  // Dentures and ortho
  "complete denture","partial denture","P/-","-/P","F/F","acrylic","cobalt chrome","Co/Cr","clasp","rest","occlusal rest","primary impression",
  "secondary impression","special tray","border moulding","wax rim","OVD","freeway space","try-in","denture fit","denture easing","reline","rebase",
  "Invisalign","aligners","attachments","IPR","retainer","Essix","bonded retainer","fixed appliance","Hawley",
  // LA
  "LA","IDB","IANB","buccal infiltration","palatal infiltration","intraligamentary","mental block","Gow-Gates","Septanest","articaine",
  "lidocaine","Lignospan","Xylocaine","Citanest","prilocaine","felypressin","Scandonest","mepivacaine","adrenaline","cartridge","aspirated","batch number",
  // Prevention and perio Tx
  "OHI","S&P","scale and polish","PMPR","RSD","root surface debridement","USS","ultrasonic","Cavitron","airflow","interdental brushes","TePe",
  "floss","electric toothbrush","Duraphat","fluoride varnish","Duraphat 5000","1450 ppm","5000 ppm","spit don't rinse","Corsodyl","Peridex","Tooth Mousse","Sensodyne","Colgate",
  // Drugs and medical history
  "Augmentin","co-amoxiclav","amoxicillin","phenoxymethylpenicillin","metronidazole","Flagyl","clindamycin","azithromycin","clarithromycin","doxycycline",
  "cephalexin","fluconazole","miconazole","Daktarin","nystatin","aciclovir","Zovirax","paracetamol","Panadol","ibuprofen","Brufen","Nurofen",
  "mefenamic acid","Ponstan","etoricoxib","Arcoxia","celecoxib","Celebrex","naproxen","Synflex","diclofenac","benzydamine","Difflam","chlorhexidine","Oradex",
  "triamcinolone","Kenalog in Orabase","Oracort","warfarin","INR","apixaban","Eliquis","rivaroxaban","Xarelto","dabigatran","edoxaban","clopidogrel","aspirin",
  "alendronate","Fosamax","zoledronic acid","denosumab","Prolia","Xgeva","bisphosphonate","antiresorptive","prednisolone","methotrexate","metformin",
  "insulin","HbA1c","amlodipine","ramipril","losartan","bisoprolol","atorvastatin","simvastatin","rosuvastatin","levothyroxine","salbutamol","omeprazole",
  "sertraline","fluoxetine","citalopram","NKDA","penicillin allergy","IE","infective endocarditis","prosthetic valve","pacemaker","hypertension","T2DM",
  // Admin and plan
  "POIG","consent","risks","benefits","alternatives","no treatment","referral","2WW","TCA","NV","review","recall","6/12","3/12","2/52","1/52"
];

// Typical mishearings to correct (told to the note writer).
export const FIXES = `"sex"/"sick"/"sicks"/"sticks" = six; "for" = four; "ate" = eight; "too"/"to" = two (in tooth names); "wisdom" = 8; "bite wings"/"by twins" = bitewings; "OPT"/"OPG"/"orthopantomogram" = OPG; "perry apical" = periapical; "carries"/"caries is" = caries; "calculous" = calculus; "abs fraction" = abfraction; "gingiva itis" = gingivitis; "pulpy tis" = pulpitis; "extra pation" = extirpation; "lead a mix"/"leader mix" = Ledermix; "septa nest" = Septanest; "artic aine" = articaine; "I D B"/"ID block" = IDB; "X L A"/"ex la" = XLA; "R C T" = RCT; "S and P" = S&P; "O H I" = OHI; "atovastatin" = atorvastatin; "a picks a band" = apixaban; "Ponstan"/"Ponston" = Ponstan; "Augmenting" = Augmentin.`;
