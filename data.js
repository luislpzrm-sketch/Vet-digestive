// ============================================================
// VetGI Trainer — datos clínicos bilingües (ES/EN)
// Herramienta de referencia personal + estudio de inglés veterinario.
// Las dosis son orientativas (bibliografía citada) y deben confirmarse
// con el formulario/protocolo vigente antes de su uso clínico.
// ============================================================

const PATHOLOGIES = [
// ------------------------------------------------------------
{
  id: "pancreatitis",
  icon: "🔶",
  name: { es: "Pancreatitis aguda", en: "Acute Pancreatitis" },
  summary: {
    es: "Inflamación aguda del páncreas exocrino, más frecuente en perros (a menudo asociada a dieta grasa/indiscreción alimentaria) y en gatos (a menudo idiopática o asociada a triadopatía con colangitis/enteropatía).",
    en: "Acute inflammation of the exocrine pancreas, most common in dogs (often linked to a fatty meal/dietary indiscretion) and cats (often idiopathic or part of 'triaditis' with cholangitis/enteropathy)."
  },
  anatomyEli5: {
    es: "El páncreas tiene dos trabajos: fabricar enzimas digestivas (lipasa, amilasa, proteasas) que vierte al duodeno para 'trocear' la comida, y fabricar insulina. Imagina el páncreas como una fábrica de detergente muy potente que normalmente envía el producto empaquetado y 'apagado' hasta llegar al intestino, donde se activa. En la pancreatitis, ese detergente se activa demasiado pronto, dentro de la propia fábrica, y empieza a 'autodigerir' el páncreas y el tejido graso de alrededor — por eso duele tanto y por eso la grasa peripancreática se ve alterada en la ecografía.",
    en: "The pancreas has two jobs: making digestive enzymes (lipase, amylase, proteases) that it releases into the duodenum to 'chop up' food, and making insulin. Think of the pancreas as a factory producing very strong detergent that's normally shipped out 'packaged and switched off' until it reaches the gut, where it activates. In pancreatitis, that detergent switches on too early, inside the factory itself, and starts self-digesting the pancreas and the fat around it — which is exactly why it's so painful and why the peripancreatic fat looks abnormal on ultrasound."
  },
  labClues: {
    es: ["Spec cPL/fPL elevado es la pista más directa; pero recuerda que puede ser normal en pancreatitis crónica leve", "ALT/FA levemente elevadas por 'vecindad' inflamatoria con el hígado — no confundir con hepatopatía primaria", "Hipocalcemia en casos graves = mal signo pronóstico, vigilar de cerca", "Leucocitosis con desviación a la izquierda en casos moderados-graves", "Lipemia frecuente como factor predisponente, sobre todo en Schnauzer Miniatura", "Si además hay ictericia/FA y GGT muy altas, sospecha triaditis o mucocele biliar concurrente (el páncreas y la vía biliar son vecinos anatómicos)"],
    en: ["Elevated Spec cPL/fPL is the most direct clue; but remember it can be normal in mild chronic pancreatitis", "Mild ALT/ALP elevation from inflammatory 'spillover' onto the liver — don't mistake this for primary liver disease", "Hypocalcemia in severe cases = poor prognostic sign, monitor closely", "Leukocytosis with a left shift in moderate-severe cases", "Lipemia is a common predisposing finding, especially in Miniature Schnauzers", "If jaundice plus very high ALP/GGT are also present, suspect concurrent triaditis or biliary mucocele (the pancreas and bile duct are anatomical neighbours)"]
  },
  symptoms: {
    es: ["Vómitos (perros) — en gatos puede faltar", "Dolor abdominal craneal, postura de plegaria", "Anorexia y letargia", "Diarrea ocasional", "Deshidratación, fiebre o hipotermia en casos graves", "En gatos: signos muy inespecíficos (letargia, anorexia)"],
    en: ["Vomiting (dogs) — often absent in cats", "Cranial abdominal pain, 'praying position'", "Anorexia and lethargy", "Occasional diarrhea", "Dehydration, fever or hypothermia in severe cases", "In cats: very nonspecific signs (lethargy, anorexia)"]
  },
  differentials: {
    es: ["Gastroenteritis aguda / cuerpo extraño GI", "Colecistitis / mucocele biliar", "Obstrucción intestinal", "Peritonitis séptica", "Insuficiencia renal aguda", "Hepatopatía primaria", "Triaditis felina (pancreatitis + colangitis + enteropatía)"],
    en: ["Acute gastroenteritis / GI foreign body", "Cholecystitis / gallbladder mucocele", "Intestinal obstruction", "Septic peritonitis", "Acute kidney injury", "Primary hepatopathy", "Feline triaditis (pancreatitis + cholangitis + enteropathy)"]
  },
  tests: {
    es: ["Spec cPL / Spec fPL (test específico de lipasa pancreática)", "Ecografía abdominal (páncreas hipoecoico, grasa peripancreática hiperecoica)", "Hemograma + bioquímica + electrolitos", "PCR/proteína C reactiva (perros) para monitorizar gravedad", "Descartar causas concurrentes (triaditis felina: biopsia/citología hepática si procede)"],
    en: ["Spec cPL / Spec fPL (pancreatic lipase immunoreactivity)", "Abdominal ultrasound (hypoechoic pancreas, hyperechoic peripancreatic fat)", "CBC + chemistry panel + electrolytes", "CRP (dogs) to monitor severity", "Rule out concurrent disease (feline triaditis: liver cytology/biopsy if indicated)"]
  },
  treatment: {
    es: [
      "Fluidoterapia IV con Ringer Lactato para corregir deshidratación y mantener perfusión pancreática",
      "Antiemético: maropitant 1 mg/kg IV/SC cada 24 h",
      "Analgesia: buprenorfina en casos leves; metadona en casos graves; considerar CRI de lidocaína-ketamina como adyuvante",
      "Nutrición enteral precoz (no ayuno prolongado) — sonda nasoesofágica o esofagostomía si hay anorexia >3 días",
      "Antiácidos gástricos (omeprazol) si hay evidencia de daño de mucosa",
      "En gatos: estimulante del apetito (mirtazapina 0.5–1 mg/kg PO cada 24–48 h o transdérmica 2 mg/gato)",
      "Antibióticos solo si hay evidencia de sepsis o translocación bacteriana confirmada"
    ],
    en: [
      "IV fluid therapy with Lactated Ringer's to correct dehydration and maintain pancreatic perfusion",
      "Antiemetic: maropitant 1 mg/kg IV/SC every 24 h",
      "Analgesia: buprenorphine for mild cases; methadone for severe cases; consider lidocaine-ketamine CRI as adjunct",
      "Early enteral nutrition (avoid prolonged fasting) — nasoesophageal or esophagostomy tube if anorexic >3 days",
      "Gastric antacids (omeprazole) if mucosal damage is suspected",
      "In cats: appetite stimulant (mirtazapine 0.5–1 mg/kg PO q24–48h or 2 mg/cat transdermal)",
      "Antibiotics only if there is evidence of sepsis or confirmed bacterial translocation"
    ]
  },
  followUp: {
    es: ["Recheck Spec cPL/fPL y bioquímica a las 1–2 semanas", "Vigilar recaídas tras reintroducir dieta grasa", "Dieta baja en grasa a largo plazo en perros con episodios recurrentes", "En gatos, descartar diabetes mellitus y EPI secundaria si hay pérdida de peso crónica"],
    en: ["Recheck Spec cPL/fPL and chemistry panel at 1–2 weeks", "Watch for relapse after reintroducing a fatty diet", "Long-term low-fat diet in dogs with recurrent episodes", "In cats, rule out diabetes mellitus and secondary EPI if chronic weight loss persists"]
  },
  sources: [
    { title: "ACVIM Consensus Statement on Pancreatitis in Cats (Forman et al., 2021)", url: "https://onlinelibrary.wiley.com/doi/10.1111/jvim.16053" },
    { title: "Management of Acute Pancreatitis in Dogs — Today's Veterinary Practice", url: "https://todaysveterinarypractice.com/hepatology/treatment-of-acute-pancreatitis-in-dogs/" }
  ],
  vocab: [
    { en: "Pancreatitis", es: "Pancreatitis", tip: { es: "Se pronuncia /ˌpæŋkriəˈtaɪtɪs/. Ojo con el diptongo en 'creat'.", en: "—" } },
    { en: "Abdominal splinting / guarding", es: "Defensa abdominal / abdomen en tabla", tip: { es: "Expresión clínica muy usada en anglosajón para describir dolor a la palpación.", en: "Use this when describing a tense, painful abdomen on palpation." } },
    { en: "Praying position", es: "Postura de plegaria/rezo", tip: { es: "Postura clásica con tren anterior bajo y tren posterior alto.", en: "Classic posture: front end down, rear end up." } },
    { en: "Fasting / nil by mouth (NBM)", es: "Ayuno / dieta absoluta", tip: { es: "En UK se usa mucho 'NBM' (nil by mouth) en las notas clínicas.", en: "'NBM' is standard shorthand in UK clinical notes." } },
    { en: "Fluid bolus", es: "Bolo de fluidos", tip: { es: "Bolus se pronuncia /ˈboʊləs/, plural 'boluses'.", en: "—" } },
    { en: "Enteral feeding tube", es: "Sonda de alimentación enteral", tip: { es: "'NE tube' = nasoesophageal tube; 'e-tube' = esophagostomy tube en jerga clínica.", en: "Colloquially 'NE tube' and 'e-tube' are used in rounds." } },
    { en: "Relapse / flare-up", es: "Recaída / brote", tip: { es: "'Flare-up' es muy común en el habla clínica cotidiana en inglés.", en: "—" } },
    { en: "Referral to internal medicine", es: "Derivación a medicina interna", tip: { es: "Muy útil para explicar a un propietario por qué remites el caso.", en: "Common phrase when explaining a referral to an owner." } }
  ],
  quiz: [
    { q: { es: "¿Cuál es el test diagnóstico más específico para pancreatitis en perros y gatos?", en: "What is the most specific diagnostic test for pancreatitis in dogs and cats?" },
      options: { es: ["Amilasa sérica", "Spec cPL / Spec fPL", "Ecografía abdominal aislada", "Radiografía simple"], en: ["Serum amylase", "Spec cPL / Spec fPL", "Abdominal ultrasound alone", "Plain radiography"] },
      correct: 1, explanation: { es: "La lipasa pancreática específica (Spec cPL/fPL) es más sensible y específica que amilasa/lipasa total; ningún test aislado es 100% fiable.", en: "Pancreas-specific lipase (Spec cPL/fPL) is more sensitive/specific than total amylase/lipase; no single test is fully reliable alone." } },
    { q: { es: "¿Cuál es el error histórico más importante en el manejo nutricional de la pancreatitis?", en: "What is the biggest historical mistake in nutritional management of pancreatitis?" },
      options: { es: ["Alimentar con dieta baja en grasa", "Ayuno prolongado del paciente", "Usar sonda de esofagostomía", "Dar comida en pequeñas cantidades"], en: ["Feeding a low-fat diet", "Prolonged fasting of the patient", "Using an esophagostomy tube", "Feeding small frequent meals"] },
      correct: 1, explanation: { es: "El ayuno prolongado ya no se recomienda; la evidencia actual apoya la nutrición enteral precoz.", en: "Prolonged fasting is no longer recommended; current evidence supports early enteral nutrition." } },
    { q: { es: "¿Qué antiemético es de primera elección en pancreatitis?", en: "Which antiemetic is first-line in pancreatitis?" },
      options: { es: ["Metoclopramida", "Maropitant", "Ondansetrón único", "Difenhidramina"], en: ["Metoclopramide", "Maropitant", "Ondansetron alone", "Diphenhydramine"] },
      correct: 1, explanation: { es: "Maropitant (antagonista NK-1) es de elección por su efecto antiemético y posible analgesia visceral.", en: "Maropitant (NK-1 antagonist) is preferred for its antiemetic effect and possible visceral analgesia." } },
    { q: { es: "¿Cuándo se recomiendan antibióticos en pancreatitis?", en: "When are antibiotics indicated in pancreatitis?" },
      options: { es: ["Siempre, de forma preventiva", "Nunca", "Solo si hay evidencia de sepsis/translocación bacteriana", "Solo en gatos"], en: ["Always, prophylactically", "Never", "Only with evidence of sepsis/bacterial translocation", "Only in cats"] },
      correct: 2, explanation: { es: "No se recomienda uso profiláctico; solo ante evidencia clara de infección.", en: "Prophylactic use is not recommended; only with clear evidence of infection." } },
    { q: { es: "En gatos, ¿qué comorbilidad forma parte de la 'triaditis'?", en: "In cats, which comorbidity is part of 'triaditis'?" },
      options: { es: ["Colangitis y enteropatía", "Cardiomiopatía e insuficiencia renal", "Hipertiroidismo y diabetes", "Otitis y dermatitis"], en: ["Cholangitis and enteropathy", "Cardiomyopathy and renal failure", "Hyperthyroidism and diabetes", "Otitis and dermatitis"] },
      correct: 0, explanation: { es: "La triaditis felina combina pancreatitis, colangitis y enteropatía inflamatoria crónica.", en: "Feline triaditis combines pancreatitis, cholangitis, and chronic inflammatory enteropathy." } }
  ],
  clientScenario: {
    title: "Explaining a pancreatitis diagnosis to an owner",
    dialogue: [
      { speaker: "Owner", line: "Why is my dog so painful and not eating? He got into the bin yesterday." },
      { speaker: "Vet", line: "That fatty food he ate likely triggered inflammation of his pancreas — we call it pancreatitis. It's a common reaction to a rich or fatty meal." },
      { speaker: "Owner", line: "Is it serious?" },
      { speaker: "Vet", line: "It ranges from mild to severe. We've run a blood test called Spec cPL, which is quite specific for this, and an ultrasound to check the pancreas and rule out other causes of his pain." },
      { speaker: "Owner", line: "What's the treatment?" },
      { speaker: "Vet", line: "Mainly supportive care: IV fluids to keep him hydrated, medication to control the nausea and pain, and — importantly — we want to get him eating again soon rather than starving him, since that helps the gut recover." },
      { speaker: "Owner", line: "Will this happen again?" },
      { speaker: "Vet", line: "Some dogs are prone to recurrence, especially with fatty treats. Long-term, I'd recommend a low-fat diet and avoiding table scraps." }
    ],
    keyPhrases: ["got into the bin (= comió algo de la basura)", "triggered inflammation", "supportive care", "keep him hydrated", "prone to recurrence", "table scraps (= sobras de mesa)"]
  }
},
// ------------------------------------------------------------
{
  id: "colecistitis",
  icon: "🟢",
  name: { es: "Colecistitis / Mucocele biliar", en: "Cholecystitis / Gallbladder Mucocele" },
  summary: {
    es: "Inflamación de la vesícula biliar, a menudo asociada a mucocele (acumulación de bilis mucinosa) en perros de raza pequeña de edad avanzada; predispone a endocrinopatías (hipotiroidismo, Cushing, hiperlipidemia).",
    en: "Inflammation of the gallbladder, often associated with mucocele formation (accumulation of mucinous bile) in older small-breed dogs; predisposed by endocrinopathies (hypothyroidism, Cushing's, hyperlipidemia)."
  },
  anatomyEli5: {
    es: "El hígado fabrica bilis constantemente; la vesícula biliar es simplemente el 'depósito' donde se almacena y concentra entre comidas. Cuando llega grasa al duodeno, una hormona (colecistocinina) le dice a la vesícula 'exprímete', y la bilis sale por el conducto cístico hasta el intestino para ayudar a digerir la grasa, como un jabón que rompe la grasa en gotitas pequeñas. En el mucocele, la bilis se vuelve anormalmente espesa (como gelatina) y no puede salir bien del depósito, o el propio depósito se llena tanto que se pone en riesgo de romperse.",
    en: "The liver makes bile continuously; the gallbladder is simply the 'storage tank' where it's concentrated between meals. When fat arrives in the duodenum, a hormone (cholecystokinin) tells the gallbladder to 'squeeze', releasing bile through the cystic duct into the gut to help digest fat — like a soap that breaks fat into tiny droplets. In a mucocele, the bile becomes abnormally thick (like jelly) and can't drain properly from the tank, or the tank itself becomes so full it risks rupturing."
  },
  labClues: {
    es: ["Patrón colestásico: FA y GGT suben desproporcionadamente más que ALT — esa es la pista clave de origen biliar y no hepatocelular puro", "GGT es más específica de vía biliar que ALT", "Bilirrubina elevada si hay obstrucción del colédoco", "Hipercolesterolemia frecuente (vínculo con hipotiroidismo subyacente)", "Leucocitosis con neutrofilia si hay colecistitis séptica o rotura", "ALT/AST con elevación leve-moderada secundaria (daño hepatocelular reactivo, no la causa primaria)"],
    en: ["Cholestatic pattern: ALP and GGT rise disproportionately more than ALT — that's the key clue pointing to a biliary rather than pure hepatocellular origin", "GGT is more specific for biliary tract disease than ALT", "Elevated bilirubin if there's common bile duct obstruction", "Hypercholesterolemia is common (link to underlying hypothyroidism)", "Leukocytosis with neutrophilia if septic cholecystitis or rupture", "Mild-moderate ALT/AST elevation is secondary/reactive, not the primary problem"]
  },
  symptoms: {
    es: ["Vómitos intermitentes", "Dolor abdominal craneal derecho", "Ictericia (si hay obstrucción del colédoco)", "Anorexia, letargia", "Fiebre si hay colecistitis séptica o rotura"],
    en: ["Intermittent vomiting", "Cranial right-sided abdominal pain", "Jaundice (if common bile duct obstruction)", "Anorexia, lethargy", "Fever if septic cholecystitis or rupture"]
  },
  differentials: {
    es: ["Pancreatitis", "Hepatopatía primaria / colangitis", "Obstrucción intestinal", "Neoplasia hepatobiliar", "Peritonitis biliar por rotura vesicular"],
    en: ["Pancreatitis", "Primary hepatopathy / cholangitis", "Intestinal obstruction", "Hepatobiliary neoplasia", "Bile peritonitis from gallbladder rupture"]
  },
  tests: {
    es: ["Ecografía abdominal (patrón 'kiwi', pared engrosada, bilis no gravitacional)", "Bioquímica hepática (ALT, FA, GGT, bilirrubina)", "Hemograma (leucocitosis si sepsis)", "Perfil tiroideo/cortisol si se sospecha endocrinopatía subyacente", "Cultivo de bilis si se realiza cirugía"],
    en: ["Abdominal ultrasound ('kiwi fruit' pattern, thickened wall, non-gravity-dependent bile)", "Liver chemistry panel (ALT, ALP, GGT, bilirubin)", "CBC (leukocytosis if septic)", "Thyroid/cortisol panel if underlying endocrinopathy suspected", "Bile culture if surgery performed"]
  },
  treatment: {
    es: [
      "Sin signos clínicos de rotura/obstrucción: manejo médico con ácido ursodesoxicólico 15 mg/kg PO cada 12 h con comida",
      "SAMe 20 mg/kg PO en ayunas cada 24 h",
      "Antibioterapia de amplio espectro (amoxicilina-clavulánico o fluoroquinolona + metronidazol) mientras se confirma cultivo",
      "Dieta baja en grasa",
      "Colecistectomía indicada si hay evidencia clínica/bioquímica de enfermedad hepatobiliar activa, sospecha de rotura o falta de respuesta médica",
      "Cirugía de urgencia si hay peritonitis biliar (abdomen agudo)"
    ],
    en: [
      "Without signs of rupture/obstruction: medical management with ursodeoxycholic acid 15 mg/kg PO q12h with food",
      "SAMe 20 mg/kg PO on an empty stomach every 24 h",
      "Broad-spectrum antibiotics (amoxicillin-clavulanate or fluoroquinolone + metronidazole) pending culture confirmation",
      "Low-fat diet",
      "Cholecystectomy indicated with clinical/biochemical evidence of active hepatobiliary disease, suspected rupture, or failure of medical management",
      "Emergency surgery if bile peritonitis is present (acute abdomen)"
    ]
  },
  followUp: {
    es: ["Ecografía de control a las 2–4 semanas si manejo médico", "Bioquímica hepática seriada", "Investigar y tratar endocrinopatía subyacente", "Vigilar de por vida en perros con mucocele no operado"],
    en: ["Follow-up ultrasound at 2–4 weeks if managed medically", "Serial liver chemistry panels", "Investigate and treat underlying endocrinopathy", "Lifelong monitoring in dogs with an unresected mucocele"]
  },
  sources: [
    { title: "Diagnosis and management of gallbladder mucocele formation in dogs — JAVMA 2025", url: "https://avmajournals.avma.org/view/journals/javma/263/6/javma.24.12.0789.xml" },
    { title: "Long-term survival of dogs treated for gallbladder mucocele — PMC", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6766501/" }
  ],
  vocab: [
    { en: "Gallbladder", es: "Vesícula biliar", tip: { es: "No confundir con 'bladder' (vejiga urinaria) — muy fácil error de principiante.", en: "Don't confuse with 'bladder' (urinary bladder) — a very common beginner mix-up." } },
    { en: "Mucocele", es: "Mucocele", tip: { es: "Se pronuncia /ˈmjuːkəsiːl/.", en: "—" } },
    { en: "'Kiwi fruit' sign", es: "Signo del 'kiwi'", tip: { es: "Jerga radiológica muy usada en congresos y libros anglosajones.", en: "Common radiology slang used in textbooks and conferences." } },
    { en: "Jaundice / icterus", es: "Ictericia", tip: { es: "'Jaundice' es la palabra coloquial, 'icterus' la más clínica/formal.", en: "'Jaundice' is the everyday word, 'icterus' the more formal/clinical term." } },
    { en: "Cholecystectomy", es: "Colecistectomía", tip: { es: "Prefijo 'chole-' = bilis, aparece en muchos términos hepatobiliares en inglés.", en: "—" } },
    { en: "Bile peritonitis", es: "Peritonitis biliar", tip: { es: "Emergencia quirúrgica — aprende a decir 'this is a surgical emergency' con confianza.", en: "Surgical emergency — practise saying 'this is a surgical emergency' confidently." } },
    { en: "Acute abdomen", es: "Abdomen agudo", tip: { es: "Expresión estándar internacional, se usa igual en español e inglés.", en: "—" } },
    { en: "Underlying endocrinopathy", es: "Endocrinopatía subyacente", tip: { es: "Útil para explicar por qué pides analíticas de tiroides/Cushing.", en: "Useful phrase when explaining why you're running thyroid/Cushing's tests." } }
  ],
  quiz: [
    { q: { es: "¿Qué hallazgo ecográfico es característico del mucocele biliar?", en: "What ultrasound finding is characteristic of a gallbladder mucocele?" },
      options: { es: ["Vesícula colapsada y anecoica", "Patrón 'kiwi' con bilis no gravitacional", "Cálculos móviles dependientes de gravedad", "Vesícula ausente"], en: ["Collapsed, anechoic gallbladder", "'Kiwi fruit' pattern with non-gravity-dependent bile", "Gravity-dependent mobile stones", "Absent gallbladder"] },
      correct: 1, explanation: { es: "El patrón en 'kiwi' (bilis inmóvil, no dependiente de gravedad) es patognomónico del mucocele.", en: "The 'kiwi' pattern (immobile, non-gravity-dependent bile) is pathognomonic for mucocele." } },
    { q: { es: "¿Qué endocrinopatías se asocian con el mucocele biliar canino?", en: "Which endocrinopathies are associated with canine gallbladder mucocele?" },
      options: { es: ["Diabetes insípida", "Hipotiroidismo e hiperadrenocorticismo", "Hipoadrenocorticismo", "Acromegalia"], en: ["Diabetes insipidus", "Hypothyroidism and hyperadrenocorticism", "Hypoadrenocorticism", "Acromegaly"] },
      correct: 1, explanation: { es: "Hipotiroidismo, Cushing e hiperlipidemia son comorbilidades frecuentes.", en: "Hypothyroidism, Cushing's disease and hyperlipidemia are frequent comorbidities." } },
    { q: { es: "¿Cuál es el tratamiento con mejor supervivencia a largo plazo en mucocele sintomático?", en: "Which treatment offers the best long-term survival for symptomatic mucocele?" },
      options: { es: ["Manejo médico exclusivo", "Colecistectomía", "Antibióticos solos", "Dieta alta en grasa"], en: ["Medical management alone", "Cholecystectomy", "Antibiotics alone", "High-fat diet"] },
      correct: 1, explanation: { es: "La colecistectomía ofrece mejor supervivencia a largo plazo en perros que superan el postoperatorio inmediato.", en: "Cholecystectomy offers the best long-term survival in dogs that survive the immediate postoperative period." } },
    { q: { es: "¿Qué signo obliga a cirugía de urgencia inmediata?", en: "Which sign mandates immediate emergency surgery?" },
      options: { es: ["Ictericia leve estable", "Peritonitis biliar / sospecha de rotura", "Elevación leve de FA", "Vesícula distendida sin dolor"], en: ["Mild, stable jaundice", "Bile peritonitis / suspected rupture", "Mild ALP elevation", "Distended, non-painful gallbladder"] },
      correct: 1, explanation: { es: "La rotura vesicular con peritonitis biliar es una emergencia quirúrgica.", en: "Gallbladder rupture with bile peritonitis is a surgical emergency." } },
    { q: { es: "¿Qué fármaco favorece el flujo biliar (hidrocolerético) en el manejo médico?", en: "Which drug promotes bile flow (hydrocholeretic) in medical management?" },
      options: { es: ["Ácido ursodesoxicólico", "Furosemida", "Omeprazol", "Maropitant"], en: ["Ursodeoxycholic acid", "Furosemide", "Omeprazole", "Maropitant"] },
      correct: 0, explanation: { es: "El ácido ursodesoxicólico induce hidrocoleresis y facilita el drenaje de bilis.", en: "Ursodeoxycholic acid induces hydrocholeresis and promotes bile drainage." } }
  ],
  clientScenario: {
    title: "Discussing gallbladder mucocele and surgery options",
    dialogue: [
      { speaker: "Owner", line: "The ultrasound showed something with her gallbladder — what does that mean?" },
      { speaker: "Vet", line: "She has what's called a gallbladder mucocele — the bile has become thick and sludgy, like jelly, and it's not draining properly." },
      { speaker: "Owner", line: "Is that why she's vomiting and off her food?" },
      { speaker: "Vet", line: "Yes, that fits. Her liver values are also mildly elevated, which supports that diagnosis." },
      { speaker: "Owner", line: "Does she need surgery?" },
      { speaker: "Vet", line: "Given she's symptomatic, I'd recommend surgical removal of the gallbladder — a cholecystectomy — rather than medical management alone, since it gives the best long-term outcome." },
      { speaker: "Owner", line: "Is that a big operation?" },
      { speaker: "Vet", line: "It is major abdominal surgery, so we'll stabilise her first and run pre-op bloods, but most dogs recover very well once past the first two weeks." }
    ],
    keyPhrases: ["thick and sludgy, like jelly", "liver values are elevated", "cholecystectomy", "major abdominal surgery", "stabilise her first", "pre-op bloods"]
  }
},
// ------------------------------------------------------------
{
  id: "ahds",
  icon: "🔴",
  name: { es: "Diarrea hemorrágica aguda / explosiva (AHDS)", en: "Acute Hemorrhagic Diarrhea Syndrome (AHDS)" },
  summary: {
    es: "Antes llamada 'gastroenteritis hemorrágica' (GEH); cuadro agudo de vómito y diarrea hemorrágica explosiva ('frambuesa/jalea') en perros pequeños, con hemoconcentración marcada. Se asocia a Clostridium perfringens (toxina NetF).",
    en: "Previously called 'hemorrhagic gastroenteritis' (HGE); acute vomiting and explosive, 'raspberry jam'-like hemorrhagic diarrhea in small-breed dogs, with marked hemoconcentration. Associated with Clostridium perfringens (NetF toxin)."
  },
  anatomyEli5: {
    es: "La pared del intestino es como un filtro finísimo que deja pasar el agua y los nutrientes hacia la sangre, pero retiene dentro de los vasos las células (glóbulos rojos) y las proteínas grandes. En AHDS, una toxina bacteriana literalmente 'perfora' ese filtro: el plasma (agua + proteínas) se escapa hacia la luz intestinal, pero los glóbulos rojos se quedan más concentrados en la sangre que circula. Por eso el hematocrito sube muchísimo mientras las proteínas totales bajan — es la 'huella dactilar' de este mecanismo, distinta de una simple deshidratación (donde hematocrito y proteínas suben juntos).",
    en: "The intestinal wall is like a very fine filter that lets water and nutrients pass through into the blood, while keeping cells (red blood cells) and large proteins inside the vessels. In AHDS, a bacterial toxin literally 'punches holes' in that filter: plasma (water + protein) leaks out into the gut lumen, while red blood cells stay behind, becoming more concentrated in the remaining circulating blood. That's why the hematocrit shoots up while total protein drops — it's the diagnostic 'fingerprint' of this mechanism, different from simple dehydration (where hematocrit and protein rise together)."
  },
  labClues: {
    es: ["El 'gap' PCV alto + proteínas normales/bajas es la clave — en deshidratación simple ambos suben juntos", "Lactato elevado si hay hipoperfusión franca", "Hipopotasemia frecuente por pérdidas digestivas", "Azotemia prerrenal leve-moderada por la deshidratación", "Descarta siempre parvovirus con SNAP antes de asumir AHDS", "Hemograma con leucocitosis o leucopenia variable según gravedad — no es tan constante como en parvo"],
    en: ["The 'gap' between a high PCV and normal/low protein is the key clue — in simple dehydration both rise together", "Elevated lactate if there's overt hypoperfusion", "Hypokalemia is common from GI losses", "Mild-moderate prerenal azotemia from dehydration", "Always rule out parvovirus with a SNAP test before assuming AHDS", "CBC shows variable leukocytosis or leukopenia depending on severity — less consistent than the neutropenia seen in parvo"]
  },
  symptoms: {
    es: ["Diarrea hemorrágica explosiva, muy maloliente", "Vómitos", "Letargia y debilidad marcada", "Deshidratación rápida y grave", "Puede progresar a shock hipovolémico"],
    en: ["Explosive, malodorous hemorrhagic diarrhea", "Vomiting", "Marked lethargy and weakness", "Rapid, severe dehydration", "May progress to hypovolemic shock"]
  },
  differentials: {
    es: ["Parvovirosis", "Clostridiosis / colitis clostridial", "Intoxicación", "Cuerpo extraño con perforación", "Coagulopatía (rodenticidas, CID)", "Vólvulo/torsión intestinal"],
    en: ["Parvoviral enteritis", "Clostridiosis / clostridial colitis", "Toxin ingestion", "Foreign body with perforation", "Coagulopathy (rodenticide, DIC)", "Intestinal volvulus"]
  },
  tests: {
    es: ["Hematocrito/PCV (típicamente >60% con proteínas totales normales-bajas — clave diagnóstica)", "Test rápido de parvovirus (SNAP) para descartar", "Electrolitos y lactato", "Frotis fecal / PCR panel gastrointestinal si disponible", "Radiografía si se sospecha cuerpo extraño"],
    en: ["Hematocrit/PCV (typically >60% with normal-to-low total protein — key diagnostic clue)", "Rapid parvovirus SNAP test to rule out", "Electrolytes and lactate", "Fecal smear / GI PCR panel if available", "Radiographs if foreign body suspected"]
  },
  treatment: {
    es: [
      "Fluidoterapia IV agresiva: bolos de cristaloides isotónicos 10–20 mL/kg, reevaluando perfusión cada 15 min",
      "Antiemético: maropitant 1 mg/kg IV/SC cada 24 h",
      "Antibióticos NO rutinarios; solo si hay sospecha de sepsis, neutropenia o neutrofilia marcada (amoxicilina-clavulánico o ampicilina de amplio espectro)",
      "Protectores gástricos si hay compromiso de mucosa",
      "Nutrición enteral precoz en cuanto se controle el vómito",
      "Probióticos como coadyuvante (evidencia limitada pero razonable)"
    ],
    en: [
      "Aggressive IV fluid therapy: isotonic crystalloid boluses 10–20 mL/kg, reassessing perfusion every 15 min",
      "Antiemetic: maropitant 1 mg/kg IV/SC every 24 h",
      "Antibiotics NOT routine; only if sepsis, neutropenia, or marked neutrophilia is suspected (broad-spectrum amoxicillin-clavulanate or ampicillin)",
      "Gastric protectants if mucosal compromise present",
      "Early enteral nutrition once vomiting is controlled",
      "Probiotics as adjunct (limited but reasonable evidence)"
    ]
  },
  followUp: {
    es: ["Recheck de PCV/proteínas hasta normalización", "Alta cuando tolera comida y hay diarrea formada o en mejoría clara", "Buen pronóstico con tratamiento (<10% mortalidad hospitalizados)", "Vigilar recurrencia en razas predispuestas (Yorkshire, Miniature Schnauzer)"],
    en: ["Recheck PCV/total protein until normalized", "Discharge once tolerating food with formed or clearly improving stool", "Good prognosis with treatment (<10% mortality when hospitalized)", "Watch for recurrence in predisposed breeds (Yorkshire Terrier, Miniature Schnauzer)"]
  },
  sources: [
    { title: "Retrospective study of 237 dogs with suspected AHDS — PMC", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7995406/" },
    { title: "Update on Acute Hemorrhagic Diarrhea Syndrome in Dogs — Advances in Small Animal Care", url: "https://www.advancesinsmallanimalcare.com/article/S2666-450X(22)00013-X/fulltext" }
  ],
  vocab: [
    { en: "Hemoconcentration", es: "Hemoconcentración", tip: { es: "Clave para explicar por qué el PCV alto con proteínas normales es tan característico.", en: "Key concept for explaining why a high PCV with normal protein is so characteristic." } },
    { en: "'Raspberry jam' stool", es: "Heces en 'mermelada de frambuesa'", tip: { es: "Descripción clásica en inglés — muy visual y memorable en la anamnesis.", en: "Classic English description — very visual, easy to remember in history-taking." } },
    { en: "Hypovolemic shock", es: "Shock hipovolémico", tip: { es: "Practica decir 'signs of shock' con fluidez: taquicardia, mucosas pálidas, TRC alargado.", en: "Practise saying 'signs of shock' fluently: tachycardia, pale mucous membranes, prolonged CRT." } },
    { en: "Fluid resuscitation", es: "Resucitación con fluidos", tip: { es: "Distinto de 'maintenance fluids' (fluidos de mantenimiento) — términos clave en urgencias.", en: "Distinct from 'maintenance fluids' — key terms in emergency medicine." } },
    { en: "NetF toxin", es: "Toxina NetF", tip: { es: "Toxina de Clostridium perfringens implicada en AHDS; nombre técnico igual en ambos idiomas.", en: "—" } },
    { en: "Rule out (r/o)", es: "Descartar", tip: { es: "'r/o parvo' es abreviatura muy común en historiales en inglés.", en: "'r/o parvo' is very common shorthand in English medical records." } },
    { en: "Discharge (from hospital)", es: "Dar el alta", tip: { es: "'Discharge' también significa 'secreción' — el contexto lo diferencia.", en: "'Discharge' can also mean 'secretion' — context clarifies the meaning." } }
  ],
  quiz: [
    { q: { es: "¿Qué hallazgo hematológico es característico de AHDS?", en: "What hematological finding is characteristic of AHDS?" },
      options: { es: ["PCV bajo con proteínas altas", "PCV muy alto (>60%) con proteínas normales-bajas", "Anemia regenerativa marcada", "Trombocitosis aislada"], en: ["Low PCV with high protein", "Very high PCV (>60%) with normal-to-low protein", "Marked regenerative anemia", "Isolated thrombocytosis"] },
      correct: 1, explanation: { es: "La combinación de PCV muy elevado con proteínas normales/bajas (por la pérdida proteica intestinal) es la clave diagnóstica de AHDS.", en: "Markedly elevated PCV combined with normal/low protein (due to intestinal protein loss) is the diagnostic hallmark of AHDS." } },
    { q: { es: "¿Están indicados los antibióticos de rutina en AHDS?", en: "Are antibiotics routinely indicated in AHDS?" },
      options: { es: ["Sí, siempre desde el ingreso", "No, salvo sospecha de sepsis/neutropenia", "Solo en gatos", "Solo por vía oral"], en: ["Yes, always from admission", "No, unless sepsis/neutropenia is suspected", "Only in cats", "Only orally"] },
      correct: 1, explanation: { es: "El tratamiento principal es la fluidoterapia; los antibióticos se reservan para casos con signos de sepsis.", en: "Primary treatment is fluid therapy; antibiotics are reserved for cases with signs of sepsis." } },
    { q: { es: "¿Qué toxina bacteriana se ha implicado en la patogenia de AHDS?", en: "Which bacterial toxin has been implicated in AHDS pathogenesis?" },
      options: { es: ["Toxina NetF de Clostridium perfringens", "Toxina botulínica", "Enterotoxina estafilocócica", "Toxina tetánica"], en: ["Clostridium perfringens NetF toxin", "Botulinum toxin", "Staphylococcal enterotoxin", "Tetanus toxin"] },
      correct: 0, explanation: { es: "Se ha asociado infección/hipersensibilidad a C. perfringens productor de netF.", en: "AHDS has been associated with infection/hypersensitivity to netF-producing C. perfringens." } },
    { q: { es: "¿Cuál es el pilar fundamental del tratamiento?", en: "What is the cornerstone of treatment?" },
      options: { es: ["Antibioterapia oral prolongada", "Fluidoterapia IV agresiva", "Cirugía exploratoria inmediata", "Transfusión sanguínea sistemática"], en: ["Prolonged oral antibiotics", "Aggressive IV fluid therapy", "Immediate exploratory surgery", "Routine blood transfusion"] },
      correct: 1, explanation: { es: "La corrección rápida de la hipovolemia con fluidos IV es la prioridad absoluta.", en: "Rapid correction of hypovolemia with IV fluids is the absolute priority." } },
    { q: { es: "¿Cuál es el pronóstico general de AHDS tratado en hospital?", en: "What is the overall prognosis for AHDS treated in hospital?" },
      options: { es: ["Mortalidad >50%", "Mortalidad <10%", "Siempre mortal sin cirugía", "Autolimitado sin tratamiento en el 100% de casos"], en: ["Mortality >50%", "Mortality <10%", "Always fatal without surgery", "Self-limiting without treatment in 100% of cases"] },
      correct: 1, explanation: { es: "Con tratamiento hospitalario adecuado, la mortalidad es baja (<10%).", en: "With appropriate hospital treatment, mortality is low (<10%)." } }
  ],
  clientScenario: {
    title: "Explaining AHDS to a worried owner",
    dialogue: [
      { speaker: "Owner", line: "There was blood in her diarrhoea this morning, it looked like jam — I panicked and brought her straight in." },
      { speaker: "Vet", line: "You did the right thing. This looks like Acute Haemorrhagic Diarrhoea Syndrome — it causes sudden, bloody, jam-like diarrhoea and can dehydrate dogs very quickly." },
      { speaker: "Owner", line: "Is it parvo?" },
      { speaker: "Vet", line: "Good question — we always rule that out with a quick in-house test, but AHDS is a different condition, often linked to a bacterium called Clostridium perfringens." },
      { speaker: "Owner", line: "How do you treat it?" },
      { speaker: "Vet", line: "The main treatment is IV fluids to replace what she's lost and correct her hydration — that's what really saves these dogs. Antibiotics aren't always needed unless we see signs of a more serious infection." },
      { speaker: "Owner", line: "Will she be okay?" },
      { speaker: "Vet", line: "With hospitalisation and fluids, the prognosis is good — most dogs recover fully within a few days." }
    ],
    keyPhrases: ["jam-like diarrhoea", "dehydrate very quickly", "rule that out", "in-house test", "IV fluids to replace what she's lost", "prognosis is good"]
  }
},
// ------------------------------------------------------------
{
  id: "clostridiosis",
  icon: "🟡",
  name: { es: "Clostridiosis (Clostridium perfringens)", en: "Clostridial Enteropathy (Clostridium perfringens)" },
  summary: {
    es: "Diarrea aguda o crónica de intestino grueso asociada a sobrecrecimiento/toxina de C. perfringens. Diagnóstico difícil: el cultivo fecal positivo NO confirma enfermedad, ya que hasta un 80% de perros sanos son portadores.",
    en: "Acute or chronic large-bowel diarrhea associated with C. perfringens overgrowth/enterotoxin. Diagnosis is tricky: a positive fecal culture does NOT confirm disease, since up to 80% of healthy dogs carry the organism."
  },
  anatomyEli5: {
    es: "El colon (intestino grueso) funciona como una 'zona de reciclaje final': no absorbe muchos nutrientes, pero sí recupera agua y alberga billones de bacterias 'buenas' que fermentan la fibra sobrante, produciendo ácidos grasos que alimentan a las propias células del colon. Cuando bacterias como Clostridium producen toxinas, ese equilibrio se rompe: se genera moco extra (para 'proteger' la mucosa irritada), se altera el movimiento normal del colon, y aparece tenesmo (ganas de defecar sin poder hacerlo bien) — como una lavadora que se descompensa y empieza a hacer ruido y a soltar espuma de más.",
    en: "The colon (large intestine) works like a 'final recycling zone': it doesn't absorb many nutrients, but it does reclaim water and hosts billions of 'good' bacteria that ferment leftover fiber, producing fatty acids that feed the colon's own cells. When bacteria like Clostridium produce toxins, that balance is disrupted: extra mucus is produced (to 'protect' the irritated lining), normal colon movement is disturbed, and tenesmus appears (straining to defecate without much success) — like a washing machine going off-balance and starting to bang and overflow with suds."
  },
  labClues: {
    es: ["Lo más típico es que la analítica general salga aburridamente normal — eso en sí mismo es una pista de patrón de intestino grueso", "El cultivo fecal positivo NO es diagnóstico por la alta tasa de portadores; pide ensayo de enterotoxina", "Leucocitosis leve solo si hay afectación sistémica más marcada", "Si ves moco fresco + sangre + tenesmo con analítica sistémica normal, piensa colitis (clostridiosis, tricocéfalos, colitis por estrés) antes que enfermedad de intestino delgado"],
    en: ["The classic finding is that general bloodwork looks boringly normal — that itself is a clue pointing to a large-bowel pattern", "A positive fecal culture is NOT diagnostic due to high carrier rates; request an enterotoxin assay instead", "Mild leukocytosis only if there's more marked systemic involvement", "Fresh mucus + blood + tenesmus with normal systemic bloodwork = think colitis (clostridiosis, whipworms, stress colitis) rather than small-bowel disease"]
  },
  symptoms: {
    es: ["Diarrea mucoide de intestino grueso, con tenesmo", "Diarrea acuosa aguda y explosiva en brotes (guarderías, residencias)", "Vómito ocasional", "Generalmente sin afectación sistémica marcada en casos leves"],
    en: ["Mucoid large-bowel diarrhea with tenesmus", "Acute, explosive watery diarrhea, often in outbreaks (kennels, boarding facilities)", "Occasional vomiting", "Usually without marked systemic illness in mild cases"]
  },
  differentials: {
    es: ["AHDS / diarrea hemorrágica aguda", "Parasitosis (Giardia, Tricocéfalos)", "Colitis por estrés / dietética", "Enteropatía crónica (respuesta a fibra/antibiótico)", "Parvovirosis en casos graves"],
    en: ["AHDS / acute hemorrhagic diarrhea", "Parasitism (Giardia, whipworms)", "Stress/dietary colitis", "Chronic enteropathy (fiber/antibiotic-responsive)", "Parvoviral enteritis in severe cases"]
  },
  tests: {
    es: ["Ensayo de enterotoxina en heces (ELISA) — el test más útil, no el cultivo simple", "PCR de gen de toxina (cpe) si disponible", "Descartar parásitos (flotación, Giardia ELISA)", "Hemograma si hay afectación sistémica"],
    en: ["Fecal enterotoxin assay (ELISA) — the most useful test, not simple culture", "Toxin gene (cpe) PCR if available", "Rule out parasites (fecal flotation, Giardia ELISA)", "CBC if systemic illness present"]
  },
  treatment: {
    es: [
      "Casos leves/autolimitados: manejo dietético con dieta muy digestible o rica en fibra, sin antibiótico",
      "Si hay diarrea moderada-grave o persistente 5–7 días de antibiótico: metronidazol 10–15 mg/kg PO cada 12 h, o amoxicilina-clavulánico 12.5–25 mg/kg PO cada 12 h, o tilosina en casos crónicos de colon",
      "Evitar tetraciclinas de forma rutinaria (resistencia in vitro ~21%)",
      "Probióticos y fibra fermentable como coadyuvantes",
      "Fluidoterapia de soporte si hay deshidratación"
    ],
    en: [
      "Mild/self-limiting cases: dietary management with a highly digestible or fiber-enriched diet, no antibiotics",
      "If moderate-severe or persistent diarrhea, 5–7 days of antibiotics: metronidazole 10–15 mg/kg PO q12h, or amoxicillin-clavulanate 12.5–25 mg/kg PO q12h, or tylosin for chronic colonic cases",
      "Avoid routine use of tetracyclines (in vitro resistance ~21%)",
      "Probiotics and fermentable fiber as adjuncts",
      "Supportive fluid therapy if dehydrated"
    ]
  },
  followUp: {
    es: ["Reevaluar en 5–7 días tras finalizar antibiótico", "Investigar causa de brote en colectividades (limpieza, desinfección ambiental)", "Considerar dieta alta en fibra a largo plazo si hay recidivas", "Descartar enteropatía crónica subyacente si recurre >3 veces/año"],
    en: ["Reassess 5–7 days after finishing antibiotics", "Investigate outbreak source in group housing (cleaning, environmental disinfection)", "Consider long-term high-fiber diet if relapses occur", "Rule out underlying chronic enteropathy if recurring >3 times/year"]
  },
  sources: [
    { title: "Bacterial-Associated Diarrhoea in Dogs and Cats — WSAVA", url: "https://www.vin.com/apputil/content/defaultadv1.aspx?pId=11242&catId=31928&id=3860866" },
    { title: "Enteropathogenic Bacteria in Dogs and Cats — J Vet Intern Med 2011", url: "https://onlinelibrary.wiley.com/doi/10.1111/j.1939-1676.2011.00821.x" }
  ],
  vocab: [
    { en: "Tenesmus", es: "Tenesmo", tip: { es: "Término idéntico en ambos idiomas, de origen griego.", en: "—" } },
    { en: "Large-bowel diarrhea", es: "Diarrea de intestino grueso", tip: { es: "Se opone a 'small-bowel diarrhea'; aprende a diferenciarlas en inglés para la anamnesis.", en: "Contrasts with 'small-bowel diarrhea' — learn to distinguish them fluently in history-taking." } },
    { en: "Carrier state", es: "Estado de portador", tip: { es: "Clave para explicar por qué un cultivo positivo no siempre significa enfermedad.", en: "Key phrase for explaining why a positive culture doesn't always mean disease." } },
    { en: "Enterotoxin assay", es: "Ensayo de enterotoxina", tip: { es: "Diferéncialo claramente de 'fecal culture' al hablar con colegas anglosajones.", en: "Clearly distinguish this from 'fecal culture' when talking with English-speaking colleagues." } },
    { en: "Outbreak", es: "Brote", tip: { es: "Muy usado en contexto de residencias/guarderías caninas ('kennel outbreak').", en: "Commonly used for kennel/boarding facility contexts." } },
    { en: "Antibiotic stewardship", es: "Uso responsable de antibióticos", tip: { es: "Concepto muy valorado en el Reino Unido — mencionarlo genera buena impresión profesional.", en: "Highly valued concept in the UK — mentioning it makes a good professional impression." } }
  ],
  quiz: [
    { q: { es: "¿Por qué un cultivo fecal positivo a C. perfringens no confirma la enfermedad?", en: "Why doesn't a positive fecal culture for C. perfringens confirm disease?" },
      options: { es: ["Porque el cultivo nunca detecta la bacteria", "Porque hasta el 80% de perros sanos son portadores", "Porque solo afecta a gatos", "Porque requiere anaerobiosis estricta imposible de lograr"], en: ["Because culture never detects the organism", "Because up to 80% of healthy dogs are carriers", "Because it only affects cats", "Because strict anaerobiosis is impossible to achieve"] },
      correct: 1, explanation: { es: "La alta tasa de portadores asintomáticos hace que el ensayo de enterotoxina sea más útil que el cultivo simple.", en: "The high rate of asymptomatic carriage makes the enterotoxin assay more useful than simple culture." } },
    { q: { es: "¿Qué antibiótico se debería evitar de forma rutinaria por resistencia?", en: "Which antibiotic should be avoided routinely due to resistance?" },
      options: { es: ["Metronidazol", "Tetraciclina", "Amoxicilina-clavulánico", "Tilosina"], en: ["Metronidazole", "Tetracycline", "Amoxicillin-clavulanate", "Tylosin"] },
      correct: 1, explanation: { es: "Se ha descrito ~21% de resistencia in vitro a tetraciclina, por lo que se desaconseja su uso rutinario.", en: "In vitro resistance to tetracycline of ~21% has been reported, so routine use is discouraged." } },
    { q: { es: "¿Cuál es la primera línea de manejo en un caso leve autolimitado?", en: "What is the first-line management for a mild, self-limiting case?" },
      options: { es: ["Antibiótico de amplio espectro inmediato", "Manejo dietético sin antibiótico", "Corticoides sistémicos", "Cirugía exploratoria"], en: ["Immediate broad-spectrum antibiotic", "Dietary management without antibiotics", "Systemic corticosteroids", "Exploratory surgery"] },
      correct: 1, explanation: { es: "Muchos casos son autolimitados y responden solo a manejo dietético.", en: "Many cases are self-limiting and respond to dietary management alone." } },
    { q: { es: "¿Qué tipo de diarrea es más típica de clostridiosis?", en: "What type of diarrhea is most typical of clostridiosis?" },
      options: { es: ["Diarrea de intestino delgado con melena", "Diarrea mucoide de intestino grueso con tenesmo", "Estreñimiento crónico", "Diarrea grasa (esteatorrea)"], en: ["Small-bowel diarrhea with melena", "Mucoid large-bowel diarrhea with tenesmus", "Chronic constipation", "Fatty diarrhea (steatorrhea)"] },
      correct: 1, explanation: { es: "El patrón típico es de intestino grueso, con moco y tenesmo.", en: "The typical pattern is large-bowel, with mucus and tenesmus." } },
    { q: { es: "¿Qué dieta suele ayudar como coadyuvante?", en: "Which diet type is typically helpful as an adjunct?" },
      options: { es: ["Alta en grasa", "Rica en fibra fermentable", "Cruda sin cocinar", "Sin fibra en absoluto"], en: ["High-fat", "Fermentable fiber-enriched", "Raw, uncooked", "Fiber-free"] },
      correct: 1, explanation: { es: "La fibra fermentable ayuda a reducir el crecimiento clostridial y acidificar el colon.", en: "Fermentable fiber helps reduce clostridial overgrowth and acidify the colon." } }
  ],
  clientScenario: {
    title: "Discussing a positive Clostridium result with an owner",
    dialogue: [
      { speaker: "Owner", line: "The lab said his stool tested positive for Clostridium — is that what's causing his diarrhoea?" },
      { speaker: "Vet", line: "It's possible, but Clostridium perfringens is actually found in the gut of many healthy dogs, so a positive culture on its own doesn't confirm it's the cause." },
      { speaker: "Owner", line: "So how do you know if it's actually the problem?" },
      { speaker: "Vet", line: "We look at the whole picture — his symptoms, the type of diarrhoea, and ideally a toxin test, which is more meaningful than culture alone." },
      { speaker: "Owner", line: "What's the treatment plan?" },
      { speaker: "Vet", line: "Given his diarrhoea is fairly mild, I'd like to start with a bland, fibre-enriched diet first, and only add antibiotics if he doesn't improve in a few days." },
      { speaker: "Owner", line: "Sounds sensible, thank you." },
      { speaker: "Vet", line: "Of course — and if he's been in kennels recently, it's worth mentioning that to them too, in case other dogs are affected." }
    ],
    keyPhrases: ["a positive culture on its own doesn't confirm it", "look at the whole picture", "bland, fibre-enriched diet", "worth mentioning to them", "if he doesn't improve in a few days"]
  }
},
// ------------------------------------------------------------
{
  id: "parasitosis",
  icon: "🟣",
  name: { es: "Parasitosis digestivas", en: "Gastrointestinal Parasites" },
  summary: {
    es: "Nematodos (Toxocara, Toxascaris, Ancylostoma/Uncinaria, Trichuris), cestodos (Dipylidium, Taenia, Echinococcus) y protozoos (Giardia, coccidios) que afectan el tracto digestivo, muchos con relevancia zoonósica.",
    en: "Nematodes (Toxocara, Toxascaris, Ancylostoma/Uncinaria, Trichuris), cestodes (Dipylidium, Taenia, Echinococcus) and protozoa (Giardia, coccidia) affecting the GI tract, many with zoonotic relevance."
  },
  anatomyEli5: {
    es: "El intestino delgado está tapizado de millones de vellosidades diminutas (como los pelillos de una toalla) que multiplican muchísimo la superficie disponible para absorber nutrientes. Los parásitos compiten literalmente por esos nutrientes o dañan esas vellosidades: los ancilostomas se 'enganchan' a la pared y chupan sangre directamente (como pequeñas sanguijuelas), mientras que Giardia se pega a la superficie de las vellosidades como un velcro y bloquea mecánicamente la absorción sin invadir el tejido. Por eso puedes tener buen apetito y aun así perder peso o tener anemia.",
    en: "The small intestine is lined with millions of tiny finger-like villi (like the pile of a towel) that massively increase the surface area available for absorbing nutrients. Parasites either compete directly for those nutrients or damage the villi: hookworms literally 'hook' onto the wall and suck blood directly (like tiny leeches), while Giardia sticks to the villus surface like velcro and mechanically blocks absorption without invading the tissue. That's why an animal can have a good appetite and still lose weight or become anemic."
  },
  labClues: {
    es: ["Eosinofilia en un animal joven con signos digestivos = piensa siempre en parásitos antes que en alergias", "Anemia regenerativa + hipoproteinemia en cachorros = sospecha ancilostomas (pérdida de sangre directa)", "Anemia microcítica hipocrómica en parasitosis crónica de baja intensidad (pérdida de sangre mantenida en el tiempo)", "La flotación fecal simple puede dar falso negativo en Giardia — pide siempre ELISA/IFA si hay alta sospecha clínica", "Hipoalbuminemia leve posible en cargas parasitarias altas por la pérdida proteica intestinal"],
    en: ["Eosinophilia in a young animal with GI signs = always think parasites before allergies", "Regenerative anemia + hypoproteinemia in puppies = suspect hookworms (direct blood loss)", "Microcytic, hypochromic anemia in chronic low-grade parasitism (sustained blood loss over time)", "Simple fecal flotation can give a false negative for Giardia — always request ELISA/IFA if clinical suspicion is high", "Mild hypoalbuminemia is possible with heavy parasite burdens due to intestinal protein loss"]
  },
  symptoms: {
    es: ["Diarrea crónica o intermitente, a veces con moco", "Vómito ocasional con nematodos adultos", "Pérdida de peso, pelo deslustrado", "Abdomen distendido en cachorros (áscaris)", "Prurito perianal / 'scooting' (tenias)", "Anemia si hay ancilostomas en cachorros (puede ser grave)"],
    en: ["Chronic or intermittent diarrhea, sometimes mucoid", "Occasional vomiting with adult nematodes", "Weight loss, dull coat", "Distended abdomen in puppies (ascarids)", "Perianal itching / 'scooting' (tapeworms)", "Anemia with hookworms in puppies (can be severe)"]
  },
  differentials: {
    es: ["Enteropatía crónica / IBD", "Intolerancia alimentaria", "EPI", "Clostridiosis / disbiosis", "Neoplasia intestinal en adultos mayores"],
    en: ["Chronic enteropathy / IBD", "Food intolerance", "EPI", "Clostridiosis / dysbiosis", "Intestinal neoplasia in older adults"]
  },
  tests: {
    es: ["Flotación fecal (técnica de concentración por flotación con sulfato de zinc)", "ELISA/IFD para Giardia (más sensible que flotación simple)", "PCR panel de parásitos gastrointestinales si disponible", "Test de antígeno fecal para Ancylostoma/Toxocara en algunos laboratorios", "Cinta adhesiva perianal para Dipylidium"],
    en: ["Fecal flotation (zinc sulfate centrifugation concentration technique)", "Giardia ELISA/IFA (more sensitive than simple flotation)", "GI parasite PCR panel if available", "Fecal antigen test for Ancylostoma/Toxocara at some labs", "Perianal tape test for Dipylidium"]
  },
  treatment: {
    es: [
      "Nematodos (áscaris/ancilostomas): fenbendazol 50 mg/kg PO cada 24 h × 3 días, o pyrantel pamoato 5–10 mg/kg PO dosis única (repetir en 2 semanas)",
      "Cestodos: praziquantel 5 mg/kg PO/SC dosis única",
      "Giardia: fenbendazol 50 mg/kg PO cada 24 h × 5 días (± metronidazol 25 mg/kg PO cada 12 h × 5–7 días); baño para eliminar quistes del pelaje",
      "Coccidios: sulfadimetoxina 50 mg/kg día 1, luego 25 mg/kg cada 24 h × 5–20 días, o toltrazuril/ponazuril según protocolo",
      "Protocolo ESCCAP en cachorros: desparasitación desde 2 semanas de vida, cada 2 semanas hasta las 12 semanas, luego mensual hasta 6 meses",
      "En adultos: frecuencia según categoría de riesgo (A–D perros, A–B gatos) — desde trimestral hasta mensual"
    ],
    en: [
      "Nematodes (ascarids/hookworms): fenbendazole 50 mg/kg PO q24h × 3 days, or pyrantel pamoate 5–10 mg/kg PO single dose (repeat in 2 weeks)",
      "Cestodes: praziquantel 5 mg/kg PO/SC single dose",
      "Giardia: fenbendazole 50 mg/kg PO q24h × 5 days (± metronidazole 25 mg/kg PO q12h × 5–7 days); bathe to remove cysts from coat",
      "Coccidia: sulfadimethoxine 50 mg/kg day 1, then 25 mg/kg q24h × 5–20 days, or toltrazuril/ponazuril per protocol",
      "ESCCAP puppy protocol: deworm from 2 weeks of age, every 2 weeks until 12 weeks, then monthly until 6 months",
      "Adults: frequency based on risk category (A–D dogs, A–B cats) — ranging from quarterly to monthly"
    ]
  },
  followUp: {
    es: ["Repetir flotación fecal 2–4 semanas tras tratamiento", "Educar sobre higiene ambiental (recogida de heces) por riesgo zoonósico", "Desparasitar a todos los animales convivientes", "Vigilar cachorros con anemia por ancilostomas (riesgo vital)"],
    en: ["Repeat fecal flotation 2–4 weeks post-treatment", "Educate on environmental hygiene (poop removal) due to zoonotic risk", "Deworm all in-contact animals", "Monitor puppies with hookworm anemia (life-threatening risk)"]
  },
  sources: [
    { title: "ESCCAP Guideline 01 — Worm Control in Dogs and Cats, 7th edition", url: "https://www.esccap.org/uploads/docs/biu0jhej_0778_ESCCAP_GL1__English_2025_v21_1p.pdf" },
    { title: "ESCCAP — Scheme for individual deworming of cats", url: "https://www.esccap.org/deworming-cats/" }
  ],
  vocab: [
    { en: "Roundworm", es: "Áscaris / lombriz redonda", tip: { es: "'Roundworm' es el término general en inglés; 'ascarid' es más técnico.", en: "'Roundworm' is the general lay term; 'ascarid' is more technical." } },
    { en: "Hookworm", es: "Ancilostoma / uncinaria", tip: { es: "Muy relevante en climas cálidos del Reino Unido e Irlanda importados; causa anemia grave en cachorros.", en: "Very relevant in warm climates and imported dogs in the UK/Ireland; causes severe anemia in puppies." } },
    { en: "Whipworm", es: "Tricocéfalo", tip: { es: "Huevos muy resistentes en el ambiente — explica bien la reinfección en inglés con 'environmental contamination'.", en: "Very resistant eggs in the environment — explain reinfection well using 'environmental contamination'." } },
    { en: "Tapeworm", es: "Tenia / cestodo", tip: { es: "'Flea tapeworm' es el nombre coloquial de Dipylidium caninum.", en: "'Flea tapeworm' is the lay name for Dipylidium caninum." } },
    { en: "Fecal flotation", es: "Flotación fecal", tip: { es: "En inglés británico se escribe 'faecal flotation' (con 'ae').", en: "British English spells it 'faecal flotation' (with 'ae')." } },
    { en: "Zoonotic risk", es: "Riesgo zoonósico", tip: { es: "Frase clave para justificar la desparasitación regular a un propietario en inglés.", en: "Key phrase for justifying regular deworming to an owner." } },
    { en: "Scooting", es: "Arrastrar el trasero", tip: { es: "Expresión coloquial muy usada por propietarios en inglés, no en textos técnicos.", en: "Very common colloquial owner term, not used in technical texts." } },
    { en: "Deworming schedule", es: "Pauta/calendario de desparasitación", tip: { es: "Practica explicar el calendario ESCCAP en inglés con soltura.", en: "Practise explaining the ESCCAP schedule fluently." } }
  ],
  quiz: [
    { q: { es: "¿Desde qué edad recomienda ESCCAP iniciar la desparasitación en cachorros?", en: "From what age does ESCCAP recommend starting deworming in puppies?" },
      options: { es: ["2 semanas", "8 semanas", "6 meses", "1 año"], en: ["2 weeks", "8 weeks", "6 months", "1 year"] },
      correct: 0, explanation: { es: "ESCCAP recomienda iniciar a las 2 semanas de vida, repitiendo cada 2 semanas hasta las 12 semanas.", en: "ESCCAP recommends starting at 2 weeks of age, repeating every 2 weeks until 12 weeks." } },
    { q: { es: "¿Qué fármaco es de elección frente a cestodos?", en: "Which drug is first choice against cestodes?" },
      options: { es: ["Praziquantel", "Pyrantel pamoato", "Fenbendazol solo", "Sulfadimetoxina"], en: ["Praziquantel", "Pyrantel pamoate", "Fenbendazole alone", "Sulfadimethoxine"] },
      correct: 0, explanation: { es: "El praziquantel es el fármaco de elección para tenias (Dipylidium, Taenia, Echinococcus).", en: "Praziquantel is the drug of choice for tapeworms (Dipylidium, Taenia, Echinococcus)." } },
    { q: { es: "¿Qué test es más sensible para Giardia que la flotación simple?", en: "Which test is more sensitive for Giardia than simple flotation?" },
      options: { es: ["ELISA/IFA de Giardia", "Hemograma completo", "Ecografía abdominal", "Bioquímica hepática"], en: ["Giardia ELISA/IFA", "Complete blood count", "Abdominal ultrasound", "Liver chemistry panel"] },
      correct: 0, explanation: { es: "El ELISA/IFA de Giardia detecta antígenos/quistes con mayor sensibilidad que la flotación aislada.", en: "Giardia ELISA/IFA detects antigens/cysts with greater sensitivity than flotation alone." } },
    { q: { es: "¿Por qué el fenbendazol se usa 3–5 días y no en dosis única?", en: "Why is fenbendazole given for 3–5 days rather than as a single dose?" },
      options: { es: ["Por su mecanismo de acción, requiere exposición prolongada a las larvas/parásitos", "Porque es tóxico en dosis única", "Porque solo actúa de noche", "No es cierto, siempre es dosis única"], en: ["Its mechanism of action requires prolonged exposure to larvae/parasites", "It is toxic as a single dose", "It only works at night", "This is false, it is always single-dose"] },
      correct: 0, explanation: { es: "El fenbendazol actúa sobre la síntesis de microtúbulos y necesita varios días de exposición para ser eficaz frente a todos los estadios.", en: "Fenbendazole acts on microtubule synthesis and needs several days of exposure to be effective against all life stages." } },
    { q: { es: "¿Qué parásito puede causar anemia grave y potencialmente mortal en cachorros?", en: "Which parasite can cause severe, potentially fatal anemia in puppies?" },
      options: { es: ["Ancilostomas (hookworms)", "Dipylidium caninum", "Toxascaris leonina", "Giardia"], en: ["Hookworms (Ancylostoma)", "Dipylidium caninum", "Toxascaris leonina", "Giardia"] },
      correct: 0, explanation: { es: "Los ancilostomas son hematófagos y pueden causar anemia grave, incluso mortal, en cachorros muy parasitados.", en: "Hookworms are blood-feeders and can cause severe, even fatal, anemia in heavily infected puppies." } }
  ],
  clientScenario: {
    title: "Explaining a deworming schedule to a new puppy owner",
    dialogue: [
      { speaker: "Owner", line: "How often does my puppy actually need worming? The breeder already did it once." },
      { speaker: "Vet", line: "Puppies need worming quite frequently at first — every two weeks from two weeks of age until twelve weeks, because roundworms can be passed from the mother even before birth." },
      { speaker: "Owner", line: "That seems like a lot!" },
      { speaker: "Vet", line: "I know it sounds intense, but after twelve weeks we drop to monthly until six months, and then it's based on his lifestyle and risk — for example, whether he hunts or eats raw food." },
      { speaker: "Owner", line: "Is this just for his health, or could it affect us too?" },
      { speaker: "Vet", line: "Good question — some of these parasites, like roundworms, are zoonotic, meaning they can potentially infect people too, especially children. That's why regular worming and picking up poop promptly both matter." },
      { speaker: "Owner", line: "Got it, I'll stick to the schedule." },
      { speaker: "Vet", line: "Perfect — I'll print you a little calendar so it's easy to follow." }
    ],
    keyPhrases: ["worming (UK) / deworming (US)", "passed from the mother", "based on his lifestyle and risk", "zoonotic", "picking up poop promptly", "stick to the schedule"]
  }
},
// ------------------------------------------------------------
{
  id: "parvovirosis",
  icon: "🔵",
  name: { es: "Parvovirosis canina", en: "Canine Parvoviral Enteritis" },
  summary: {
    es: "Enteritis vírica altamente contagiosa (CPV-2) que afecta sobre todo a cachorros no vacunados/incompletamente vacunados, con destrucción del epitelio de las criptas intestinales y de la médula ósea.",
    en: "Highly contagious viral enteritis (CPV-2) affecting mainly unvaccinated or incompletely vaccinated puppies, causing destruction of intestinal crypt epithelium and bone marrow."
  },
  anatomyEli5: {
    es: "El revestimiento del intestino es como una cinta transportadora: en la base de cada vellosidad hay 'criptas' que fabrican células nuevas constantemente para reemplazar a las que se desgastan en la punta cada 3–5 días. El parvovirus ataca específicamente a las células que se dividen muy rápido — por eso destruye la 'fábrica' (las criptas), y la cinta transportadora se para: la vellosidad se colapsa, el intestino pierde su barrera y las bacterias/toxinas pasan directamente a la sangre. Por el mismo motivo ataca a la médula ósea (que también fabrica células muy rápido), provocando la bajada de glóbulos blancos característica.",
    en: "The intestinal lining works like a conveyor belt: at the base of each villus there are 'crypts' constantly producing new cells to replace those worn out at the tip every 3–5 days. Parvovirus specifically attacks rapidly dividing cells — so it destroys the 'factory' (the crypts), and the conveyor belt stops: the villus collapses, the gut loses its barrier function, and bacteria/toxins pass straight into the bloodstream. For the same reason it attacks the bone marrow (which also makes cells very fast), causing the characteristic drop in white blood cells."
  },
  labClues: {
    es: ["Neutropenia/leucopenia marcada = la pista hematológica más característica (misma diana: células de división rápida)", "El grado de neutropenia suele correlacionar con la gravedad/pronóstico", "Hipoglucemia frecuente (sepsis + falta de ingesta) — vigilar en cachorros pequeños", "Hipopotasemia común por vómito/diarrea, corregir en fluidoterapia", "PCR/albúmina baja si hay pérdida proteica intestinal marcada", "Cachorro + leucopenia + diarrea hemorrágica = parvo hasta que se demuestre lo contrario"],
    en: ["Marked neutropenia/leukopenia = the most characteristic hematological clue (same target: rapidly dividing cells)", "The degree of neutropenia often correlates with severity/prognosis", "Hypoglycemia is common (sepsis + poor intake) — watch closely in small puppies", "Hypokalemia is common from vomiting/diarrhea, correct during fluid therapy", "Low CRP/albumin if there's marked intestinal protein loss", "Puppy + leukopenia + bloody diarrhea = parvo until proven otherwise"]
  },
  symptoms: {
    es: ["Vómitos y diarrea hemorrágica intensa", "Letargia profunda, anorexia", "Fiebre o hipotermia", "Deshidratación rápida", "Dolor abdominal", "Leucopenia/neutropenia marcada"],
    en: ["Vomiting and severe hemorrhagic diarrhea", "Profound lethargy, anorexia", "Fever or hypothermia", "Rapid dehydration", "Abdominal pain", "Marked leukopenia/neutropenia"]
  },
  differentials: {
    es: ["AHDS", "Clostridiosis grave", "Coronavirus canino entérico", "Intoxicación", "Cuerpo extraño con perforación", "Sepsis de otro origen"],
    en: ["AHDS", "Severe clostridiosis", "Canine enteric coronavirus", "Toxin ingestion", "Foreign body with perforation", "Sepsis from another source"]
  },
  tests: {
    es: ["Test rápido de antígeno fecal (SNAP ELISA) — falsos negativos posibles en fases tardías o tras vacunación reciente", "Hemograma (neutropenia característica)", "Electrolitos y glucosa (frecuente hipoglucemia/hipopotasemia)", "PCR fecal si el SNAP es dudoso"],
    en: ["Rapid fecal antigen test (SNAP ELISA) — false negatives possible late in disease or after recent vaccination", "CBC (characteristic neutropenia)", "Electrolytes and glucose (hypoglycemia/hypokalemia are common)", "Fecal PCR if SNAP result is equivocal"]
  },
  treatment: {
    es: [
      "Protocolo ambulatorio (casos sin shock): fluidos SC, maropitant 1 mg/kg SC cada 24 h, cefovecin 8 mg/kg SC dosis única (o ampicilina), revisión diaria en clínica 3–4 días (~80% de éxito)",
      "Protocolo hospitalario (casos graves/shock): fluidoterapia IV con bolos de cristaloides, suplementación de dextrosa si hipoglucemia, suplementación de potasio",
      "Antibióticos IV de amplio espectro si hay neutropenia/riesgo séptico (ampicilina + enrofloxacino, o ampicilina + metronidazol)",
      "Antieméticos: maropitant ± ondansetrón",
      "Nutrición enteral precoz (sonda nasoesofágica) en cuanto se controle el vómito — ya no se recomienda ayuno prolongado",
      "Desparasitación una vez estabilizado",
      "Aislamiento estricto y desinfección ambiental (lejía diluida 1:30, el virus sobrevive >1 año en el ambiente)"
    ],
    en: [
      "Outpatient protocol (non-shock cases): SC fluids, maropitant 1 mg/kg SC every 24 h, cefovecin 8 mg/kg SC single dose (or ampicillin), daily clinic recheck for 3–4 days (~80% success rate)",
      "Inpatient protocol (severe/shock cases): IV fluid therapy with crystalloid boluses, dextrose supplementation if hypoglycemic, potassium supplementation",
      "Broad-spectrum IV antibiotics if neutropenic/septic risk (ampicillin + enrofloxacin, or ampicillin + metronidazole)",
      "Antiemetics: maropitant ± ondansetron",
      "Early enteral nutrition (nasoesophageal tube) once vomiting is controlled — prolonged fasting is no longer recommended",
      "Deworming once stabilized",
      "Strict isolation and environmental disinfection (diluted bleach 1:30; the virus survives >1 year in the environment)"
    ]
  },
  followUp: {
    es: ["Repetir hemograma hasta normalización de neutrófilos", "Completar/reiniciar el protocolo vacunal tras la recuperación", "Educar sobre bioseguridad en el hogar (otros perros no vacunados)", "Vigilar complicaciones a largo plazo raras (intususcepción, miocarditis en cachorros muy jóvenes)"],
    en: ["Repeat CBC until neutrophil count normalizes", "Complete/restart the vaccination protocol after recovery", "Educate on household biosecurity (other unvaccinated dogs)", "Watch for rare long-term complications (intussusception, myocarditis in very young puppies)"]
  },
  sources: [
    { title: "CSU Outpatient Treatment Protocol for Canine Parvovirus", url: "https://ufl.pb.unizin.org/app/uploads/sites/51/2021/05/CSU-Outpatient-CPV-Treatment-Protocol.pdf" },
    { title: "Update on Canine Parvoviral Enteritis — PMC", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7467068/" }
  ],
  vocab: [
    { en: "Parvovirus / 'parvo'", es: "Parvovirus / 'parvo'", tip: { es: "'Parvo' es la forma coloquial universal, úsala con propietarios sin problema.", en: "'Parvo' is the universal colloquial form — fine to use with owners." } },
    { en: "Neutropenia", es: "Neutropenia", tip: { es: "Explica el riesgo de sepsis asociado de forma sencilla: 'his immune system is very low right now'.", en: "Explain the associated sepsis risk simply: 'his immune system is very low right now'." } },
    { en: "SNAP test", es: "Test rápido / SNAP test", tip: { es: "'SNAP' es la marca comercial (IDEXX) pero se usa como término genérico en la clínica anglosajona.", en: "'SNAP' is the IDEXX brand name but used generically in English-speaking practice." } },
    { en: "Isolation ward / barrier nursing", es: "Sala de aislamiento / manejo en barrera", tip: { es: "'Barrier nursing' es un término clave de bioseguridad hospitalaria en inglés.", en: "'Barrier nursing' is a key hospital biosecurity term." } },
    { en: "Environmental contamination", es: "Contaminación ambiental", tip: { es: "Explica bien por qué el virus persiste meses/años en el jardín o la perrera.", en: "Use this to explain why the virus persists for months/years in the yard or kennel." } },
    { en: "Guarded to poor prognosis", es: "Pronóstico reservado a malo", tip: { es: "Frase estándar en inglés clínico para comunicar gravedad sin alarmar en exceso.", en: "Standard clinical English phrase to convey severity without over-alarming." } },
    { en: "Vaccination booster", es: "Recuerdo/refuerzo vacunal", tip: { es: "'Booster' es la palabra estándar para 'dosis de recuerdo' en inglés veterinario.", en: "—" } }
  ],
  quiz: [
    { q: { es: "¿Qué población es más susceptible a parvovirosis?", en: "Which population is most susceptible to parvovirus?" },
      options: { es: ["Perros adultos vacunados", "Cachorros no vacunados/incompletamente vacunados", "Gatos esterilizados", "Perros geriátricos"], en: ["Fully vaccinated adult dogs", "Unvaccinated/incompletely vaccinated puppies", "Neutered cats", "Geriatric dogs"] },
      correct: 1, explanation: { es: "Los cachorros sin cobertura vacunal completa son el grupo de mayor riesgo.", en: "Puppies without complete vaccine coverage are the highest-risk group." } },
    { q: { es: "¿Qué hallazgo hematológico es característico de parvovirosis?", en: "What hematological finding is characteristic of parvovirus?" },
      options: { es: ["Neutrofilia marcada", "Neutropenia marcada", "Eosinofilia", "Trombocitosis"], en: ["Marked neutrophilia", "Marked neutropenia", "Eosinophilia", "Thrombocytosis"] },
      correct: 1, explanation: { es: "El virus afecta a la médula ósea, causando neutropenia característica.", en: "The virus affects bone marrow, causing characteristic neutropenia." } },
    { q: { es: "¿Qué tasa de éxito aproximada tiene el protocolo ambulatorio en casos seleccionados?", en: "What is the approximate success rate of the outpatient protocol in selected cases?" },
      options: { es: ["~20%", "~50%", "~80%", "100%"], en: ["~20%", "~50%", "~80%", "100%"] },
      correct: 2, explanation: { es: "Estudios muestran un éxito aproximado del 80% en perros sin shock manejados ambulatoriamente.", en: "Studies show approximately 80% success in non-shock dogs managed as outpatients." } },
    { q: { es: "¿Cuánto tiempo puede sobrevivir el virus en el ambiente?", en: "How long can the virus survive in the environment?" },
      options: { es: ["Unas horas", "1–2 semanas", "Más de 1 año", "Nunca sobrevive fuera del huésped"], en: ["A few hours", "1–2 weeks", "More than 1 year", "It never survives outside the host"] },
      correct: 2, explanation: { es: "El parvovirus es extremadamente resistente y puede persistir más de un año en el ambiente.", en: "Parvovirus is extremely resistant and can persist for more than a year in the environment." } },
    { q: { es: "¿Cuál es el enfoque nutricional actual recomendado?", en: "What is the currently recommended nutritional approach?" },
      options: { es: ["Ayuno estricto hasta resolución completa", "Nutrición enteral precoz en cuanto se controla el vómito", "Solo nutrición parenteral siempre", "Dieta alta en grasa desde el ingreso"], en: ["Strict fasting until full resolution", "Early enteral nutrition once vomiting is controlled", "Only parenteral nutrition, always", "High-fat diet from admission"] },
      correct: 1, explanation: { es: "La evidencia actual apoya la alimentación enteral precoz frente al ayuno prolongado.", en: "Current evidence supports early enteral feeding over prolonged fasting." } }
  ],
  clientScenario: {
    title: "Delivering a parvovirus diagnosis and discussing treatment options",
    dialogue: [
      { speaker: "Owner", line: "Is it true parvo can be fatal? He's only 10 weeks old and only had his first vaccine." },
      { speaker: "Vet", line: "It can be serious, especially in young, incompletely vaccinated puppies like him, but with prompt treatment many puppies do recover." },
      { speaker: "Owner", line: "What are our options? I'm worried about the cost of hospitalisation." },
      { speaker: "Vet", line: "That's a completely fair concern. Since he's not in shock, he may be a good candidate for our outpatient protocol — daily visits for fluids and anti-sickness medication, which is more affordable and still has a good success rate, around 80%." },
      { speaker: "Owner", line: "And if he doesn't improve?" },
      { speaker: "Vet", line: "If he deteriorates — becomes weaker, stops responding to fluids, or develops a very low white cell count — we'd recommend admitting him for more intensive, round-the-clock care." },
      { speaker: "Owner", line: "What about our other dog at home?" },
      { speaker: "Vet", line: "Good thinking — please keep them separated, disinfect anything he's been in contact with using diluted bleach, and make sure your other dog's vaccinations are fully up to date." }
    ],
    keyPhrases: ["incompletely vaccinated", "outpatient protocol", "success rate", "round-the-clock care", "keep them separated", "diluted bleach", "up to date"]
  }
},
// ------------------------------------------------------------
{
  id: "cuerpo_extrano",
  icon: "⚪",
  name: { es: "Cuerpo extraño / obstrucción gastrointestinal", en: "GI Foreign Body / Obstruction" },
  summary: {
    es: "Obstrucción mecánica del tracto digestivo por objeto ingerido (juguetes, huesos, cuerpos extraños lineales — hilo/cuerda especialmente en gatos). Puede ser completa o parcial, y de intestino alto o bajo.",
    en: "Mechanical obstruction of the GI tract by an ingested object (toys, bones, linear foreign bodies — string/thread especially in cats). May be complete or partial, and high or low in the GI tract."
  },
  anatomyEli5: {
    es: "Imagina el tubo digestivo como una manguera larga que empuja su contenido hacia adelante mediante ondas de contracción (peristaltismo). Si algo bloquea la manguera, todo lo que llega desde 'arriba' (comida, gas, jugo gástrico) se acumula y distiende la zona antes del bloqueo, como agua acumulándose antes de una presa. Si el bloqueo está muy arriba (cerca del estómago), el animal vomita mucho ácido gástrico, y con él se pierden cloro y potasio de forma desproporcionada — eso deja una 'firma' muy característica en la analítica que ayuda a localizar dónde está el problema sin necesidad de verlo directamente.",
    en: "Think of the GI tract as a long hose that pushes its contents forward using waves of contraction (peristalsis). If something blocks the hose, everything arriving from 'upstream' (food, gas, gastric juice) backs up and distends the segment before the blockage, like water pooling behind a dam. If the blockage is high up (near the stomach), the animal vomits a lot of gastric acid, and with it disproportionate amounts of chloride and potassium are lost — this leaves a very characteristic 'signature' on bloodwork that helps localize the problem without seeing it directly."
  },
  labClues: {
    es: ["Alcalosis metabólica hipoclorémica e hipopotasémica por vómito = pista clásica de obstrucción alta (estómago/duodeno proximal)", "Hemoconcentración por deshidratación", "Azotemia prerrenal leve-moderada", "Neutrofilia con desviación a la izquierda marcada o neutrófilos tóxicos = sospecha de perforación/peritonitis séptica concurrente", "Electrolitos normales no descartan obstrucción — depende de la localización y el tiempo de evolución"],
    en: ["Hypochloremic, hypokalemic metabolic alkalosis from vomiting = classic clue for a high obstruction (stomach/proximal duodenum)", "Hemoconcentration from dehydration", "Mild-moderate prerenal azotemia", "Marked left-shift neutrophilia or toxic neutrophils = suspect concurrent perforation/septic peritonitis", "Normal electrolytes don't rule out obstruction — it depends on location and how long it's been present"]
  },
  symptoms: {
    es: ["Vómitos agudos y persistentes", "Anorexia", "Dolor abdominal / postura antiálgica", "Letargia", "En cuerpo extraño lineal: hilo visible bajo la lengua (¡revisar siempre en gatos!)", "Distensión abdominal si hay obstrucción completa"],
    en: ["Acute, persistent vomiting", "Anorexia", "Abdominal pain / guarding posture", "Lethargy", "With linear foreign bodies: visible string under the tongue (always check in cats!)", "Abdominal distension with complete obstruction"]
  },
  differentials: {
    es: ["Pancreatitis", "Gastroenteritis aguda", "Intususcepción", "Vólvulo gástrico (GDV)", "Íleo funcional", "Neoplasia intestinal"],
    en: ["Pancreatitis", "Acute gastroenteritis", "Intussusception", "Gastric dilatation-volvulus (GDV)", "Functional ileus", "Intestinal neoplasia"]
  },
  tests: {
    es: ["Radiografía abdominal (sensibilidad limitada, ~56% para detectar el cuerpo extraño)", "Ecografía abdominal (más sensible; detecta también el patrón en 'acordeón' del cuerpo extraño lineal)", "Estudio de contraste si hay duda diagnóstica", "Hemograma/bioquímica/electrolitos previos a cirugía", "Explorar debajo de la lengua en gatos (cuerpo extraño lineal)"],
    en: ["Abdominal radiographs (limited sensitivity, ~56% for detecting the foreign body)", "Abdominal ultrasound (more sensitive; also detects the 'accordion' pattern of linear foreign bodies)", "Contrast study if diagnosis is uncertain", "CBC/chemistry/electrolytes prior to surgery", "Check under the tongue in cats (linear foreign body)"]
  },
  treatment: {
    es: [
      "Estabilización previa: fluidoterapia IV, corrección de electrolitos",
      "Obstrucción completa o signos de perforación: cirugía inmediata (enterotomía o resección-anastomosis según daño tisular)",
      "Obstrucción parcial/baja sin signos de shock: ventana de estabilización de hasta 12 h antes de cirugía",
      "Cuerpo extraño gástrico accesible: intento de extracción endoscópica antes de cirugía",
      "Analgesia multimodal (evitar AINEs si hay riesgo de perforación)",
      "Antibióticos de amplio espectro si hay contaminación/perforación intraoperatoria",
      "Postoperatorio: comidas pequeñas y frecuentes, dieta baja en grasa y muy digestible durante varios días"
    ],
    en: [
      "Pre-surgical stabilization: IV fluid therapy, electrolyte correction",
      "Complete obstruction or signs of perforation: immediate surgery (enterotomy or resection-anastomosis depending on tissue damage)",
      "Partial/low obstruction without shock: stabilization window of up to 12 h before surgery",
      "Accessible gastric foreign body: attempt endoscopic retrieval before surgery",
      "Multimodal analgesia (avoid NSAIDs if perforation risk)",
      "Broad-spectrum antibiotics if intraoperative contamination/perforation",
      "Postoperative: small, frequent meals, low-fat and highly digestible diet for several days"
    ]
  },
  followUp: {
    es: ["Vigilar dehiscencia de sutura intestinal (ventana de riesgo 7–10 días)", "Control de apetito, vómito y dolor tras el alta", "Retirada de puntos/grapas a los 10–14 días", "Educar sobre prevención (supervisión de juguetes, no dejar hilos/agujas accesibles)"],
    en: ["Monitor for intestinal suture line dehiscence (risk window 7–10 days)", "Monitor appetite, vomiting and pain after discharge", "Suture/staple removal at 10–14 days", "Educate on prevention (supervise toys, keep string/needles inaccessible)"]
  },
  sources: [
    { title: "Clinical findings and outcomes of surgical treatment of chronic GI foreign body obstructions — PMC", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9536220/" },
    { title: "Endoscopic and Surgical Removal of GI Foreign Bodies in Dogs — PMC", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9179859/" }
  ],
  vocab: [
    { en: "Foreign body (FB)", es: "Cuerpo extraño", tip: { es: "'FB' es la abreviatura estándar en historiales en inglés.", en: "'FB' is the standard shorthand in English medical records." } },
    { en: "Linear foreign body", es: "Cuerpo extraño lineal", tip: { es: "Siempre revisa debajo de la lengua en gatos — pregúntalo con 'has he been playing with string/thread?'", en: "Always check under the tongue in cats — ask owners 'has he been playing with string/thread?'" } },
    { en: "Enterotomy", es: "Enterotomía", tip: { es: "Distíngue la de 'resection and anastomosis' (resección-anastomosis), mucho más agresiva.", en: "Distinguish it from 'resection and anastomosis', a much more aggressive procedure." } },
    { en: "Dehiscence", es: "Dehiscencia", tip: { es: "Se pronuncia /diːˈhɪsəns/ — palabra clave en el seguimiento postquirúrgico.", en: "—" } },
    { en: "'Accordion sign'", es: "Signo del 'acordeón'", tip: { es: "Hallazgo ecográfico clásico de cuerpo extraño lineal — muy visual para explicar a colegas.", en: "Classic ultrasound finding for linear foreign bodies — a very visual way to explain to colleagues." } },
    { en: "Exploratory laparotomy", es: "Laparotomía exploratoria", tip: { es: "Frase estándar para explicar a un propietario que se abrirá el abdomen para buscar y tratar el problema.", en: "Standard phrase for explaining to an owner that the abdomen will be opened to find and treat the problem." } },
    { en: "Prognosis worsens with time", es: "El pronóstico empeora con el tiempo", tip: { es: "Argumento clave para justificar la urgencia quirúrgica ante un propietario dudoso.", en: "Key argument for justifying surgical urgency to a hesitant owner." } }
  ],
  quiz: [
    { q: { es: "¿Qué prueba de imagen tiene mayor sensibilidad para detectar cuerpos extraños GI?", en: "Which imaging test has higher sensitivity for detecting GI foreign bodies?" },
      options: { es: ["Radiografía simple", "Ecografía abdominal", "Análisis de orina", "Electrocardiograma"], en: ["Plain radiography", "Abdominal ultrasound", "Urinalysis", "Electrocardiogram"] },
      correct: 1, explanation: { es: "La ecografía detecta más cuerpos extraños que la radiografía simple, que solo detectó 9/16 en un estudio.", en: "Ultrasound detects more foreign bodies than plain radiography, which only detected 9/16 in one study." } },
    { q: { es: "¿Qué situación exige cirugía inmediata sin ventana de espera?", en: "Which situation requires immediate surgery with no waiting window?" },
      options: { es: ["Obstrucción parcial estable", "Obstrucción completa o signos de perforación", "Cuerpo extraño ya expulsado", "Vómito ocasional leve"], en: ["Stable partial obstruction", "Complete obstruction or signs of perforation", "Foreign body already passed", "Occasional mild vomiting"] },
      correct: 1, explanation: { es: "La obstrucción completa o la perforación son emergencias quirúrgicas inmediatas.", en: "Complete obstruction or perforation are immediate surgical emergencies." } },
    { q: { es: "¿Qué se debe revisar siempre en gatos con sospecha de cuerpo extraño?", en: "What should always be checked in cats with a suspected foreign body?" },
      options: { es: ["Las orejas", "Debajo de la lengua (hilo/cuerda)", "Las almohadillas plantares", "El ano exclusivamente"], en: ["The ears", "Under the tongue (string/thread)", "The paw pads", "The anus exclusively"] },
      correct: 1, explanation: { es: "Los gatos son propensos a cuerpos extraños lineales anclados bajo la lengua.", en: "Cats are prone to linear foreign bodies anchored under the tongue." } },
    { q: { es: "¿Qué factor se asocia a mayor riesgo de dehiscencia postquirúrgica?", en: "Which factor is associated with higher risk of postoperative dehiscence?" },
      options: { es: ["Cuerpo extraño lineal e hipoalbuminemia", "Edad joven del paciente", "Uso de sutura reabsorbible", "Ayuno postoperatorio de 12 h"], en: ["Linear foreign body and hypoalbuminemia", "Young patient age", "Use of absorbable suture", "12-hour postoperative fasting"] },
      correct: 0, explanation: { es: "El cuerpo extraño lineal, la hipoalbuminemia y la duración prolongada de la cirugía aumentan el riesgo de dehiscencia.", en: "Linear foreign body, hypoalbuminemia, and prolonged surgical duration increase dehiscence risk." } },
    { q: { es: "¿Qué tipo de dieta se recomienda en el postoperatorio inmediato?", en: "What type of diet is recommended in the immediate postoperative period?" },
      options: { es: ["Alta en grasa en grandes cantidades", "Comidas pequeñas, frecuentes, bajas en grasa y muy digestibles", "Ayuno de una semana", "Dieta cruda"], en: ["Large amounts of high-fat food", "Small, frequent, low-fat, highly digestible meals", "One week of fasting", "Raw diet"] },
      correct: 1, explanation: { es: "Se recomienda reintroducir la alimentación pronto con comidas pequeñas y digestibles.", en: "Early reintroduction of feeding with small, digestible meals is recommended." } }
  ],
  clientScenario: {
    title: "Recommending surgery for a suspected foreign body",
    dialogue: [
      { speaker: "Owner", line: "You think he's swallowed something? He does chew his toys a lot..." },
      { speaker: "Vet", line: "Yes, the ultrasound shows a section of bowel that's obstructed, consistent with a foreign object stuck inside." },
      { speaker: "Owner", line: "Can it just pass on its own?" },
      { speaker: "Vet", line: "Unfortunately, given the pattern we're seeing, it looks like a complete obstruction, which won't resolve on its own and can become life-threatening if we wait — the bowel wall can lose its blood supply." },
      { speaker: "Owner", line: "So he needs surgery today?" },
      { speaker: "Vet", line: "Yes, I'd recommend an exploratory laparotomy now. We'll stabilise him with fluids first, then go in, remove the object, and check the rest of the bowel is healthy." },
      { speaker: "Owner", line: "What's recovery like?" },
      { speaker: "Vet", line: "Most dogs do very well. We'll keep a close eye on the surgery site for the first week to ten days, and start him on small, bland meals once he's ready to eat." }
    ],
    keyPhrases: ["consistent with a foreign object", "won't resolve on its own", "life-threatening if we wait", "exploratory laparotomy", "keep a close eye on the surgery site", "small, bland meals"]
  }
},
// ------------------------------------------------------------
{
  id: "enteropatia_cronica",
  icon: "🟤",
  name: { es: "Enteropatía crónica inflamatoria (antes 'IBD')", en: "Chronic Inflammatory Enteropathy (formerly 'IBD')" },
  summary: {
    es: "Grupo de trastornos digestivos con signos gastrointestinales persistentes o recurrentes (≥3 semanas) e inflamación variable de la mucosa. El consenso ACVIM 2026 recomienda evitar el término 'IBD' y usar 'enteropatía crónica inflamatoria' (CIE).",
    en: "A group of GI disorders with persistent or recurrent GI signs (≥3 weeks) and variable mucosal inflammation. The 2026 ACVIM consensus recommends avoiding the term 'IBD' in favor of 'chronic inflammatory enteropathy' (CIE)."
  },
  anatomyEli5: {
    es: "Recuerda la imagen de las vellosidades intestinales como los pelillos de una toalla: cuantas más y más altas, más superficie para absorber. La inflamación crónica es como planchar esa toalla una y otra vez — con el tiempo los 'pelillos' se aplanan y se acortan, reduciendo drásticamente la superficie de absorción aunque el intestino siga pareciendo 'un tubo normal' por fuera. Además, dentro de cada vellosidad hay un pequeño vaso linfático (lacteal) que recoge grasas y proteínas; si la inflamación lo bloquea (linfangiectasia), esas proteínas se escapan hacia la luz intestinal en vez de ir a la sangre — de ahí la enteropatía perdedora de proteínas.",
    en: "Picture the intestinal villi as the pile of a towel: the more and taller they are, the more surface area for absorption. Chronic inflammation is like ironing that towel over and over — over time the 'pile' flattens and shortens, drastically reducing absorptive surface even though the gut still looks like 'a normal tube' from the outside. Inside each villus there's also a tiny lymphatic vessel (lacteal) that collects fats and proteins; if inflammation blocks it (lymphangiectasia), those proteins leak into the gut lumen instead of reaching the bloodstream — hence protein-losing enteropathy."
  },
  labClues: {
    es: ["Albúmina Y globulinas bajas a la vez (panhipoproteinemia) = pista clásica de que el intestino está perdiendo proteína (PLE) — distinto del hígado (suele bajar solo albúmina) o riñón (pérdida glomerular, también solo albúmina)", "Cobalamina baja frecuente; folato puede ser normal, bajo o alto", "Linfopenia si hay linfangiectasia concurrente", "Colesterol bajo en linfangiectasia (se pierde junto con la grasa)", "Ecografía con engrosamiento de mucosa o patrón 'moteado' hiperecoico sugiere infiltración/linfangiectasia"],
    en: ["Both albumin AND globulins low at the same time (panhypoproteinemia) = classic clue that the gut is losing protein (PLE) — different from the liver (usually only albumin drops) or kidney (glomerular loss, also usually only albumin)", "Low cobalamin is common; folate may be normal, low, or high", "Lymphopenia if concurrent lymphangiectasia", "Low cholesterol in lymphangiectasia (lost along with fat)", "Ultrasound showing mucosal thickening or a hyperechoic 'speckled' pattern suggests infiltration/lymphangiectasia"]
  },
  symptoms: {
    es: ["Vómito y/o diarrea crónicos o recurrentes (>3 semanas)", "Pérdida de peso, disminución del apetito", "Borborigmos, flatulencia", "Heces blandas intermitentes, a veces con moco/sangre", "Hipoalbuminemia y ascitis en casos avanzados (enteropatía perdedora de proteínas)"],
    en: ["Chronic or recurrent vomiting and/or diarrhea (>3 weeks)", "Weight loss, decreased appetite", "Borborygmi, flatulence", "Intermittent soft stool, sometimes with mucus/blood", "Hypoalbuminemia and ascites in advanced cases (protein-losing enteropathy)"]
  },
  differentials: {
    es: ["Parasitosis (descartar siempre primero)", "Intolerancia/alergia alimentaria", "EPI", "Linfoma intestinal / neoplasia GI", "Enteropatía perdedora de proteínas de otras causas", "Disbiosis / clostridiosis crónica"],
    en: ["Parasitism (always rule out first)", "Food intolerance/allergy", "EPI", "Intestinal lymphoma / GI neoplasia", "Protein-losing enteropathy of other causes", "Dysbiosis / chronic clostridiosis"]
  },
  tests: {
    es: ["Descartar parásitos y dieta antes de pruebas avanzadas", "Hemograma, bioquímica (albúmina, globulinas), análisis de orina", "Cobalamina y folato séricos", "Spec cPL/fPL para descartar pancreatitis/EPI concurrente", "Ecografía abdominal", "Endoscopia + biopsia si no hay respuesta a dieta/tratamiento empírico"],
    en: ["Rule out parasites and diet trial before advanced testing", "CBC, chemistry (albumin, globulins), urinalysis", "Serum cobalamin and folate", "Spec cPL/fPL to rule out concurrent pancreatitis/EPI", "Abdominal ultrasound", "Endoscopy + biopsy if no response to diet/empirical treatment"]
  },
  treatment: {
    es: [
      "Enfoque escalonado: primero descartar parásitos, luego ensayo dietético estricto (dieta hidrolizada o de proteína novel/muy digestible) durante al menos 2–3 semanas, sin excepciones",
      "El consenso 2026 desaconseja el uso rutinario de antibióticos ('respuesta a antibiótico' ya no se recomienda como primera línea)",
      "Probióticos con evidencia (p. ej. Visbiome Vet) como coadyuvante",
      "Suplementación de cobalamina si está baja (SC según peso, pauta semanal inicial)",
      "Si no hay respuesta dietética: inmunosupresores — prednisona/prednisolona 1–2 mg/kg/día con reducción progresiva, o budesonida en enfermedad localizada (menor efecto sistémico)",
      "Casos graves/enteropatía perdedora de proteínas: clorambucilo (perros y gatos) o azatioprina (SOLO perros — tóxica en gatos)",
      "Dieta rica en fibra si predominan signos de intestino grueso"
    ],
    en: [
      "Stepwise approach: rule out parasites first, then a strict diet trial (hydrolyzed or novel-protein/highly digestible diet) for at least 2–3 weeks, no exceptions",
      "The 2026 consensus discourages routine antibiotic use ('antibiotic-responsive' is no longer recommended as first-line)",
      "Evidence-backed probiotics (e.g., Visbiome Vet) as adjunct",
      "Cobalamin supplementation if low (SC dosed by weight, weekly initial schedule)",
      "If no dietary response: immunosuppressants — prednisone/prednisolone 1–2 mg/kg/day with gradual taper, or budesonide for localized disease (lower systemic effect)",
      "Severe/protein-losing enteropathy cases: chlorambucil (dogs and cats) or azathioprine (DOGS ONLY — toxic in cats)",
      "Fiber-enriched diet if large-bowel signs predominate"
    ]
  },
  followUp: {
    es: ["Reevaluar respuesta a las 2–3 semanas de cada intervención antes de cambiar de estrategia", "Control de albúmina en casos con enteropatía perdedora de proteínas", "Reducción muy gradual de corticoides para evitar recaída", "Vigilar efectos secundarios de inmunosupresores (hemograma seriado con azatioprina/clorambucilo)"],
    en: ["Reassess response at 2–3 weeks for each intervention before changing strategy", "Monitor albumin in protein-losing enteropathy cases", "Very gradual corticosteroid taper to avoid relapse", "Monitor for immunosuppressant side effects (serial CBC with azathioprine/chlorambucil)"]
  },
  sources: [
    { title: "ACVIM–endorsed consensus statement on chronic inflammatory enteropathy in dogs (2026)", url: "https://academic.oup.com/jvim/article/40/1/aalaf017/8429723" },
    { title: "Updated guidance on canine chronic inflammatory enteropathy — AVMA News", url: "https://www.avma.org/news/updated-guidance-canine-chronic-inflammatory-enteropathy-discourages-antibiotic-use-encourages" }
  ],
  vocab: [
    { en: "Chronic inflammatory enteropathy (CIE)", es: "Enteropatía crónica inflamatoria", tip: { es: "Término recomendado actualmente en lugar de 'IBD' — menciónalo para sonar actualizado con colegas anglosajones.", en: "Currently the preferred term over 'IBD' — use it to sound up to date with English-speaking colleagues." } },
    { en: "Food-responsive enteropathy", es: "Enteropatía respondedora a la dieta", tip: { es: "Es la categoría más frecuente y de mejor pronóstico — resáltalo al hablar con el propietario.", en: "This is the most common and best-prognosis category — highlight it when speaking with owners." } },
    { en: "Protein-losing enteropathy (PLE)", es: "Enteropatía perdedora de proteínas", tip: { es: "Abreviatura muy usada: 'PLE'.", en: "Very commonly abbreviated as 'PLE'." } },
    { en: "Taper (a medication)", es: "Reducir progresivamente (una medicación)", tip: { es: "Verbo clave: 'we'll taper the steroids slowly' — imprescindible en seguimientos.", en: "Key verb: 'we'll taper the steroids slowly' — essential in follow-up conversations." } },
    { en: "Elimination diet trial", es: "Ensayo de dieta de eliminación", tip: { es: "Insiste en la palabra 'strict' (estricto) — la falta de cumplimiento es la causa más común de fallo del ensayo.", en: "Emphasize the word 'strict' — poor compliance is the most common cause of trial failure." } },
    { en: "Hydrolyzed protein diet", es: "Dieta de proteína hidrolizada", tip: { es: "—", en: "—" } },
    { en: "Immunosuppressive therapy", es: "Terapia inmunosupresora", tip: { es: "Explica siempre la necesidad de análisis periódicos al usar este tipo de fármacos.", en: "Always explain the need for periodic bloodwork when using these drugs." } }
  ],
  quiz: [
    { q: { es: "Según el consenso ACVIM 2026, ¿qué término se prefiere en lugar de 'IBD'?", en: "According to the 2026 ACVIM consensus, which term is preferred over 'IBD'?" },
      options: { es: ["Colitis idiopática", "Enteropatía crónica inflamatoria (CIE)", "Síndrome de intestino irritable", "Gastroenteritis crónica"], en: ["Idiopathic colitis", "Chronic inflammatory enteropathy (CIE)", "Irritable bowel syndrome", "Chronic gastroenteritis"] },
      correct: 1, explanation: { es: "El panel recomienda evitar 'IBD' por su distinta connotación en medicina humana, prefiriendo CIE.", en: "The panel recommends avoiding 'IBD' due to its different connotation in human medicine, preferring CIE." } },
    { q: { es: "¿Cuál es el primer paso terapéutico recomendado tras descartar parásitos?", en: "What is the recommended first therapeutic step after ruling out parasites?" },
      options: { es: ["Antibióticos de amplio espectro", "Ensayo dietético estricto de 2–3 semanas", "Inmunosupresores a dosis altas", "Cirugía exploratoria"], en: ["Broad-spectrum antibiotics", "A strict 2–3 week diet trial", "High-dose immunosuppressants", "Exploratory surgery"] },
      correct: 1, explanation: { es: "El ensayo dietético es el primer paso terapéutico tras descartar causas parasitarias.", en: "A diet trial is the first therapeutic step after ruling out parasitic causes." } },
    { q: { es: "¿Qué fármaco inmunosupresor está contraindicado en gatos?", en: "Which immunosuppressant is contraindicated in cats?" },
      options: { es: ["Prednisolona", "Budesonida", "Azatioprina", "Clorambucilo"], en: ["Prednisolone", "Budesonide", "Azathioprine", "Chlorambucil"] },
      correct: 2, explanation: { es: "La azatioprina es tóxica en gatos (mielosupresión); se usa clorambucilo como alternativa.", en: "Azathioprine is toxic in cats (myelosuppression); chlorambucil is used as an alternative." } },
    { q: { es: "¿Qué probiótico cuenta con respaldo de ensayo clínico aleatorizado según el consenso?", en: "Which probiotic is backed by randomized clinical trial data per the consensus?" },
      options: { es: ["Cualquier probiótico de venta libre", "Visbiome Vet", "Solo yogur natural", "Ninguno tiene evidencia"], en: ["Any over-the-counter probiotic", "Visbiome Vet", "Plain yogurt only", "None have evidence"] },
      correct: 1, explanation: { es: "Visbiome Vet es el único mencionado con respaldo de ensayo clínico aleatorizado en el consenso.", en: "Visbiome Vet is the only one cited with randomized clinical trial backing in the consensus." } },
    { q: { es: "¿Qué indica una hipoalbuminemia marcada con ascitis en un caso de CIE?", en: "What does marked hypoalbuminemia with ascites indicate in a CIE case?" },
      options: { es: ["Enteropatía respondedora a la dieta leve", "Enteropatía perdedora de proteínas (PLE) avanzada", "Simple intolerancia alimentaria", "Recuperación completa"], en: ["Mild food-responsive enteropathy", "Advanced protein-losing enteropathy (PLE)", "Simple food intolerance", "Full recovery"] },
      correct: 1, explanation: { es: "La hipoalbuminemia con ascitis sugiere una PLE avanzada, de peor pronóstico.", en: "Hypoalbuminemia with ascites suggests advanced PLE, which carries a worse prognosis." } }
  ],
  clientScenario: {
    title: "Explaining a stepwise chronic enteropathy work-up",
    dialogue: [
      { speaker: "Owner", line: "She's had loose stools on and off for two months now. Is this just IBD?" },
      { speaker: "Vet", line: "We actually now call this chronic inflammatory enteropathy — it's a broader term, and importantly, there are several possible causes we can work through step by step." },
      { speaker: "Owner", line: "Where do we start?" },
      { speaker: "Vet", line: "First, we've already ruled out parasites. The next step is a strict diet trial with a hydrolysed or novel-protein food for at least three weeks — no treats, no exceptions." },
      { speaker: "Owner", line: "And if the diet doesn't help?" },
      { speaker: "Vet", line: "Then we'd look at bloodwork for vitamin B12 levels, and potentially an ultrasound or biopsies, before considering medication like steroids." },
      { speaker: "Owner", line: "Will she need to be on medication forever?" },
      { speaker: "Vet", line: "Many dogs actually turn out to be food-responsive and don't need long-term medication at all — that's why we always try diet first." }
    ],
    keyPhrases: ["chronic inflammatory enteropathy", "strict diet trial", "no exceptions", "vitamin B12 levels", "food-responsive", "try diet first"]
  }
},
// ------------------------------------------------------------
{
  id: "epi",
  icon: "⚫",
  name: { es: "Insuficiencia pancreática exocrina (EPI)", en: "Exocrine Pancreatic Insufficiency (EPI)" },
  summary: {
    es: "Producción insuficiente de enzimas pancreáticas (atrofia acinar en perros, frecuente en Pastor Alemán; secundaria a pancreatitis crónica en gatos), causando maldigestión y malabsorción.",
    en: "Insufficient production of pancreatic enzymes (acinar atrophy in dogs, common in German Shepherds; secondary to chronic pancreatitis in cats), causing maldigestion and malabsorption."
  },
  anatomyEli5: {
    es: "Aquí la 'esponja' del intestino (las vellosidades) funciona perfectamente — el problema está un paso antes. Sin las enzimas del páncreas, la comida llega al intestino sin 'trocear', como intentar absorber un filete entero en vez de trozos pequeños masticados: por muy buena que sea la esponja, no puede absorber algo que no se ha descompuesto primero. Por eso en EPI hay maldigestión (falla el trocear) más que malabsorción pura (falla el absorber) — de ahí que el animal coma con ganas pero pierda peso: la comida simplemente atraviesa el tubo sin aprovecharse y sale por detrás en forma de heces grasas y voluminosas.",
    en: "Here the intestinal 'sponge' (the villi) works perfectly fine — the problem happens one step earlier. Without pancreatic enzymes, food arrives in the gut without being 'chopped up', like trying to absorb a whole steak instead of small chewed pieces: no matter how good the sponge is, it can't absorb something that hasn't been broken down first. That's why EPI is maldigestion (the chopping-up step fails) rather than pure malabsorption (the absorbing step fails) — which is why the animal eats eagerly but still loses weight: the food simply passes through unused and comes out as bulky, greasy stool."
  },
  labClues: {
    es: ["TLI sérico bajo confirma el diagnóstico; ojo: en EPI el Spec cPL/fPL suele ser normal o bajo (poco tejido pancreático funcionante) — al contrario que en la pancreatitis, donde está alto", "Cobalamina baja + folato alto = sospecha de sobrecrecimiento bacteriano concurrente (las bacterias consumen cobalamina y producen folato)", "Colesterol y triglicéridos pueden estar bajos por malabsorción grasa", "Hemograma y bioquímica general suelen ser sorprendentemente normales — el diagnóstico depende del TLI, no de la analítica de rutina"],
    en: ["Low serum TLI confirms the diagnosis; note that in EPI, Spec cPL/fPL is usually normal or low (little functioning pancreatic tissue left) — the opposite of pancreatitis, where it's high", "Low cobalamin + high folate = suspect concurrent small intestinal bacterial overgrowth (bacteria consume cobalamin and produce folate)", "Cholesterol and triglycerides may be low from fat malabsorption", "General CBC/chemistry are often surprisingly normal — diagnosis hinges on TLI, not routine bloodwork"]
  },
  symptoms: {
    es: ["Pérdida de peso a pesar de buen apetito (polifagia)", "Heces voluminosas, grasas y malolientes (esteatorrea)", "Coprofagia", "Pelo deslustrado", "Borborigmos y flatulencia"],
    en: ["Weight loss despite good appetite (polyphagia)", "Bulky, greasy, foul-smelling stool (steatorrhea)", "Coprophagia", "Dull coat", "Borborygmi and flatulence"]
  },
  differentials: {
    es: ["Enteropatía crónica inflamatoria", "Parasitosis", "Hipertiroidismo (en gatos con pérdida de peso y apetito conservado)", "Diabetes mellitus", "Neoplasia digestiva"],
    en: ["Chronic inflammatory enteropathy", "Parasitism", "Hyperthyroidism (in cats with weight loss and preserved appetite)", "Diabetes mellitus", "GI neoplasia"]
  },
  tests: {
    es: ["TLI sérico (tripsina-like inmunorreactividad) en ayunas — diagnóstico con TLI canino ≤2.5–5.5 µg/L (según punto de corte del laboratorio) y felino ≤8.0 µg/L", "Cobalamina y folato séricos (frecuente déficit de cobalamina concurrente)", "Descartar enteropatía concurrente si la respuesta al tratamiento es incompleta"],
    en: ["Fasted serum TLI (trypsin-like immunoreactivity) — diagnostic with canine TLI ≤2.5–5.5 µg/L (lab-dependent cutoff) and feline ≤8.0 µg/L", "Serum cobalamin and folate (concurrent cobalamin deficiency is common)", "Rule out concurrent enteropathy if response to treatment is incomplete"]
  },
  treatment: {
    es: [
      "Suplementación enzimática pancreática de por vida (enzima en polvo mezclada con cada comida, dosis según producto y peso)",
      "No es necesaria la incubación previa del polvo enzimático con la comida (evidencia actual)",
      "Suplementación de cobalamina si está baja: inyección SC (dosis según tamaño, ~250–1200 µg/dosis) semanal inicialmente, luego espaciar según respuesta",
      "Dieta muy digestible, con fibra baja-moderada; ya no se recomienda restricción estricta de grasa salvo intolerancia individual",
      "Antibióticos (tilosina o metronidazol) si hay sobrecrecimiento bacteriano/disbiosis concurrente",
      "Ajustar dosis de enzimas según respuesta clínica (consistencia fecal, peso corporal)"
    ],
    en: [
      "Lifelong pancreatic enzyme replacement (powder mixed with every meal, dose per product and body weight)",
      "Pre-incubation of enzyme powder with food is not necessary (current evidence)",
      "Cobalamin supplementation if low: SC injection (dose per size, ~250–1200 µg/dose) weekly initially, then spaced out based on response",
      "Highly digestible diet with low-to-moderate fiber; strict fat restriction is no longer routinely recommended unless individually intolerant",
      "Antibiotics (tylosin or metronidazole) if concurrent bacterial overgrowth/dysbiosis",
      "Adjust enzyme dose based on clinical response (stool consistency, body weight)"
    ]
  },
  followUp: {
    es: ["Control de peso corporal y consistencia fecal cada 2–4 semanas al inicio", "Repetir cobalamina a los 1–3 meses tras suplementación", "Ajuste de dosis enzimática de por vida, no es un tratamiento curativo", "Vigilar diabetes mellitus concurrente en el seguimiento a largo plazo"],
    en: ["Monitor body weight and stool consistency every 2–4 weeks initially", "Recheck cobalamin at 1–3 months after supplementation", "Lifelong enzyme dose adjustment — not a curative treatment", "Monitor for concurrent diabetes mellitus long-term"]
  },
  sources: [
    { title: "Exocrine pancreatic insufficiency in dogs and cats — JAVMA 2024", url: "https://avmajournals.avma.org/view/journals/javma/262/2/javma.23.09.0505.xml" },
    { title: "Serum Trypsin-Like Immunoreactivity (TLI) — Texas A&M GI Lab", url: "https://vetmed.tamu.edu/gilab/service/assays/tli/" }
  ],
  vocab: [
    { en: "Exocrine pancreatic insufficiency (EPI)", es: "Insuficiencia pancreática exocrina", tip: { es: "Se usa casi siempre la sigla 'EPI' en inglés clínico hablado.", en: "The abbreviation 'EPI' is used almost universally in spoken clinical English." } },
    { en: "Steatorrhea", es: "Esteatorrea", tip: { es: "Describe bien el olor y aspecto: 'greasy, pale, foul-smelling stool'.", en: "Describe the smell and appearance well: 'greasy, pale, foul-smelling stool'." } },
    { en: "Coprophagia", es: "Coprofagia", tip: { es: "Muchos propietarios lo reportan sin saber que es un signo clínico relevante — pregúntalo directamente.", en: "Many owners report this without realizing it's a relevant clinical sign — ask about it directly." } },
    { en: "Enzyme replacement therapy", es: "Terapia de reemplazo enzimático", tip: { es: "Explica que es de por vida: 'this is a lifelong, but very manageable, treatment'.", en: "Explain that it's lifelong: 'this is a lifelong, but very manageable, treatment'." } },
    { en: "Weight loss despite a good appetite", es: "Pérdida de peso a pesar de buen apetito", tip: { es: "Frase clínica clave que distingue EPI de muchas otras causas de pérdida de peso.", en: "Key clinical phrase distinguishing EPI from many other causes of weight loss." } },
    { en: "Malabsorption vs. maldigestion", es: "Malabsorción vs. maldigestión", tip: { es: "Distinción conceptual importante en fisiopatología digestiva — practica explicarla con claridad.", en: "Important conceptual distinction in GI pathophysiology — practise explaining it clearly." } }
  ],
  quiz: [
    { q: { es: "¿Qué prueba confirma el diagnóstico de EPI?", en: "Which test confirms the diagnosis of EPI?" },
      options: { es: ["Spec cPL elevado", "TLI sérico bajo", "Ecografía abdominal normal", "Hemograma completo"], en: ["Elevated Spec cPL", "Low serum TLI", "Normal abdominal ultrasound", "Complete blood count"] },
      correct: 1, explanation: { es: "Un TLI sérico bajo en ayunas es diagnóstico de EPI.", en: "A low fasted serum TLI is diagnostic of EPI." } },
    { q: { es: "¿Qué signo clínico distingue clásicamente a la EPI de otras causas de pérdida de peso?", en: "What clinical sign classically distinguishes EPI from other causes of weight loss?" },
      options: { es: ["Anorexia total", "Pérdida de peso con apetito conservado o aumentado", "Fiebre persistente", "Ictericia marcada"], en: ["Complete anorexia", "Weight loss with preserved or increased appetite", "Persistent fever", "Marked jaundice"] },
      correct: 1, explanation: { es: "Los animales con EPI suelen mantener o aumentar el apetito pese a perder peso, por la maldigestión de nutrientes.", en: "EPI patients typically maintain or increase their appetite despite weight loss, due to nutrient maldigestion." } },
    { q: { es: "¿Es necesario pre-incubar el polvo enzimático con la comida antes de administrarlo?", en: "Is it necessary to pre-incubate enzyme powder with food before feeding?" },
      options: { es: ["Sí, siempre 30 minutos", "No, según la evidencia actual", "Solo en gatos", "Solo si hay diarrea"], en: ["Yes, always for 30 minutes", "No, according to current evidence", "Only in cats", "Only if diarrhea is present"] },
      correct: 1, explanation: { es: "La evidencia actual no respalda la necesidad de incubación previa.", en: "Current evidence does not support the need for pre-incubation." } },
    { q: { es: "¿Qué déficit vitamínico es frecuente y debe suplementarse en EPI?", en: "Which vitamin deficiency is common and should be supplemented in EPI?" },
      options: { es: ["Vitamina A", "Cobalamina (B12)", "Vitamina C", "Vitamina K"], en: ["Vitamin A", "Cobalamin (B12)", "Vitamin C", "Vitamin K"] },
      correct: 1, explanation: { es: "La malabsorción concurrente causa frecuentemente déficit de cobalamina, que debe suplementarse.", en: "Concurrent malabsorption commonly causes cobalamin deficiency, which should be supplemented." } },
    { q: { es: "¿Es la EPI un tratamiento curable o de por vida?", en: "Is EPI curable or a lifelong condition?" },
      options: { es: ["Se cura con un único ciclo de antibióticos", "Requiere manejo enzimático de por vida", "Se resuelve espontáneamente en semanas", "Solo requiere cirugía"], en: ["Cured with a single course of antibiotics", "Requires lifelong enzyme management", "Resolves spontaneously within weeks", "Only requires surgery"] },
      correct: 1, explanation: { es: "La EPI requiere suplementación enzimática de por vida; no es curable, pero es muy manejable.", en: "EPI requires lifelong enzyme supplementation; it is not curable but is very manageable." } }
  ],
  clientScenario: {
    title: "Explaining a new EPI diagnosis and lifelong management",
    dialogue: [
      { speaker: "Owner", line: "He's always hungry but keeps losing weight, and his poo is huge and greasy — what's going on?" },
      { speaker: "Vet", line: "That combination is very typical of a condition called exocrine pancreatic insufficiency, or EPI — his pancreas isn't producing enough digestive enzymes, so he can't properly digest his food." },
      { speaker: "Owner", line: "Is that why he's always hungry?" },
      { speaker: "Vet", line: "Exactly — his body senses it isn't absorbing enough nutrients, so it keeps signalling hunger even though he's eating plenty." },
      { speaker: "Owner", line: "Can it be cured?" },
      { speaker: "Vet", line: "It's a lifelong condition, but the good news is it's very manageable — we add a powdered enzyme supplement to every meal, and most dogs do really well on it." },
      { speaker: "Owner", line: "Anything else we need to check?" },
      { speaker: "Vet", line: "Yes, we'll also test his vitamin B12 levels, since low B12 is common with this condition and may need separate supplementation." }
    ],
    keyPhrases: ["exocrine pancreatic insufficiency", "can't properly digest his food", "lifelong condition", "very manageable", "powdered enzyme supplement", "vitamin B12 levels"]
  }
},
];
