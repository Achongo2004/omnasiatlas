// Tap a dotted word to see its meaning. Used by the quiz pages.
(()=>{
const W={
"crackles":"Small bubbling or popping sounds heard in the lungs.",
"sputum":"Mucus coughed up from the lungs.",
"wheeze":"A whistling sound from narrowed airways.",
"stridor":"A harsh noise on breathing in, from a narrowed upper airway.",
"cyanosis":"Blue lips or skin from low oxygen.",
"alveoli":"Tiny air sacs in the lungs.",
"histamine":"A chemical released in allergy.",
"apnoea":"A pause in breathing.",
"pneumothorax":"Air trapped between the lung and chest wall.",
"tension pneumothorax":"Trapped air in the chest pressing on the lung and heart.",
"pulmonary embolism":"A clot blocking an artery in the lung.",
"COPD":"Long-term lung disease that narrows the airways.",
"INR":"International normalised ratio: a blood test showing how thin warfarin has made the blood.",
"heparin":"A medicine given by injection to stop clots growing.",
"warfarin":"A tablet that slows clotting by blocking vitamin K.",
"apixaban":"A tablet that blocks clotting factor Xa.",
"prothrombin complex concentrate":"Ready-made clotting factors given into a vein.",
"spironolactone":"A water tablet that keeps potassium in the body.",
"furosemide":"A water tablet that removes salt and water.",
"potassium":"A salt in the blood that the heart needs in the right amount.",
"glyceryl trinitrate":"A medicine under the tongue that widens blood vessels to ease heart chest pain.",
"sildenafil":"A medicine for erection problems and for high pressure in the lung arteries.",
"heart tracing":"An electrocardiogram: stickers on the skin record the heart's electrical activity.",
"troponin":"A blood test for heart muscle damage.",
"atherosclerosis":"Fatty plaques narrowing the arteries.",
"plaque":"A fatty patch inside an artery wall.",
"rheumatic fever":"An illness after a strep sore throat that can harm joints and heart valves.",
"streptococcus":"A germ that causes sore throat.",
"antibodies":"Proteins the body makes to fight germs.",
"blood cultures":"Blood sent to the laboratory to grow and name the germ.",
"endocarditis":"Infection of the inner lining and valves of the heart.",
"pericarditis":"Swelling of the bag around the heart.",
"pericardium":"The thin bag around the heart.",
"tamponade":"Fluid squeezing the heart so it cannot fill.",
"myocarditis":"Swelling of the heart muscle.",
"heart muscle disease":"Cardiomyopathy: the heart muscle itself is weak or abnormal.",
"cardiomyopathy":"Disease of the heart muscle.",
"peripartum":"Around the time of giving birth.",
"sinus rhythm":"The normal rhythm, started by the heart's own pacemaker.",
"sinoatrial node":"The heart's natural pacemaker.",
"atrial fibrillation":"The upper chambers quiver, giving an uneven pulse.",
"ventricular fibrillation":"The lower chambers quiver and pump no blood.",
"atria":"The two upper chambers of the heart.",
"ventricle":"A lower pumping chamber of the heart.",
"ventricles":"The two lower pumping chambers of the heart.",
"stroke volume":"The amount of blood pumped in one beat.",
"cardiac output":"The amount of blood the heart pumps in a minute.",
"arterioles":"The smallest arteries.",
"ductus arteriosus":"A vessel joining the aorta and lung artery before birth.",
"aorta":"The main artery leaving the heart.",
"aortic dissection":"A tear in the inner wall of the main artery.",
"claudication":"Leg pain on walking that eases with rest.",
"ischaemic":"Short of blood supply.",
"hypertension":"High blood pressure.",
"shock":"The organs are not getting enough blood.",
"septic shock":"Shock caused by a severe infection.",
"cardiogenic shock":"Shock because the heart pump fails.",
"anaphylaxis":"A sudden, severe allergic reaction.",
"adrenaline":"A hormone and medicine that opens the airway and raises blood pressure.",
"noradrenaline":"A medicine that tightens blood vessels to raise pressure.",
"antihistamine":"An allergy medicine.",
"acute coronary syndrome":"A sudden loss of blood flow to the heart muscle.",
"stable angina":"Chest pain with effort that settles with rest.",
"vascular surgeon":"A surgeon for blood vessels.",
"plasma":"The pale liquid part of blood.",
"haemoglobin":"The red protein that carries oxygen.",
"haematocrit":"The share of the blood made up of red cells.",
"erythropoietin":"A kidney hormone that tells the marrow to make red cells.",
"ferritin":"A protein that stores iron.",
"bilirubin":"A yellow pigment from broken-down red cells.",
"haemolysis":"Red cells breaking down early.",
"G6PD":"An enzyme that protects red cells.",
"pancytopenia":"All three blood counts are low.",
"platelets":"Small cell pieces that help blood clot.",
"petechiae":"Pin-point red spots from tiny bleeds.",
"neutropenia":"Very few infection-fighting white cells.",
"neutrophils":"White cells that fight bacteria.",
"blasts":"Immature blood cells.",
"chelation":"Medicine that removes extra iron.",
"thalassaemia":"An inherited problem making haemoglobin.",
"myeloma":"A cancer of antibody-making cells in the marrow.",
"lymphoma":"A cancer of the lymph system.",
"lymphangitis":"Infection of the lymph vessels.",
"lymphoedema":"Swelling from poor lymph drainage.",
"fibrinogen":"A protein that becomes the threads of a clot.",
"splenectomy":"Removal of the spleen.",
"tumour lysis":"Many cancer cells breaking down at once.",
"portal vein":"The vein that carries blood from the gut to the liver.",
"amylase":"An enzyme that digests starch.",
"lipase":"An enzyme that digests fat.",
"pepsin":"A stomach enzyme that starts protein digestion.",
"intrinsic factor":"A stomach substance needed to absorb vitamin B12.",
"duodenum":"The first part of the small intestine.",
"ileum":"The last part of the small intestine.",
"peritoneum":"The thin lining of the abdominal cavity.",
"villi":"Tiny finger-like folds that absorb food.",
"dysphagia":"Difficulty swallowing.",
"melaena":"Black tarry stool from digested blood.",
"haematemesis":"Vomiting blood.",
"jaundice":"Yellow eyes or skin from too much bilirubin.",
"ascites":"Fluid collected in the abdomen.",
"leukoplakia":"A white patch in the mouth that does not wipe off and needs checking.",
"prostaglandins":"Body chemicals that, among other jobs, protect the stomach lining.",
"polyp":"A small growth from a lining.",
"stoma":"An opening made on the abdomen for stool or urine to leave.",
"ammonia":"A waste from protein that a healthy liver removes.",
"albumin":"A blood protein that holds water in the vessels.",
"strangulated":"Trapped so tightly that the blood supply is cut off.",
"perforation":"A hole through the wall of an organ.",
"paracetamol":"A common medicine for pain and fever.",
"guarding":"Tummy muscles tightening to protect a sore area."
};
const L={};Object.keys(W).forEach(k=>L[k.toLowerCase()]=W[k]);
const RX=new RegExp('\\b('+Object.keys(W).sort((a,b)=>b.length-a.length).join('|')+')\\b','i');
const css=document.createElement('style');
css.textContent='.oa-w{text-decoration:underline dotted 2px;text-underline-offset:4px;cursor:pointer}.oa-d{background:#fff;border:2px solid #000;border-radius:10px;padding:8px;margin:8px 0}';
document.head.appendChild(css);
window.oaMark=el=>{
  const nodes=[],w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
  while(w.nextNode())if(!w.currentNode.parentNode.closest('a,button,.oa-w'))nodes.push(w.currentNode);
  nodes.forEach(t=>{let m;while(t&&(m=RX.exec(t.nodeValue))){
    const hit=t.splitText(m.index);t=hit.splitText(m[0].length);
    const s=document.createElement('span');s.className='oa-w';s.tabIndex=0;s.setAttribute('role','button');s.textContent=hit.nodeValue;hit.replaceWith(s);
  }});
};
const show=s=>{
  const host=s.closest('h3,p,b,div'),next=host.nextElementSibling;
  const text=s.textContent+': '+L[s.textContent.toLowerCase()];
  if(next&&next.className==='oa-d'){if(next.textContent===text){next.remove();return}next.textContent=text;return}
  const d=document.createElement('div');d.className='oa-d';d.setAttribute('role','status');d.textContent=text;host.after(d);
};
document.addEventListener('click',e=>{const s=e.target.closest('.oa-w');if(s)show(s)});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('oa-w')){e.preventDefault();show(e.target)}});
})();
