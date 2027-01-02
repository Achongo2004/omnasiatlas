// OmnasiAtlas tap-for-meaning: our own glossary first, then a free online dictionary for any other word.
(function () {
  // "word, other forms": "meaning"
  var G = {
    'dyspnoea': 'Difficult or uncomfortable breathing; breathlessness.',
    'orthopnoea': 'Breathlessness when lying flat, eased by sitting up.',
    'tachypnoea': 'Abnormally fast breathing.',
    'apnoea, apnoeas': 'A pause in breathing.',
    'hypopnoea': 'Breathing that is too shallow or slow for a short spell.',
    'wheeze, wheezing': 'A high whistling sound from narrowed small airways, mostly on breathing out.',
    'stridor': 'A harsh, high-pitched noise from narrowing of the upper airway, usually on breathing in.',
    'crackles': 'Short popping sounds heard with a stethoscope, from fluid or mucus or airways snapping open.',
    'grunting': 'A short noise on breathing out; a child is trying to keep the air sacs open.',
    'cyanosis': 'Bluish colour of lips, tongue or skin from low oxygen.',
    'hypoxia': 'Too little oxygen reaching the body tissues.',
    'hypoxaemia': 'Too little oxygen in the blood.',
    'hypercapnia': 'Too much carbon dioxide in the blood.',
    'haemoptysis': 'Coughing up blood from the airways or lungs.',
    'epistaxis': 'Bleeding from the nose.',
    'dysphagia': 'Difficulty swallowing.',
    'dysphonia': 'A changed or hoarse voice.',
    'hoarseness': 'A rough, weak or changed voice.',
    'trismus': 'Difficulty opening the mouth because the jaw muscles are tight.',
    'purulent': 'Containing pus.',
    'sputum': 'Mucus coughed up from the lungs and airways.',
    'mucosa': 'The moist lining of the nose, mouth, airways and gut.',
    'cilia': 'Tiny hairs on cells that sweep mucus out of the airways.',
    'alveoli, alveolus': 'Tiny air sacs in the lungs where oxygen and carbon dioxide are exchanged.',
    'bronchioles': 'The smallest airways, leading to the air sacs.',
    'bronchi, bronchus': 'The large airways that branch from the windpipe into the lungs.',
    'trachea': 'The windpipe.',
    'larynx': 'The voice box.',
    'pharynx': 'The throat, behind the nose and mouth.',
    'epiglottis': 'A leaf-shaped flap that covers the voice box during swallowing.',
    'pleura': 'The two thin layers around the lungs and lining the chest wall.',
    'septum': 'A dividing wall; in the nose it separates the two nostrils.',
    'conchae, turbinates': 'Curled ridges inside the nose that warm and moisten air.',
    'oedema': 'Swelling from extra fluid in the tissues.',
    'inflammation': 'The body’s response to injury or infection: redness, heat, swelling, pain.',
    'exudate': 'Protein-rich fluid that leaks out of inflamed tissue.',
    'transudate': 'Thin, low-protein fluid pushed out of vessels by pressure changes.',
    'effusion': 'Fluid collected in a body space, such as around the lung.',
    'empyema': 'Pus collected in the space around the lung.',
    'atelectasis': 'Collapse of part of a lung.',
    'consolidation': 'Lung tissue filled with fluid or pus instead of air.',
    'fibrosis': 'Scarring that makes tissue stiff.',
    'vasoconstriction': 'Narrowing of blood vessels.',
    'vasodilation': 'Widening of blood vessels.',
    'bronchodilator, bronchodilators': 'A medicine that widens the airways.',
    'bronchoconstriction, bronchospasm': 'Tightening of airway muscles that narrows the airway.',
    'corticosteroid, corticosteroids': 'A medicine that reduces inflammation.',
    'antitoxin': 'Antibodies that neutralise a poison made by germs.',
    'prophylaxis': 'Treatment given to prevent a disease.',
    'contraindications, contraindication': 'Reasons why a medicine or procedure should not be used.',
    'anaphylaxis': 'A sudden, severe, life-threatening allergic reaction.',
    'intubation': 'Placing a tube into the windpipe to keep the airway open.',
    'tracheostomy': 'An opening made in the front of the neck into the windpipe.',
    'thoracentesis': 'Removing fluid from around the lung with a needle.',
    'spirometry': 'A breathing test that measures how much and how fast air is blown out.',
    'auscultation': 'Listening to the body with a stethoscope.',
    'endoscopy': 'Looking inside the body with a thin camera.',
    'laryngoscopy': 'Looking at the voice box.',
    'bronchoscopy': 'Looking inside the airways with a thin camera.',
    'aspiration': 'Food, fluid or blood going into the airway; also drawing fluid out with a needle.',
    'sepsis': 'A dangerous body-wide response to infection that damages organs.',
    'hypovolaemia, hypovolaemic': 'Low blood volume.',
    'tachycardia': 'A fast heart rate.',
    'hypotension': 'Low blood pressure.',
    'myocarditis': 'Inflammation of the heart muscle.',
    'immunocompromised': 'Having a weakened immune system.',
    'angina': 'Chest pain or pressure from too little oxygen to the heart muscle.',
    'ischaemia': 'Too little blood supply to a tissue.',
    'infarction': 'Death of tissue because its blood supply stopped.',
    'atherosclerosis': 'Fatty plaques building up in artery walls.',
    'thrombus': 'A blood clot that forms inside a vessel or the heart.',
    'embolus, emboli': 'A clot or other material carried in the blood that blocks a vessel.',
    'stenosis': 'Narrowing of a valve or passage.',
    'regurgitation': 'Backward flow of blood through a leaking valve.',
    'murmur': 'An extra whooshing sound from turbulent blood flow in the heart.',
    'troponin': 'A protein released when heart muscle is damaged.',
    'arrhythmia, arrhythmias': 'An abnormal heart rhythm.',
    'carditis': 'Inflammation of the heart.',
    'chorea': 'Sudden, jerky movements that cannot be controlled.',
    'ejection fraction': 'The share of blood a ventricle pumps out with each beat.',
    'ascites': 'Fluid collected in the abdomen.',
    'vegetation, vegetations': 'A clump of germs, platelets and fibrin growing on a heart valve.',
    'tamponade': 'Fluid around the heart pressing it so it cannot fill.',
    'pericardiocentesis': 'Draining fluid from around the heart with a needle.',
    'anticoagulation, anticoagulant': 'Medicine treatment that makes clots less likely to form.',
    'palpitations': 'Being aware of your own heartbeat, fast or irregular.',
    'cardioversion': 'A timed electric shock or medicine that restores a normal rhythm.',
    'defibrillation': 'An untimed electric shock to stop ventricular fibrillation.',
    'syncope': 'Fainting from a short drop in blood flow to the brain.',
    'ablation': 'Destroying a small area of heart tissue that causes an abnormal rhythm.',
    'shunt': 'Blood taking an abnormal path, for example through a hole in the heart.',
    'vagal manoeuvre': 'An action, such as straining, that slows the heart through the vagus nerve.',
    'systolic': 'The top blood pressure number: the push while the heart squeezes.',
    'diastolic': 'The bottom blood pressure number: the push while the heart rests.',
    'plaque, plaques': 'A fatty lump inside an artery wall.',
    'fibrillation': 'Fast, disorganised quivering of the heart muscle.',
    'bradycardia': 'A slow heart rate, below 60 a minute in a resting adult.',
    'thrombosis': 'A clot forming inside a blood vessel.',
    'embolism': 'A blockage caused by something, usually a clot, that travelled in the blood.',
    'perfusion': 'Blood flow that brings oxygen to a tissue.',
    'preload': 'How much the heart is stretched by the blood filling it.',
    'afterload': 'The resistance the heart has to push against.',
    'lactate': 'An acid that builds up in the blood when tissues lack oxygen.',
    'claudication': 'Leg pain on walking that eases with rest, from narrowed arteries.',
    'gangrene': 'Death of body tissue, usually from loss of blood supply.',
    'dissection': 'A tear in the inner layer of an artery, letting blood split the wall.',
    'pallor': 'Unusual paleness.',
    'paraesthesia': 'Pins and needles or numbness.',
    'diuretic, diuretics': 'A medicine that makes the body pass more urine; a water tablet.',
    'catheter': 'A thin tube passed into the body.',
    'asystole': 'No electrical activity in the heart: a flat line.',
    'coarctation': 'A narrowing of the main artery from the heart (the aorta).',
    'haemoglobin': 'The red protein in red blood cells that carries oxygen.',
    'anaemia, anaemic': 'Too little haemoglobin, so less oxygen is carried.',
    'jaundice, jaundiced': 'Yellow colour of the eyes and skin.',
    'bilirubin': 'A yellow waste made when red cells break down.',
    'reticulocyte, reticulocytes': 'A young red blood cell.',
    'ferritin': 'The protein that stores iron; used to check iron stores.',
    'pica': 'Craving things that are not food, such as soil or ice.',
    'haemolysis, haemolytic': 'Breaking up of red blood cells.',
    'pancytopenia': 'All blood cell types are low at once.',
    'platelet, platelets': 'Tiny cell pieces that plug a leak in a vessel.',
    'petechiae': 'Pin-point red spots from tiny bleeds.',
    'neutrophil, neutrophils': 'A white cell that eats bacteria.',
    'lymphocyte, lymphocytes': 'A white cell that makes antibodies and remembers germs.',
    'plasma': 'The yellow liquid part of blood.',
    'haematocrit': 'The share of blood that is red cells.',
    'erythropoietin': 'A kidney hormone that tells the marrow to make red cells.',
    'fibrin': 'Threads that hold a clot together.',
    'fibrinogen': 'The plasma protein that turns into fibrin.',
    'haemostasis': 'How bleeding is stopped.',
    'coagulation': 'Clotting of blood.',
    'transfusion, transfusions, transfused': 'Giving blood or blood parts into a vein.',
    'cross-match, crossmatch': 'A test that donor blood suits the patient.',
    'antigen, antigens': 'A marker the defence system can recognise.',
    'antibody, antibodies': 'A protein made to target one particular germ or marker.',
    'spleen': 'An organ under the left ribs that filters blood.',
    'splenectomy': 'Removal of the spleen by surgery.',
    'splenomegaly': 'A large spleen.',
    'sequestration': 'Blood being trapped in one organ.',
    'dactylitis': 'Painful swelling of the fingers or toes.',
    'priapism': 'A painful erection that will not go down.',
    'chelation': 'Medicine that binds extra iron so the body can remove it.',
    'venesection': 'Taking blood out of a vein as treatment.',
    'blast, blasts': 'A very young, immature blood cell.',
    'leukaemia': 'Cancer of the white blood cell factory.',
    'lymphoma': 'Cancer of lymph tissue.',
    'myeloma': 'Cancer of plasma cells.',
    'biopsy': 'Taking a small piece of tissue to examine it.',
    'remission': 'The signs of a disease have gone or nearly gone.',
    'chemotherapy': 'Medicines that kill cancer cells.',
    'thrombocytopenia': 'Too few platelets.',
    'haemophilia': 'Inherited lack of a clotting factor.',
    'haemarthrosis': 'Bleeding into a joint.',
    'desmopressin': 'A medicine that releases stored clotting glue from vessel walls.',
    'lymph': 'Clear fluid carried in lymph vessels.',
    'lymphoedema': 'Swelling because lymph cannot drain.',
    'filariasis': 'A worm infection of lymph vessels spread by mosquitoes.',
    'hydrocele': 'Fluid collected around a testicle.',
    'elephantiasis': 'Huge thickened swelling of a limb or scrotum.',
    'podoconiosis': 'Leg swelling from irritant soil on bare feet.',
    'antiretroviral, antiretrovirals': 'Medicine that stops HIV from multiplying.',
    'opportunistic': 'An infection that takes advantage of weak immunity.',
    'agranulocytosis': 'Almost no neutrophils.',
    'polycythaemia': 'Too many red blood cells.',
    'thalassaemia': 'Inherited fault in making haemoglobin chains.',
    'electrophoresis': 'A test that separates types of protein, such as haemoglobin.',
    'megaloblast, megaloblasts, megaloblastic': 'A large, immature red cell.',
    'marrow': 'The soft tissue inside bones where blood cells are made.',
    'rigors, rigor': 'Violent shivering with fever.',
    'mucositis': 'Sore, inflamed lining of the mouth or gut.',
    'fluctuant': 'Feels like fluid moving under the finger.',
    'matted': 'Nodes stuck together.',
    'innate': 'Defence you are born with.',
    'adaptive': 'Defence that learns and remembers.',
    'G6PD': 'An enzyme that protects red cells from damage.',
    'CD4': 'A marker on the white cells that organise defence; the count shows immune strength.',
    'JAK2': 'A gene that controls blood cell growth.',
    'cryoprecipitate': 'A blood part rich in fibrinogen.',
    'cytotoxic': 'Poisonous to cells; used to describe cancer medicines.',
    'exchange transfusion': 'Taking out some of the patient\'s blood and replacing it with donor blood.',
    'allopurinol': 'A medicine that lowers uric acid.',
    'blood film': 'A drop of blood spread thin and looked at under a microscope.',
    'diabetic ketoacidosis': 'A dangerous complication of diabetes. Without insulin the body cannot use sugar, so it breaks down fat and makes acids called ketones. The blood turns acid and the person breathes deeply and fast to blow off carbon dioxide. Also: thirst, much urine, vomiting, fruity breath, drowsiness. Needs urgent fluids and insulin.',
    'diabetes': 'Blood sugar stays high because the body makes too little insulin or does not respond to it.',
    'sinusitis': 'Swelling and often infection of the air spaces around the nose. Blocked drainage causes face pain, blocked nose and discharge.',
    'pneumothorax': 'Air between the lung and chest wall, so the lung collapses. Sudden chest pain and breathlessness.',
    'pneumonia, pneumonias': 'Infection of the lung. Air sacs fill with fluid and pus, causing fever, cough and fast breathing.',
    'aspiration pneumonia': 'Lung infection after food, drink or vomit goes down the airway.',
    'asthma': 'A long-term disease in which the airways swell and tighten at times, causing wheeze, cough and breathlessness.',
    'COPD': 'Chronic obstructive pulmonary disease: long-term, mostly permanent narrowing and damage of the airways and air sacs, usually from smoking or smoke.',
    'pulmonary oedema': 'Fluid filling the air sacs, often because the heart is failing. Causes breathlessness and frothy sputum.',
    'pleural effusion': 'Extra fluid between the lung and chest wall, which squashes the lung.',
    'tuberculosis, TB': 'An infection by a slow-growing germ, mainly of the lungs: long cough, fever, night sweats and weight loss.',
    'stroke': 'Part of the brain loses its blood supply or bleeds into it, causing sudden weakness or speech problems.',
    'heart failure': 'The heart cannot pump enough for the body, so fluid collects in the lungs or legs.',
    'pulmonary embolism': 'A clot that blocks an artery in the lung, causing sudden breathlessness and chest pain.',
    'meningitis': 'Infection and swelling of the coverings of the brain and spinal cord.',
    'hypertension': 'Blood pressure that stays too high.',
    'acidosis': 'The blood is more acid than normal.',
    'alkalosis': 'The blood is less acid than normal.',
    'bradypnoea': 'Abnormally slow breathing.',
    'bronchopulmonary, bronchopulmonary segment, bronchopulmonary segments': 'Bronchopulmonary means to do with the bronchi and lungs. A bronchopulmonary segment is a wedge of lung with its own bronchus and artery (about 10 on the right and 8 to 10 on the left), so a surgeon can remove one without disturbing the others.',
    'aetiology': 'The cause of a disease.',
    'pathophysiology': 'How a disease changes the way the body works.',
    'differential diagnosis': 'Other conditions that can look similar and must be ruled out.',
    'notifiable': 'Must by law be reported to public health.',
    'portal vein': 'The vein that carries blood from the gut to the liver.',
    'amylase': 'An enzyme that digests starch.',
    'lipase': 'An enzyme that digests fat.',
    'pepsin': 'A stomach enzyme that starts protein digestion.',
    'intrinsic factor': 'A stomach substance needed to absorb vitamin B12.',
    'duodenum': 'The first part of the small intestine.',
    'ileum': 'The last part of the small intestine.',
    'peritoneum': 'The thin lining of the abdominal cavity.',
    'villi': 'Tiny finger-like folds that absorb food.',
    'melaena': 'Black tarry stool from digested blood.',
    'haematemesis': 'Vomiting blood.',
    'leukoplakia': 'A white patch in the mouth that does not wipe off and needs checking.',
    'prostaglandins': 'Body chemicals that, among other jobs, protect the stomach lining.',
    'polyp': 'A small growth from a lining.',
    'stoma': 'An opening made on the abdomen for stool or urine to leave.',
    'ammonia': 'A waste from protein that a healthy liver removes.',
    'albumin': 'A blood protein that holds water in the vessels.',
    'strangulated': 'Trapped so tightly that the blood supply is cut off.',
    'perforation': 'A hole through the wall of an organ.',
    'paracetamol': 'A common medicine for pain and fever.',
    'guarding': 'Tummy muscles tightening to protect a sore area.',
    'nephron': 'One tiny filtering unit of the kidney.',
    'glomerulus': 'The tuft of tiny vessels that filters blood.',
    'antidiuretic hormone': 'A hormone that makes the kidney save water.',
    'aldosterone': 'A hormone that saves sodium and passes out potassium.',
    'anuria': 'Almost no urine.',
    'oliguria': 'Very little urine.',
    'nocturia': 'Waking at night to pass urine.',
    'dysuria': 'Pain on passing urine.',
    'haematuria': 'Blood in urine.',
    'proteinuria': 'Protein in urine.',
    'creatinine': 'A muscle waste in blood that rises when kidneys filter poorly.',
    'dialysis': 'A treatment that cleans the blood when kidneys cannot.',
    'fistula': 'An abnormal or surgically made joining between two body tubes or organs.',
    'ureter': 'The tube from kidney to bladder.',
    'urethra': 'The tube from bladder to outside.',
    'prostate': 'A male gland around the urethra below the bladder.',
    'casts': 'Tiny moulds of cells formed inside kidney tubules, seen under a microscope.',
    'pelvic floor': 'Muscles that support the bladder and help hold urine.',
    'potassium': 'A blood salt that controls heart rhythm.',
    "achalasia": "The lower food pipe does not relax, so food sticks.",
    "atresia": "A tube in the body that is closed or missing from birth.",
    "volvulus": "A twist of the stomach or bowel.",
    "intussusception": "One part of the bowel sliding into the next.",
    "necrosis": "Death of tissue.",
    "peritonitis": "Inflammation of the lining of the abdomen.",
    "abscess": "A pocket of pus.",
    "cholangitis": "Infection of the bile ducts.",
    "cholecystitis": "Inflammation of the gallbladder.",
    "choledocholithiasis": "A stone in the main bile duct.",
    "cholestasis": "Bile not flowing properly.",
    "varices": "Swollen veins that can bleed heavily.",
    "encephalopathy": "Confusion from brain function being disturbed, for example by liver failure.",
    "cirrhosis": "Lasting scarring of the liver.",
    "hepatocellular": "Relating to liver cells.",
    "pseudocyst": "A walled collection of fluid without a true lining.",
    "steatorrhoea": "Pale, greasy, foul-smelling stool.",
    "malabsorption": "The gut not taking in nutrients properly.",
    "gluten": "A protein in wheat, barley and rye.",
    "lactase": "The enzyme that digests milk sugar.",
    "meconium": "A newborn's first dark green stool.",
    "bilious": "Green vomit containing bile.",
    "distension": "Swelling of the abdomen or a hollow organ.",
    "rigidity": "A hard, board-like abdomen.",
    "peristalsis": "Waves of muscle that push food along.",
    "ileus": "The bowel stops moving without a physical blockage.",
    "stricture": "An abnormal narrowing.",
    "diverticulum": "A small pouch pushing out from the wall of an organ.",
    "diverticula": "Small pouches pushing out from the wall of an organ.",
    "colonoscopy": "Looking inside the colon with a camera tube.",
    "ERCP": "A camera procedure to treat blocked bile or pancreas ducts.",
    "MRCP": "A scan that shows the bile and pancreas ducts.",
    "paracentesis": "Drawing fluid from the abdomen with a needle.",
    "anastomosis": "A surgical joining of two ends.",
    "laparotomy": "An operation that opens the abdomen.",
    "appendicectomy": "Removal of the appendix.",
    "cholecystectomy": "Removal of the gallbladder.",
    "colostomy": "An opening of the colon onto the abdomen.",
    "praziquantel": "A medicine that kills flukes and tapeworms.",
    "albendazole": "A medicine that kills many intestinal worms.",
    "proctitis": "Inflammation of the rectum.",
    "haematochezia": "Fresh blood passed from the rectum.",
    "tenesmus": "Feeling of needing to pass stool again and again.",
    "odynophagia": "Pain on swallowing.",
    "dyspepsia": "Indigestion: upper abdominal discomfort.",
    "cachexia": "Severe wasting from illness.",
    "pruritus": "Itching.",
    "incarcerated": "Stuck and unable to be pushed back.",
    "omentum": "A fatty apron of tissue hanging over the bowel.",
    "mesentery": "The fold that holds the bowel and carries its blood vessels.",
    "CT": "Computed tomography: a detailed X-ray scan in slices.",
    "HIV": "Human immunodeficiency virus, which weakens the immune system.",
    "MRI": "Magnetic resonance imaging: a scan using a strong magnet, no X-rays.",
    "SIBO": "Small intestinal bacterial overgrowth: too many germs in the small bowel.",
    "ABCDE": "Airway, breathing, circulation, disability, exposure: the emergency checking order.",
    "tubule": "A fine tube in the kidney where water and salts are taken back.",
    "polyuria": "Passing large amounts of urine.",
    "uraemia": "Illness from waste that failing kidneys keep in the blood.",
    "hydronephrosis": "Swelling of a kidney because urine cannot drain.",
    "micturition": "The act of passing urine.",
    "haemodialysis": "Dialysis that cleans the blood through a machine.",
    "pyelonephritis": "Infection of the kidney.",
    "cystitis": "Inflammation of the bladder.",
    "glomerulonephritis": "Inflammation of the kidney filters.",
    "hyperkalaemia": "Too much potassium in the blood.",
    "stent": "A small tube placed inside a passage to keep it open.",
    "nephrostomy": "A tube through the back that drains urine straight from the kidney.",
    "incontinence": "Leaking urine or stool without control.",
    "lithotripsy": "Breaking a stone into pieces with shock waves or a laser.",
    "pericardial rub": "A scratching heart sound from an inflamed sac round the heart.",
    "rehydration": "Replacing lost water and salts.",
    "toxin": "A poison, for example one made by germs.",
    "norovirus": "A very catching virus that causes vomiting and diarrhoea.",
    "rotavirus": "A virus that causes watery diarrhoea, mostly in young children.",
    "enteritis": "Inflammation of the small intestine.",
    "bicarbonate": "An alkali that neutralises acid.",
    "refeeding": "Restarting food after starvation, which can dangerously drop blood salts.",
    "thiamine": "Vitamin B1.",
    "marasmus": "Severe wasting from too little food of all kinds.",
    "kwashiorkor": "Severe undernutrition with swelling, linked to too little protein.",
    "adenocarcinoma": "Cancer that starts in gland cells.",
    "botulism": "Poisoning by a germ toxin that causes paralysis.",
    "aflatoxin": "A mould poison on poorly stored grain and nuts that harms the liver.",
    "carrier": "A person who carries and can pass on a germ without feeling ill.",
    "incubation": "The time between catching a germ and feeling ill.",
    "prolapse": "Part of an organ slipping down or out of its place.",
    "cysticercosis": "Pork tapeworm cysts in the body's tissues, including the brain.",
    "eosinophils": "White blood cells that rise with worms and allergy.",
    "stunting": "Being too short for age because of long-term undernutrition.",
    "impaction": "Something firmly stuck, such as a hard mass of stool.",
    "opioids": "Strong pain medicines such as morphine.",
    "megacolon": "A very widened colon.",
    "antispasmodic": "A medicine that relaxes gut muscle cramps.",
    "strangulation": "Blood supply being cut off by squeezing or twisting.",
    "reducible": "Able to be pushed gently back into place.",
    "proctoscopy": "Looking into the anus and rectum with a short tube.",
    "thrombosed": "Blocked by a clot.",
    "dentate line": "The line inside the anal canal where the lining and its nerves change.",
    "seton": "A thread left through a fistula so it can drain.",
    "fistulotomy": "Cutting open a fistula so it heals from the base.",
    "sphincterotomy": "Cutting part of a ring muscle to relax it.",
    "anoplasty": "An operation to reshape or widen the anus.",
    "ileostomy": "An opening of the small intestine onto the abdomen.",
    "caries": "Tooth decay.",
    "gingivitis": "Inflamed gums.",
    "periodontitis": "Infection of the tissues holding the teeth.",
    "stomatitis": "Inflamed mouth lining.",
    "glossitis": "Inflamed tongue.",
    "sialadenitis": "Inflamed salivary gland.",
    "xerostomia": "Dry mouth.",
    "candida": "A yeast that causes thrush.",
    "herpes": "A virus that causes blisters such as cold sores.",
    "radiotherapy": "Treatment of disease with radiation.",
    "palate": "The roof of the mouth.",
    "squamous": "Made of flat surface cells.",
    "sphincter": "A ring of muscle that opens and closes a passage.",
    "oesophagitis": "Inflammation of the oesophagus.",
    "Barrett": "A change in the lower oesophagus lining from long reflux, which raises cancer risk.",
    "fundus": "The dome-shaped top part of the stomach.",
    "fundoplication": "Wrapping the top of the stomach round the lower oesophagus to stop reflux.",
    "barium": "A white liquid that shows the gut on X-ray.",
    "manometry": "Measuring muscle pressure inside a tube such as the oesophagus.",
    "myotomy": "Cutting a muscle to relax it.",
    "gastrostomy": "An opening into the stomach for a feeding tube.",
    "palliative": "Care that relieves symptoms and supports, without curing.",
    "staging": "Working out how far a cancer has spread.",
    "autoimmune": "The body's defences attacking its own tissues.",
    "erosions": "Shallow breaks in a lining.",
    "gastroparesis": "A stomach that empties too slowly.",
    "dumping": "Food leaving the stomach too fast after surgery, causing faintness and diarrhoea.",
    "alkaline": "The opposite of acidic.",
    "electrolytes": "Body salts such as sodium and potassium.",
    "eradication": "Completely clearing an infection.",
    "stromal": "From the supporting tissue of an organ.",
    "enzyme": "A protein that speeds up a chemical reaction.",
    "submucosa": "The gut wall layer under the lining, holding vessels and nerves.",
    "serosa": "The thin outer covering of the gut.",
    "microvilli": "Very tiny folds on cells that increase the absorbing area.",
    "insulin": "A hormone that lowers blood sugar.",
    "glucagon": "A hormone that raises blood sugar.",
    "protease": "An enzyme that digests protein.",
    "parasympathetic": "The rest-and-digest nerves.",
    "sympathetic": "The fight-or-flight nerves.",
    "vagus": "The main nerve from the brain to the gut, heart and lungs.",
    "gastrin": "A hormone that increases stomach acid.",
    "secretin": "A hormone that makes the pancreas release bicarbonate.",
    "cholecystokinin": "A hormone that empties the gallbladder and releases pancreatic enzymes.",
    "motilin": "A hormone that starts cleaning waves in the gut between meals.",
    "ghrelin": "The hunger hormone.",
    "leptin": "A hormone from fat that signals fullness.",
    "trypsin": "A pancreas enzyme that digests protein.",
    "monoglycerides": "Small fat units made by digestion.",
    "peptides": "Short chains of amino acids.",
    "glycogen": "The stored form of glucose.",
    "anabolism": "Building up body tissue.",
    "catabolism": "Breaking down to release energy.",
    "ketones": "Fuel made from fat when sugar is short.",
    "cortisol": "A stress hormone from the adrenal glands.",
    "defecation": "Passing stool.",
    "adhesions": "Bands of scar tissue that stick organs together.",
    "rebound": "Pain felt when pressure is suddenly released.",
    "sigmoid": "The S-shaped last part of the colon.",
    "gag reflex": "Retching when the back of the throat is touched; it protects the airway.",
    "antiparasitics": "Medicines that kill parasites.",
    "cannula": "A thin tube placed into a vein.",
    "cholestyramine, colestyramine": "A powder that binds bile salts in the gut to ease itching.",
    "hydatid": "A cyst caused by a dog tapeworm.",
    "alpha-fetoprotein": "A blood marker that can rise in liver cancer.",
    "sclerosing": "Causing hardening and scarring.",
    "Whipple": "An operation removing the head of the pancreas and nearby parts.",
    "analgesic": "A pain medicine.",
    "Meckel": "A small pouch on the lower small intestine present from birth.",
    "banding": "Tying a rubber band round a vein or pile to close it.",
    "terlipressin": "A medicine that narrows gut arteries to slow variceal bleeding.",
    "octreotide": "A medicine that lowers pressure in the gut veins.",
    "mediastinitis": "Infection of the space between the lungs.",
    "decompression": "Releasing trapped gas or fluid to lower pressure.",
    "angiography": "Pictures of blood vessels using dye.",
    "embolisation": "Deliberately blocking a bleeding vessel through a catheter.",
    "lavage": "Washing out with fluid.",
    "podocytes": "Special cells of the kidney filter that hold back protein.",
    "renin": "A kidney hormone that helps raise blood pressure.",
    "detrusor": "The muscle of the bladder wall.",
    "nitrites": "A urine test result suggesting bacteria.",
    "cystoscopy": "Looking inside the bladder with a thin camera.",
    "granulomas": "Small clumps of immune cells.",
    "ureteroscopy": "Passing a thin camera up the ureter to treat a stone.",
    "nephrolithotomy": "Removing a kidney stone through a small cut in the back.",
    "complement": "Blood proteins that help the immune system.",
    "antistreptolysin": "An antibody showing a recent streptococcal infection.",
    "thrill": "A buzzing felt over a fistula.",
    "bruit": "A whooshing sound heard over a blood vessel.",
    "albuminuria": "Albumin, a blood protein, in the urine.",
    "resection": "Cutting out part of an organ.",
    "aneurysm": "A weak bulge in a blood vessel wall.",
    "biofilm": "A slimy layer of germs stuck to a surface such as a catheter.",
    "meatus": "The outer opening of the urethra.",
    "pericarditis": "Inflammation of the sac round the heart.",
    "diuresis": "Passing a large amount of urine.",
    "vasopressor": "A medicine that raises blood pressure by narrowing vessels.",
    "disequilibrium": "Headache and confusion when dialysis changes the blood too fast.",
    "loin to groin colic": "Cramping pain that comes in waves from the side of the back down to the groin, typical of a kidney stone.",
    "colic": "Pain that comes and goes in waves as a hollow tube squeezes.",
    "loin, loins": "The side of the back between the ribs and the hip.",
    "appendix mass": "A lump made when fat and bowel wrap round an inflamed appendix to contain it.",
    "paralytic ileus, ileus": "The bowel stops moving for a time, often from inflammation or surgery.",
    "rebound tenderness": "Pain when a pressing hand is suddenly lifted, a sign of an inflamed lining.",
    "ectopic pregnancy": "A pregnancy growing outside the womb, usually in a tube; it can burst and bleed.",
    "wound infection": "Germs multiplying in a cut, with redness, heat, swelling or pus.",
    "bowel obstruction": "A blockage that stops gut contents passing.",
    "hernia": "Part of an organ pushing through a weak spot in the muscle.",
    "C-reactive protein": "A blood marker that rises with inflammation.",
    "aseptic": "Done so that no germs are introduced.",
    "bowel sounds": "Gurgles heard with a stethoscope as the gut moves.",
    "hyponatraemia": "Low sodium in the blood.",
    "stellate cells": "Resting cells in the liver that, when injured again and again, make scar.",
    "collagen": "The tough protein that scar is made of.",
    "nodules": "Small round lumps of regrowing cells.",
    "unconjugated": "Bilirubin not yet processed by the liver. It does not dissolve in water.",
    "conjugated": "Bilirubin processed by the liver so that it dissolves in water and can leave in bile.",
    "glucuronic acid": "A substance the liver attaches to bilirubin so that it dissolves in water.",
    "kernicterus": "Brain damage in a baby from very high bilirubin.",
    "capsule": "The thin covering round an organ. Stretching it hurts.",
    "inr": "A blood test of how long blood takes to clot. Higher means slower.",
    "charcot triad": "Fever, jaundice and right upper pain together, a sign of cholangitis.",
    "reynolds pentad": "The Charcot triad plus confusion and low blood pressure.",
    "kasai operation": "Surgery joining a loop of bowel to the liver so a baby's bile can drain.",
    "capillary refill": "Press the skin until pale, let go, and time how fast the colour returns.",
    "murphy sign": "Pain that stops a breath in when pressing under the right ribs.",
    "enamel": "The hard outer coat of a tooth.",
    "dentine": "The softer layer of a tooth under the enamel.",
    "barrett oesophagus": "A change in the oesophagus lining after long reflux, which raises cancer risk.",
    "mediastinum": "The space in the middle of the chest between the lungs.",
    "urease": "An enzyme that splits urea and makes ammonia, which protects Helicobacter from acid.",
    "atrophy": "Wasting away or thinning of a tissue.",
    "trophozoites": "The active feeding form of a parasite.",
    "tissue transglutaminase": "A gut enzyme; antibodies against it are a blood test for coeliac disease.",
    "refeeding syndrome": "Dangerous shifts of salts in the blood when a starved person is fed too fast.",
    "enterocolitis": "Serious inflammation of the small and large bowel.",
    "yolk sac": "A small sac that feeds the embryo very early in pregnancy.",
    "dihydrotestosterone": "A strong form of male hormone that makes the prostate grow.",
    "rupture": "A tear or bursting of an organ or vessel.",
    "cardiomyopathy": "Disease of the heart muscle itself.",
    "hypersplenism": "An overactive spleen that removes too many blood cells.",
    "tumour lysis": "Cancer cells dying together and releasing salts and uric acid into the blood.",
    "compartment syndrome": "Swelling inside a tight muscle space that cuts off its own blood supply.",
    "hydrops": "Severe swelling of an unborn baby, usually from heart failure.",
    "inhibitors": "Antibodies that stop given clotting factor from working.",
    "blast crisis": "A chronic leukaemia suddenly behaving like an acute one.",
    "surfactant": "A soapy film inside the air sacs that stops them sticking shut.",
    "haemothorax": "Blood in the space between the lung and chest wall.",
    "pneumoconiosis": "Lung disease caused by breathing in dust at work.",
    "laryngectomy": "An operation to remove the voice box.",
    "percussion": "Tapping on the body and listening to the sound.",
    "nasopharynx": "The space at the back of the nose, above the soft palate.",
    "haematoma": "A collection of blood trapped in the tissues.",
    "restrictive": "A pattern where stiff lungs cannot fill fully.",
    "spacer": "A tube fitted to an inhaler that holds the medicine so it can be breathed in easily.",
    "nebuliser": "A machine that turns liquid medicine into a mist to breathe.",
    "catheterisation": "Passing a thin tube through a blood vessel into the heart.",
    "myxoma": "A soft, non-cancer growth, usually inside a heart chamber.",
    "valvotomy": "Stretching or cutting a narrowed valve open.",
    "hypertrophy": "Thickening of a muscle or organ.",
    "immunoglobulin": "Antibodies given as a medicine.",
    "angioplasty": "Opening a narrowed blood vessel with a small balloon.",
    "embolectomy": "Removing a clot that travelled and blocked a vessel.",
    "fasciotomy": "Cutting the tight covering of a muscle to relieve pressure.",
    "endarterectomy": "Cleaning fatty material out of an artery.",
    "orthostatic": "To do with standing up.",
    "thrombophlebitis": "A clot with inflammation in a vein.",
    "phaeochromocytoma": "A tumour that releases bursts of adrenaline.",
    "schistosomiasis": "Bilharzia, a worm infection caught from fresh water.",
    "microfilariae": "The tiny young worms found in the blood.",
    "burkitt": "A very fast-growing cancer of B lymphocytes.",
    "kaposi": "A cancer of vessel lining cells linked to a herpes virus.",
    "caseation": "Soft, cheese-like dead tissue typical of tuberculosis.",
    "autoinjector": "A pen-like device that gives one set dose of adrenaline.",
    "rasburicase": "A medicine that quickly breaks down uric acid.",
    "semaglutide": "A weekly injection or tablet that lowers sugar and weight.",
    "tirzepatide": "A weekly injection that lowers sugar and weight.",
    "ivabradine": "A medicine that slows the heart without lowering blood pressure.",
    "sacubitril": "Part of a combined heart failure medicine that keeps helpful heart hormones active.",
    "valsartan": "A \"-sartan\" medicine that relaxes blood vessels.",
    "gliflozin": "A medicine that passes sugar and salt out in urine and protects the heart.",
    "hepcidin": "A liver hormone that controls how much iron is released into the blood.",
    "quinsy": "A pocket of pus beside the tonsil.",
    "peritonsillar": "Around the tonsil.",
    "uvula": "The small flap hanging at the back of the soft palate.",
    "adenoid, adenoids": "Defence tissue high at the back of the nose, behind the soft palate.",
    "adenoiditis": "Swelling and infection of the adenoid.",
    "adenoidectomy": "An operation to remove the adenoid.",
    "grommets, grommet": "Tiny tubes placed in the eardrum to let air into the middle ear.",
    "mometasone": "A steroid medicine used as a nose spray.",
    "bronchoscope": "A thin tube with a light used to look into and clear the airways.",
    "captopril": "A medicine that widens blood vessels and eases the work of the heart.",
    "spironolactone": "A water medicine that saves potassium.",
    "digoxin": "A heart medicine that makes the beat stronger and slower, with a narrow safety margin.",
    "furosemide": "A strong water medicine.",
    "tranexamic": "Tranexamic acid helps stop clots being broken down, so bleeding slows.",
    "citrate": "A chemical that stops stored blood clotting; it also binds calcium.",
    "tourniquet": "A tight band round a limb to stop severe bleeding.",
    "mesothelioma": "A cancer of the lining round the lung or abdomen, linked to asbestos.",
    "asbestosis": "Lung scarring caused by asbestos fibres.",
    "pleurodesis": "Sealing the space round the lung so fluid cannot collect again.",
    "irradiated": "Treated with radiation so donor white cells cannot multiply.",
    "haemochromatosis": "Too much iron stored in the body.",
    "islets, islet": "Small groups of hormone cells in the pancreas.",
    "hypothalamus": "The part of the brain that controls the pituitary gland.",
    "ketoacidosis": "Dangerous build up of ketone acids in the blood.",
    "hyperosmolar": "Blood that is far too concentrated.",
    "osmolality": "How concentrated the blood is.",
    "hypoglycaemia": "Blood sugar that is too low.",
    "sulfonylurea, sulfonylureas": "Diabetes tablets that make the pancreas release insulin.",
    "metformin": "The usual first tablet for type 2 diabetes.",
    "gliclazide": "A diabetes tablet that releases insulin.",
    "empagliflozin": "A medicine that lets sugar leave in the urine.",
    "glargine": "A long acting insulin.",
    "isophane": "An intermediate acting insulin."
  };
  var terms = {};
  Object.keys(G).forEach(function (k) {
    k.split(', ').forEach(function (w) { terms[w.toLowerCase()] = G[k]; });
  });

  function make(tag, css, text) {
    var el = document.createElement(tag);
    if (css) el.style.cssText = css;
    if (text) el.textContent = text;
    return el;
  }

  // Dotted underline on the first use of each glossary word on the page.
  var words = Object.keys(terms).sort(function (a, b) { return b.length - a.length; });
  var re = new RegExp('\\b(' + words.join('|') + ')\\b', 'i');
  var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n, list = [], used = {};
  while ((n = walker.nextNode()))
    if (!n.parentElement.closest('script,style,svg,a,button,h1,h2,h3,h4,#oa-bar')) list.push(n);
  list.forEach(function (node) {
    var at = 0;
    while (node) {
      var m = re.exec(node.data.slice(at));
      if (!m) return;
      var meaning = terms[m[1].toLowerCase()];
      if (used[meaning]) { at += m.index + m[1].length; continue; }
      used[meaning] = true;
      var hit = node.splitText(at + m.index);
      var rest = hit.splitText(m[1].length);
      var span = make('span', 'border-bottom:2px dotted #3f5a1d;cursor:pointer');
      span.className = 'oa-term';
      hit.parentNode.insertBefore(span, hit);
      span.appendChild(hit);
      node = rest; at = 0;
    }
  });

  var btn = 'border:0;border-radius:20px;padding:10px 14px;font-size:.95rem;';
  var box = make('div', 'position:fixed;left:0;right:0;bottom:0;max-height:55vh;overflow-y:auto;box-sizing:border-box;padding:16px;background:#f4f5e2;color:#000;box-shadow:0 -4px 12px rgba(0,0,0,.3);display:none;z-index:102;font-family:Arial,sans-serif;line-height:1.5;overflow-wrap:break-word');
  box.id = 'oa-dict';
  var title = make('h3', 'margin:0 0 6px'), body = make('div'), source = make('small', 'display:block;color:#555;margin:6px 0');
  var save = make('button', btn + 'background:#3f5a1d;color:#fff;margin-right:8px', 'Save word');
  var close = make('button', btn + 'background:#D5D8A8;margin-right:8px', 'Close');
  var web = make('a', 'display:inline-block;padding:10px 0;color:#000', 'Search the web');
  web.target = '_blank'; web.rel = 'noopener';
  [title, body, source, save, close, web].forEach(function (el) { box.appendChild(el); });
  document.documentElement.appendChild(box);

  var current = { word: '', meaning: '' }, ticket = 0;
  close.onclick = function () { box.style.display = 'none'; ticket++; };
  save.onclick = function () {
    save.textContent = window.oaAddWord ? window.oaAddWord(current.word, current.meaning) : 'Could not save';
  };
  function show(meaning, from) {
    current.meaning = meaning;
    body.textContent = meaning;
    body.style.whiteSpace = 'pre-line';
    source.textContent = from;
  }

  function clean(html) { return new DOMParser().parseFromString(html, 'text/html').body.textContent.replace(/\s+/g, ' ').trim(); }
  function get(url) {
    var stop = new AbortController(), t = setTimeout(function () { stop.abort(); }, 8000);
    return fetch(url, { signal: stop.signal }).then(function (r) {
      clearTimeout(t);
      if (!r.ok) throw new Error(r.status);
      return r.json();
    });
  }
  function wiktionary(w) {
    return get('https://en.wiktionary.org/api/rest_v1/page/definition/' + encodeURIComponent(w.replace(/ /g, '_'))).then(function (d) {
      var out = [];
      (d.en || []).forEach(function (p) {
        (p.definitions || []).forEach(function (x) {
          var t = clean(x.definition || '');
          if (t && out.length < 3) out.push(p.partOfSpeech.toLowerCase() + ': ' + t);
        });
      });
      if (!out.length) throw new Error('none');
      return { text: out.join('\n'), from: 'From Wiktionary (CC BY-SA)' };
    });
  }
  function freeDictionary(w) {
    return get('https://api.dictionaryapi.dev/api/v2/entries/en/' + encodeURIComponent(w)).then(function (d) {
      var out = [];
      d[0].meanings.forEach(function (m) {
        if (out.length < 3) out.push(m.partOfSpeech + ': ' + m.definitions[0].definition);
      });
      if (!out.length) throw new Error('none');
      return { text: out.join('\n'), from: 'From Free Dictionary API' };
    });
  }

  function lookup(raw) {
    var word = raw.trim().replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, '').toLowerCase();
    if (!word) return;
    var mine = ++ticket;
    current = { word: word, meaning: '' };
    title.textContent = word;
    save.textContent = 'Save word';
    web.href = 'https://www.google.com/search?q=' + encodeURIComponent(word + ' medical meaning');
    box.style.display = 'block';
    if (terms.hasOwnProperty(word)) return show(terms[word], 'From the OmnasiAtlas glossary');
    show('Looking it up…', '');
    current.meaning = '';
    wiktionary(word).catch(function () { return freeDictionary(word); }).then(function (r) {
      if (mine === ticket) show(r.text, r.from + '. General dictionary: check medical words against your notes.');
    }).catch(function () {
      if (mine !== ticket) return;
      show('No meaning found. Check your data connection, or use "Search the web". You can still save the word.', '');
      current.meaning = '';
    });
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('.oa-term');
    if (t && getSelection().isCollapsed) lookup(t.textContent);
  });

  // "Meaning" button in the highlight bar, for any selected word or short phrase.
  var bar = document.getElementById('oa-bar');
  if (bar) {
    var picked = '';
    var ask = make('button', 'border:0;border-radius:20px;height:36px;padding:0 12px;background:#fff;color:#000', '📖 Meaning');
    ask.onpointerdown = function (e) { e.preventDefault(); picked = String(getSelection()).trim(); };
    ask.onclick = function () {
      var w = picked || String(getSelection()).trim();
      picked = '';
      getSelection().removeAllRanges();
      bar.style.display = 'none';
      lookup(w);
    };
    bar.appendChild(ask);
    document.addEventListener('selectionchange', function () {
      var s = String(getSelection()).trim();
      ask.style.display = s && s.length <= 40 && s.split(/\s+/).length <= 3 ? '' : 'none';
    });
  }
})();
