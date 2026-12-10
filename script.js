const TEMPLATE_KEY="lakshman_templates_v1", DRAFT_KEY="lakshman_drafts_v1", BACKUP_KEY="lakshman_backups_v1";
const DEFAULT_CC=["sharonrebecca2@uber.com","sbylla2@ext.uber.com","mraza36@ext.uber.com","spawar23@ext.uber.com","rdurbh@ext.uber.com","dmered@ext.uber.com","vgurra@ext.uber.com","hanbum@ext.uber.com"];
 const defaultTemplates=[
 {title:"UKI Sheet",subject:"[GCO | UK | GR] GSS Compliance Auditing | Internal report -{{date}}",to:["franciscad@uber.com,elinor@uber.com,julisegarra@uber.com,daniel.torres@uber.com"],cc:[],body:"Hi Team ,\n\nHere's the daily summary report for the [GCO | UK | GR] GSS Compliance Auditing process executed on {{date}}.\n\n\n\nDaily AM report:\n\n\n\nCallouts\n\n\n\nPartial error screenshot:\n\n\n\n\n\nThanks & Regards,\nLakshman Mavilla"},
 {title:"LATAM Sheet",subject:"[GCO |LATAM | GR+OFD] GSS Compliance Auditing | Internal report - {{date}}",to:["ignacio.jimenez@uber.com,franciscad@uber.com,daniel.torres@uber.com"],cc:[],body:"Hi Team ,\n\nHere's the daily summary report for the GCO |LATAM | GR+OFD] GSS Compliance Auditing process executed on {{date}}.\n\n\n\nDaily AM report:\n\n\n\nCallouts\n\n\n\nPartial error screenshot:\n\n\n\n\n\nThanks & Regards,\nLakshman Mavilla"},
 {title:"CA Sheet",subject:"[GCO | CA | GR] GSS Compliance Auditing | Internal report - {{date}}",to:["cleof@uber.com,zain@uber.com,daniel.torres@uber.com"],cc:[],body:"Hi Team ,\n\nHere's the daily summary report for the [GCO | CA | GR] GSS Compliance Auditing process executed on {{date}}.\n\n\n\nDaily AM report:\n\n\n\nCallouts\n\n\n\nPartial error screenshot:\n\n\n\n\n\nThanks & Regards,\nLakshman Mavilla"},
 {title:"US Sheet",subject:"[GCO | US | GR] GSS Compliance Auditing | Internal report -{{date}}",to:["stefanie.stevenson@uber.com,franciscad@uber.com,daniel.torres@uber.com"],cc:[],body:"Hi Team ,\n\nHere's the daily summary report for the [GCO | US | GR] GSS Compliance Auditing process executed on {{date}}.\n\n\n\nDaily AM report:\n\n\n\nCallouts\n\n\n\nPartial error screenshot:\n\n\n\n\n\nThanks & Regards,\nLakshman Mavilla"},
 {title:"OLD EMEA Sheet ",subject:"[GCO | FR,ES,IE,ZA,KE | GR] GSS Compliance Auditing | Internal report - {{date}}",to:["mike.ramirez@uber.com,tshiamo.motsoane@uber.com,marta.lopezsaavedra@uber.com,adeloge@uber.com,rkeartland@uber.com,franciscad@uber.com,daniel.torres@uber.com"],cc:[],body:"Hi Team ,\n\nHere's the daily summary report for the [GCO | FR,ES,IE,ZA,KE | GR] GSS Compliance Auditing executed on {{date}}.\n\n\n\nDaily AM report:\n\n\n\nCallouts\n\n\n\nPartial error screenshot:\n\n\n\n\n\nThanks & Regards,\nLakshman Mavilla"},
 {title:"NEW EMEA Sheet",subject:"[GCO |PT,DE,BE,SW,NL,PL,CH| GR] GSS Compliance Auditing | Internal report -  {{date}}",to:["mike.ramirez@uber.com,teresa.perez@uber.com,marta.rocha@uber.com
,erikh@uber.com,joy.bakker@uber.com,eva.ungerer@uber.com,milosz@uber.com,sergio.loureiro@uber.com,juancarlos.torres@uber.com,ranciscad@uber.com,daniel.torres@uber.com"],cc:[],body:"Hi Team ,\n\nHere's the daily summary report for the [GCO | PT,DE,BE,SW,NL,PL,CH | GR] GSS Compliance Auditing executed on {{date}}.\n\n\n\nDaily AM report:\n\n\n\nCallouts\n\n\n\nPartial error screenshot:\n\n\n\n\n\nThanks & Regards,\nLakshman Mavilla"},
 {title:"ANZ Sheet",subject:"[GCO | ANZ, LK | GR] GSS Compliance Auditing | Internal report -  {{date}}",to:["ryu.suzuki@uber.com,he.yuan.tan@uber.com,jona.alday-finuliar@uber.com,elliott.hancock@uber.com,malvin@uber.com,ariane@uber.com,elliott.watts@uber.com,williamsr@uber.com,ram.k@uber.com,daniel.torres@uber.com,sooraj.nair@uber.com,randeel@uber.com,mabdul130@ext.uber.com"],cc:[],body:"Hi Team ,\n\nHere's the daily summary report for the [GCO | ANZ, LK | GR] GSS Compliance Auditing process executed on {{date}}.\n\n\n\nDaily AM report:\n\n\n\nCallouts\n\n\n\nPartial error screenshot:\n\n\n\n\n\nThanks & Regards,\nLakshman Mavilla"},
 {title:"TW Sheet ",subject:"[GCO | TW | GR] GSS Compliance Auditing | Internal report -  {{date}}",to:["ryu.suzuki@uber.com,he.yuan.tan@uber.com,vivian.t@uber.com,dianna.tk.kuan@uber.com,timothy.liu@uber.com,daniel.torres@uber.com"],cc:[],body:"Hi Team ,\n\nHere's the daily summary report for the [GCO | TW | GR] GSS Compliance Auditing executed on {{date}}.\n\n\n\n\nNote:  There is no bulk available today \n\n\n\nThanks & Regards,\nLakshman Mavilla"},
 {title:"Project handover",subject:"Project handover document — {{date}}",to:["team@example.com"],cc:[],body:"Hi team,\n\nPlease find the project handover details for {{date}}. Let me know if you need any additional information.\n\nRegards,\nLakshman"},
 {title:"Follow-up request",subject:"Following up on our discussion — {{date}}",to:["client@example.com"],cc:[],body:"Hello,\n\nI am following up on our recent discussion on {{date}}. Please share an update when convenient.\n\nThank you,\nLakshman"}
];
const sheetNames=["Weekly Planning","Content Calendar","Project Brief","Budget Tracker","Meeting Notes","Client Intake","Launch Checklist","Resource Library","Team Roster","Quarterly Review",...Array.from({length:10},(_,i)=>`Sheet ${i+11}`)];
let templates=JSON.parse(localStorage.getItem(TEMPLATE_KEY)||"null")||defaultTemplates;
// Ensure every existing and future template starts with the requested CC list.
templates=templates.map(t=>({...t,to:Array.isArray(t.to)?t.to:[],cc:[...new Set([...DEFAULT_CC,...(Array.isArray(t.cc)?t.cc:[])])]}));
localStorage.setItem(TEMPLATE_KEY,JSON.stringify(templates));
let drafts=JSON.parse(localStorage.getItem(DRAFT_KEY)||"[]");
let activeTemplate=0, selectedDate=new Date(), backupDate=new Date(), backupMode="today";
const $=id=>document.getElementById(id);
const pad=n=>String(n).padStart(2,"0");
function fmt(d){return `${pad(d.getMonth()+1)}/${pad(d.getDate())}/${d.getFullYear()}`}
function iso(d){return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`}
function dateFor(d){return fmt(d)}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function persistTemplates(){localStorage.setItem(TEMPLATE_KEY,JSON.stringify(templates))}
function persistDrafts(){localStorage.setItem(DRAFT_KEY,JSON.stringify(drafts))}
function notify(msg){$("toast").textContent=msg;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),1800)}
function dateText(s){return s.replaceAll("{{date}}",dateFor(selectedDate))}
function updateDateLabels(){const t=new Date(),tom=new Date();tom.setDate(tom.getDate()+1);$("todayDate").textContent=fmt(t);$("tomorrowDate").textContent=fmt(tom);$("todayLabel").textContent=fmt(t);$("dateNote").textContent=`Drafts will use ${fmt(selectedDate)}.`}
function renderTemplates(filter=""){
 const grid=$("templateGrid");grid.innerHTML="";
 const matches=templates.map((t,i)=>({t,i})).filter(({t})=>(t.title+" "+t.subject+" "+t.to.join(" ")+" "+t.cc.join(" ")).toLowerCase().includes(filter.toLowerCase()));
 matches.forEach(({t,i})=>{
  const excerpt=dateText(t.body).replace(/\n/g," ").slice(0,125);
  const card=document.createElement("article");card.className="template-card";
  card.innerHTML=`<div class="card-top"><span><i class="ready-dot"></i>${String(i+1).padStart(2,"0")} &nbsp; READY</span><button class="edit-icon" title="Edit template" data-edit="${i}">✎</button></div><h3>${escapeHtml(t.title)}</h3><div class="subject-line">${escapeHtml(dateText(t.subject))}</div><div class="card-excerpt">${escapeHtml(excerpt)}${excerpt.length>=125?"…":""}</div><div class="card-foot"><span>${escapeHtml(t.to.join(", ")||"No recipient")}</span><span>${t.cc.length?`CC ${t.cc.length}`:"No CC"} &nbsp; Date-aware</span></div><div class="card-actions"><button class="primary-button" data-preview="${i}">Preview ↗</button><button class="secondary-button" data-compose="${i}">➤ Compose</button></div>`;
  grid.appendChild(card);
 });
 $("templateCount").textContent=`${matches.length} of ${templates.length} templates ready`;
}
function openTemplate(i){activeTemplate=i;const t=templates[i];$("modalTitle").textContent="Edit template";$("modalTemplateName").value=t.title||"";$("modalTo").value=t.to.join(", ");$("modalCc").value=t.cc.join(", ");$("modalSubject").value=t.subject;$("modalBody").value=t.body;$("previewModal").classList.remove("hidden")}
function closeModal(){$("previewModal").classList.add("hidden")}
function splitEmails(value){return value.split(/[;,\n]+/).map(x=>x.trim()).filter(Boolean)}
function validEmailList(list){return list.every(x=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x))}
function modalData(){return {title:$("modalTemplateName").value.trim(),to:splitEmails($("modalTo").value),cc:splitEmails($("modalCc").value),subject:$("modalSubject").value,body:$("modalBody").value,date:fmt(selectedDate)}}
function openGmailDraft(d){if(!validEmailList(d.to)||!validEmailList(d.cc)){alert("Please check the To and CC email addresses.");return}const params=new URLSearchParams({view:"cm",fs:"1",to:d.to.join(","),cc:d.cc.join(","),su:d.subject||"",body:d.body||""});const win=window.open("https://mail.google.com/mail/?"+params.toString(),"_blank");if(!win)alert("Please allow pop-ups for this website so Gmail can open in a new tab.")}
function compose(){const d=modalData();openGmailDraft({...d,subject:dateText(d.subject),body:dateText(d.body)})}
function composeTemplate(i){const t=templates[i];if(!t)return;openGmailDraft({to:t.to||[],cc:t.cc||DEFAULT_CC,subject:dateText(t.subject),body:dateText(t.body)})}
function saveTemplate(){const d=modalData();if(!d.title){alert("Please enter a template name.");return}if(!validEmailList(d.to)||!validEmailList(d.cc)){alert("Please check the To and CC email addresses.");return}templates[activeTemplate]={...templates[activeTemplate],title:d.title,to:d.to,cc:d.cc,subject:d.subject,body:d.body};persistTemplates();renderTemplates($("searchTemplates").value);closeModal();notify("Template updated and saved.")}
function saveDraft(){const d=modalData();if(!validEmailList(d.to)||!validEmailList(d.cc)){alert("Please check the To and CC email addresses.");return}drafts.unshift({...d,subject:dateText(d.subject),body:dateText(d.body),to:d.to.join(", "),cc:d.cc.join(", "),id:Date.now()});persistDrafts();renderDrafts();closeModal();notify("Draft saved on this device.")}
function renderDrafts(){const el=$("draftList");if(!drafts.length){el.innerHTML='<div class="template-card">No saved drafts yet. Open a template and choose “Save draft”.</div>';return}el.innerHTML=drafts.map((d,i)=>`<div class="draft-row"><div><b>${escapeHtml(d.title)}</b><p>${escapeHtml(d.subject)} · ${escapeHtml(d.date)}</p><small>${escapeHtml(d.to||"No recipient")}</small></div><button class="primary-button" data-draft="${i}">Open in Gmail ↗</button></div>`).join("")}
function backupKey(){return BACKUP_KEY+"_"+iso(backupDate)}
function getChecks(){return JSON.parse(localStorage.getItem(backupKey())||"{}")}
function renderBackups(){const checks=getChecks();$("backupRows").innerHTML=sheetNames.map((name,i)=>{const full=`${name} — ${fmt(backupDate)}`;return `<tr><td>${escapeHtml(full)}<span class="sheet-sub">Sheet ${String(i+1).padStart(2,"0")}</span></td><td><button class="copy-button" data-copy="${escapeHtml(full)}">▢ Copy name</button></td><td><label class="status-check"><input type="checkbox" data-check="${i}" ${checks[i]?"checked":""}> ${checks[i]?"Done":"Not taken"}</label></td></tr>`}).join("");const count=Object.values(checks).filter(Boolean).length;$("backupProgress").textContent=`${count} / 20 done`}
function setBackupDate(mode,date){backupMode=mode;backupDate=date;document.querySelectorAll("[data-backup-mode]").forEach(b=>b.classList.toggle("selected",b.dataset.backupMode===mode));renderBackups()}
function showPage(page){["templates","drafts","backups"].forEach(p=>$(p+"Page").classList.toggle("hidden",p!==page));document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===page));if(page==="drafts")renderDrafts();if(page==="backups")renderBackups()}
document.addEventListener("click",e=>{
 const p=e.target.closest("[data-page]");if(p){e.preventDefault();showPage(p.dataset.page)}
 const preview=e.target.closest("[data-preview]");if(preview)openTemplate(+preview.dataset.preview);
 const edit=e.target.closest("[data-edit]");if(edit){openTemplate(+edit.dataset.edit);notify("Edit the fields and save as a draft, or compose in Gmail.")}
 const comp=e.target.closest("[data-compose]");if(comp){composeTemplate(+comp.dataset.compose)}
 const copy=e.target.closest("[data-copy]");if(copy){navigator.clipboard?.writeText(copy.dataset.copy).then(()=>notify("Sheet name copied." )).catch(()=>notify("Please select and copy the sheet name manually."))}
 const draft=e.target.closest("[data-draft]");if(draft){const d=drafts[+draft.dataset.draft];openGmailDraft({to:splitEmails(d.to||""),cc:splitEmails(d.cc||""),subject:d.subject,body:d.body})}
});
document.addEventListener("change",e=>{
 if(e.target.matches("[data-check]")){const checks=getChecks();checks[e.target.dataset.check]=e.target.checked;localStorage.setItem(backupKey(),JSON.stringify(checks));renderBackups()}
});
document.querySelectorAll("[data-date-mode]").forEach(b=>b.addEventListener("click",()=>{const d=new Date();if(b.dataset.dateMode==="tomorrow")d.setDate(d.getDate()+1);selectedDate=d;document.querySelectorAll("[data-date-mode]").forEach(x=>x.classList.toggle("selected",x===b));updateDateLabels();renderTemplates($("searchTemplates").value)}));
$("customDate").addEventListener("change",e=>{if(!e.target.value)return;selectedDate=new Date(e.target.value+"T12:00:00");document.querySelectorAll("[data-date-mode]").forEach(x=>x.classList.remove("selected"));updateDateLabels();renderTemplates($("searchTemplates").value)});
document.querySelectorAll("[data-backup-mode]").forEach(b=>b.addEventListener("click",()=>{const d=new Date();if(b.dataset.backupMode==="tomorrow")d.setDate(d.getDate()+1);setBackupDate(b.dataset.backupMode,d)}));
$("backupCustomDate").addEventListener("change",e=>{if(e.target.value)setBackupDate("custom",new Date(e.target.value+"T12:00:00"))});
$("uncheckAll").addEventListener("click",()=>{localStorage.setItem(backupKey(),"{}");renderBackups()});
$("searchTemplates").addEventListener("input",e=>renderTemplates(e.target.value));
$("closeModal").addEventListener("click",closeModal);$("previewModal").addEventListener("click",e=>{if(e.target===$("previewModal"))closeModal()});
$("saveDraft").addEventListener("click",saveDraft);$("saveTemplate").addEventListener("click",saveTemplate);$("composeMail").addEventListener("click",compose);
$("closeBanner").addEventListener("click",()=>$("previewBanner").remove());
$("customDate").value=iso(selectedDate);$("backupCustomDate").value=iso(backupDate);
updateDateLabels();renderTemplates();renderBackups();renderDrafts();
