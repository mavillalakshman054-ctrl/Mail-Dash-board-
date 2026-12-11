
/* ==========================================
   LAKSHMAN — PERSONAL WORKSPACE
   Complete corrected script.js
========================================== */

const TEMPLATE_KEY = "lakshman_templates_v1";
const DRAFT_KEY = "lakshman_drafts_v1";
const BACKUP_KEY = "lakshman_backups_v1";

/* DEFAULT CC EMAILS */

const DEFAULT_CC = [
    "sharonrebecca2@uber.com",
    "sbylla2@ext.uber.com",
    "mraza36@ext.uber.com",
    "spawar23@ext.uber.com",
    "rdurbh@ext.uber.com",
    "dmered@ext.uber.com",
    "vgurra@ext.uber.com",
    "hanbum@ext.uber.com"
];

/* ==========================================
   DEFAULT EMAIL TEMPLATES
========================================== */

const defaultTemplates = [

{
    title: "UKI Sheet",
    subject: "[GCO | UK | GR] GSS Compliance Auditing | Internal report - {{date}}",
    to: [
        "franciscad@uber.com,elinor@uber.com,julisegarra@uber.com,daniel.torres@uber.com"
    ],
    cc: [],
    body: `Hi Team,

Here's the daily summary report for the [GCO | UK | GR] GSS Compliance Auditing process executed on {{date}}.






Daily AM report:






Callouts





Partial error screenshot:








Thanks & Regards,
Lakshman Mavilla`
},

{
    title: "LATAM Sheet",
    subject: "[GCO |LATAM | GR+OFD] GSS Compliance Auditing | Internal report - {{date}}",
    to: [
        "ignacio.jimenez@uber.com,franciscad@uber.com,daniel.torres@uber.com"
    ],
    cc: [],
    body: `Hi Team,

Here's the daily summary report for the [GCO | LATAM | GR+OFD] GSS Compliance Auditing process executed on {{date}}.






Daily AM report:






Callouts




Partial error screenshot:






Thanks & Regards,
Lakshman Mavilla`
},

{
    title: "CA Sheet",
    subject: "[GCO | CA | GR] GSS Compliance Auditing | Internal report - {{date}}",
    to: [
        "cleof@uber.com,zain@uber.com,franciscad@uber.com,daniel.torres@uber.com"
    ],
    cc: [],
    body: `Hi Team,

Here's the daily summary report for the [GCO | CA | GR] GSS Compliance Auditing process executed on {{date}}.






Daily AM report:






Callouts





Partial error screenshot:








Thanks & Regards,
Lakshman Mavilla`
},

{
    title: "US Sheet",
    subject: "[GCO | US | GR] GSS Compliance Auditing | Internal report - {{date}}",
    to: [
        "stefanie.stevenson@uber.com,franciscad@uber.com,daniel.torres@uber.com"
    ],
    cc: [],
    body: `Hi Team,

Here's the daily summary report for the [GCO | US | GR] GSS Compliance Auditing process executed on {{date}}.





Daily AM report:






Callouts




Partial error screenshot:






Thanks & Regards,
Lakshman Mavilla`
},

{
    title: "OLD EMEA Sheet",
    subject: "[GCO | FR,ES,IE,ZA,KE | GR] GSS Compliance Auditing | Internal report - {{date}}",
    to: [
        "mike.ramirez@uber.com,tshiamo.motsoane@uber.com,marta.lopezsaavedra@uber.com,adeloge@uber.com,rkeartland@uber.com,franciscad@uber.com,daniel.torres@uber.com"
    ],
    cc: [],
    body: `Hi Team,

Here's the daily summary report for the [GCO | FR,ES,IE,ZA,KE | GR] GSS Compliance Auditing executed on {{date}}.





Daily AM report:





Callouts





Partial error screenshot:






Thanks & Regards,
Lakshman Mavilla`
},

{
    title: "NEW EMEA Sheet",
    subject: "[GCO |PT,DE,BE,SW,NL,PL,CH| GR] GSS Compliance Auditing | Internal report - {{date}}",
    to: [
        "mike.ramirez@uber.com,teresa.perez@uber.com,marta.rocha@uber.com,erikh@uber.com,joy.bakker@uber.com,eva.ungerer@uber.com,milosz@uber.com,sergio.loureiro@uber.com,juancarlos.torres@uber.com,franciscad@uber.com,daniel.torres@uber.com"
    ],
    cc: [],
    body: `Hi Team,

Here's the daily summary report for the [GCO | PT,DE,BE,SW,NL,PL,CH | GR] GSS Compliance Auditing executed on {{date}}.






Daily AM report:






Callouts





Partial error screenshot:







Thanks & Regards,
Lakshman Mavilla`
},

{
    title: "ANZ Sheet",
    subject: "[GCO | ANZ, LK | GR] GSS Compliance Auditing | Internal report - {{date}}",
    to: [
        "ryu.suzuki@uber.com,he.yuan.tan@uber.com,jona.alday-finuliar@uber.com,elliott.hancock@uber.com,malvin@uber.com,ariane@uber.com,elliott.watts@uber.com,williamsr@uber.com,ram.k@uber.com,daniel.torres@uber.com,sooraj.nair@uber.com,randeel@uber.com,mabdul130@ext.uber.com"
    ],
    cc: [],
    body: `Hi Team,

Here's the daily summary report for the [GCO | ANZ, LK | GR] GSS Compliance Auditing process executed on {{date}}.





Daily AM report:





Callouts





Partial error screenshot:






Thanks & Regards,
Lakshman Mavilla`
},

{
    title: "TW Sheet",
    subject: "[GCO | TW | GR] GSS Compliance Auditing | Internal report - {{date}}",
    to: [
        "ryu.suzuki@uber.com,he.yuan.tan@uber.com,vivian.t@uber.com,dianna.tk.kuan@uber.com,timothy.liu@uber.com,daniel.torres@uber.com"
    ],
    cc: [],
    body: `Hi Team,

Here's the daily summary report for the [GCO | TW | GR] GSS Compliance Auditing executed on {{date}}.





Note: There is no bulk available today.



Thanks & Regards,
Lakshman Mavilla`
},

{
    title: "Project handover",
    subject: "Project handover document — {{date}}",
    to: ["team@example.com"],
    cc: [],
    body: `Hi team,

Please find the project handover details for {{date}}.

Let me know if you need any additional information.

Regards,
Lakshman`
},

{
    title: "Follow-up request",
    subject: "Following up on our discussion — {{date}}",
    to: ["client@example.com"],
    cc: [],
    body: `Hello,

I am following up on our recent discussion on {{date}}.

Please share an update when convenient.

Thank you,
Lakshman`
}

];

/* ==========================================
   BACKUP SHEET NAMES
========================================== */

const sheetNames = [
    "CAP",
    "[CAP] UK Alcohol Manual Review workbook",
    "UKI",
    "[GCO | UK | GR] GSS Compliance Auditing",
    "LATAM",
    "[GCO | LATAM | GR+OFD] GSS Compliance Auditing",
    "CA",
    "[GCO | CA | GR] GSS Compliance Auditing",
    "US",
    "[GCO | US | GR] GSS Compliance Auditing",
    "OLD EMEA",
    "[GCO | FR,ES,IE,ZA,KE | GR] GSS Compliance Auditing",
    "NEW EMEA",
    "[GCO | PT,DE,BE,SE,NL,PL,CH,NO,FI,DK | GR] GSS Compliance Auditing",
    "ANZ",
    "[GCO | ANZ,LK | GR] GSS Compliance Auditing",
    "OFD",
    "[GCO OFD | EMEA-DSA] GSS Compliance Auditing - Restricted Items",
    "TW",
    "[GCO | TW | GR] GSS Compliance Auditing"
  ];

/* ==========================================
   STORAGE INITIALIZATION
========================================== */

const $ = id => document.getElementById(id);

function splitEmails(value) {
    const values = Array.isArray(value) ? value : [value || ""];

    return values
        .flatMap(item => String(item || "").split(/[;,\n]+/))
        .map(item => item.trim())
        .filter(Boolean);
}

function uniqueEmails(emails) {
    const seen = new Set();

    return emails.filter(email => {
        const key = email.toLowerCase();

        if (seen.has(key)) return false;

        seen.add(key);
        return true;
    });
}

function loadJSON(key, fallback) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return value ?? fallback;
    } catch (error) {
        console.error("Storage read error:", key, error);
        return fallback;
    }
}

let templates = loadJSON(TEMPLATE_KEY, null) || defaultTemplates;

if (!Array.isArray(templates)) {
    templates = defaultTemplates;
}

/* Ensure every template has the default CC emails */

templates = templates.map(template => ({
    ...template,
    title: template.title || "Untitled template",
    subject: template.subject || "",
    body: template.body || "",
    to: splitEmails(template.to),
    cc: uniqueEmails([
        ...DEFAULT_CC,
        ...splitEmails(template.cc)
    ])
}));

function persistTemplates() {
    localStorage.setItem(
        TEMPLATE_KEY,
        JSON.stringify(templates)
    );
}

persistTemplates();

let drafts = loadJSON(DRAFT_KEY, []);

if (!Array.isArray(drafts)) {
    drafts = [];
}

function persistDrafts() {
    localStorage.setItem(
        DRAFT_KEY,
        JSON.stringify(drafts)
    );
}

/* ==========================================
   GLOBAL VARIABLES
========================================== */

let activeTemplate = 0;

let selectedDate = new Date();

let backupDate = new Date();

let backupMode = "today";

/* ==========================================
   DATE FUNCTIONS
========================================== */

const pad = number => String(number).padStart(2, "0");

function fmt(date) {
    return `${pad(date.getMonth() + 1)}/${pad(date.getDate())}/${date.getFullYear()}`;
}

function iso(date) {
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function dateFor(date) {
    return fmt(date);
}

/* Replace {{date}} with MM/DD/YYYY */

function dateText(value) {
    return String(value || "").replace(
        /\{\{date\}\}/g,
        dateFor(selectedDate)
    );
}

/* ==========================================
   HTML SECURITY
========================================== */

function escapeHtml(value) {
    return String(value ?? "").replace(
        /[&<>"']/g,
        character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[character]
    );
}

/* ==========================================
   NOTIFICATION
========================================== */

let toastTimer;

function notify(message) {
    const toast = $("toast");

    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 1800);
}

/* ==========================================
   DATE LABELS
========================================== */

function updateDateLabels() {
    const today = new Date();

    const tomorrow = new Date();

    tomorrow.setDate(tomorrow.getDate() + 1);

    $("todayDate").textContent = fmt(today);

    $("tomorrowDate").textContent = fmt(tomorrow);

    $("todayLabel").textContent = fmt(today);

    $("dateNote").textContent =
        `Drafts will use ${fmt(selectedDate)}.`;
}

/* ==========================================
   TEMPLATE RENDERING
========================================== */

function renderTemplates(filter = "") {

    const grid = $("templateGrid");

    if (!grid) return;

    grid.innerHTML = "";

    const matches = templates
        .map((template, index) => ({
            template,
            index
        }))
        .filter(({ template }) => {

            const searchable = [
                template.title,
                template.subject,
                template.to.join(" "),
                template.cc.join(" ")
            ].join(" ");

            return searchable
                .toLowerCase()
                .includes(filter.toLowerCase());
        });

    matches.forEach(({ template, index }) => {

        const excerpt = dateText(template.body)
            .replace(/\n/g, " ")
            .slice(0, 125);

        const card = document.createElement("article");

        card.className = "template-card";

        card.innerHTML = `
            <div class="card-top">
                <span>
                    <i class="ready-dot"></i>
                    ${String(index + 1).padStart(2, "0")}
                    &nbsp; READY
                </span>

                <button
                    class="edit-icon"
                    title="Edit template"
                    data-edit="${index}">
                    ✎
                </button>
            </div>

            <h3>${escapeHtml(template.title)}</h3>

            <div class="subject-line">
                ${escapeHtml(dateText(template.subject))}
            </div>

            <div class="card-excerpt">
                ${escapeHtml(excerpt)}
                ${excerpt.length >= 125 ? "…" : ""}
            </div>

            <div class="card-foot">
                <span>
                    ${escapeHtml(template.to.join(", ") || "No recipient")}
                </span>

                <span>
                    CC ${template.cc.length} &nbsp; Date-aware
                </span>
            </div>

            <div class="card-actions">

                <button
                    class="primary-button"
                    data-preview="${index}">
                    Preview ↗
                </button>

                <button
                    class="secondary-button"
                    data-compose="${index}">
                    ➤ Compose
                </button>

            </div>
        `;

        grid.appendChild(card);
    });

    $("templateCount").textContent =
        `${matches.length} of ${templates.length} templates ready`;
}

/* ==========================================
   OPEN TEMPLATE EDITOR
========================================== */

function openTemplate(index) {

    if (!templates[index]) return;

    activeTemplate = index;

    const template = templates[index];

    $("modalTitle").textContent = "Edit template";

    $("modalTemplateName").value = template.title;

    $("modalTo").value = template.to.join(", ");

    $("modalCc").value = template.cc.join(", ");

    $("modalSubject").value = template.subject;

    $("modalBody").value = template.body;

    $("previewModal").classList.remove("hidden");
}

/* ==========================================
   CLOSE TEMPLATE EDITOR
========================================== */

function closeModal() {
    $("previewModal").classList.add("hidden");
}

/* ==========================================
   EMAIL VALIDATION
========================================== */

function validEmailList(list) {

    return list.every(email =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    );
}

/* ==========================================
   GET EDITOR DATA
========================================== */

function modalData() {

    return {
        title: $("modalTemplateName").value.trim(),

        to: splitEmails($("modalTo").value),

        cc: splitEmails($("modalCc").value),

        subject: $("modalSubject").value,

        body: $("modalBody").value,

        date: fmt(selectedDate)
    };
}

/* ==========================================
   OPEN GMAIL COMPOSE
========================================== */

function openGmailDraft(data) {

    const to = splitEmails(data.to);

    const cc = splitEmails(data.cc);

    if (!to.length) {
        alert("Please enter at least one To email address.");
        return;
    }

    if (!validEmailList(to) || !validEmailList(cc)) {
        alert("Please check the To and CC email addresses.");
        return;
    }

    const params = new URLSearchParams({
        view: "cm",
        fs: "1",
        to: to.join(","),
        cc: cc.join(","),
        su: data.subject || "",
        body: data.body || ""
    });

    const gmailURL =
        "https://mail.google.com/mail/?" + params.toString();

    const newWindow = window.open(
        gmailURL,
        "_blank"
    );

    if (!newWindow) {
        alert(
            "Please allow pop-ups for this website so Gmail can open in a new tab."
        );
    }
}

/* ==========================================
   COMPOSE FROM EDITOR
========================================== */

function compose() {

    const data = modalData();

    openGmailDraft({
        ...data,
        subject: dateText(data.subject),
        body: dateText(data.body)
    });
}

/* ==========================================
   COMPOSE DIRECTLY FROM TEMPLATE CARD
========================================== */

function composeTemplate(index) {

    const template = templates[index];

    if (!template) return;

    openGmailDraft({

        to: template.to,

        cc: template.cc,

        subject: dateText(template.subject),

        body: dateText(template.body)

    });
}

/* ==========================================
   SAVE TEMPLATE
========================================== */

function saveTemplate() {

    const data = modalData();

    if (!data.title) {
        alert("Please enter a template name.");
        return;
    }

    if (
        !validEmailList(data.to) ||
        !validEmailList(data.cc)
    ) {
        alert("Please check the To and CC email addresses.");
        return;
    }

    templates[activeTemplate] = {

        ...templates[activeTemplate],

        title: data.title,

        to: uniqueEmails(data.to),

        cc: uniqueEmails([
            ...DEFAULT_CC,
            ...data.cc
        ]),

        subject: data.subject,

        body: data.body

    };

    persistTemplates();

    renderTemplates(
        $("searchTemplates").value
    );

    closeModal();

    notify("Template updated and saved.");
}

/* ==========================================
   SAVE DRAFT
========================================== */

function saveDraft() {

    const data = modalData();

    if (!data.title) {
        alert("Please enter a template name.");
        return;
    }

    if (
        !validEmailList(data.to) ||
        !validEmailList(data.cc)
    ) {
        alert("Please check the To and CC email addresses.");
        return;
    }

    drafts.unshift({

        ...data,

        subject: dateText(data.subject),

        body: dateText(data.body),

        to: data.to.join(", "),

        cc: uniqueEmails([
            ...DEFAULT_CC,
            ...data.cc
        ]).join(", "),

        id: Date.now()

    });

    persistDrafts();

    renderDrafts();

    closeModal();

    notify("Draft saved on this device.");
}

/* ==========================================
   DRAFT LIST
========================================== */

function renderDrafts() {

    const element = $("draftList");

    if (!element) return;

    if (!drafts.length) {

        element.innerHTML = `
            <div class="template-card">
                No saved drafts yet.
                Open a template and choose "Save draft".
            </div>
        `;

        return;
    }

    element.innerHTML = drafts.map((draft, index) => `

        <div class="draft-row">

            <div>

                <b>${escapeHtml(draft.title)}</b>

                <p>
                    ${escapeHtml(draft.subject)}
                    ·
                    ${escapeHtml(draft.date)}
                </p>

                <small>
                    ${escapeHtml(draft.to || "No recipient")}
                </small>

            </div>

            <button
                class="primary-button"
                data-draft="${index}">
                Open in Gmail ↗
            </button>

        </div>

    `).join("");
}

/* ==========================================
   BACKUP TRACKER
========================================== */

function backupKey() {

    return BACKUP_KEY + "_" + iso(backupDate);
}

function getChecks() {

    return loadJSON(backupKey(), {});
}

function renderBackups() {

    const checks = getChecks();

    $("backupRows").innerHTML = sheetNames.map(
        (name, index) => {

            const fullName =
                `${name} — ${fmt(backupDate)}`;

            return `

                <tr>

                    <td>
                        ${escapeHtml(fullName)}

                        <span class="sheet-sub">
                            Sheet ${String(index + 1).padStart(2, "0")}
                        </span>
                    </td>

                    <td>

                        <button
                            class="copy-button"
                            data-copy="${escapeHtml(fullName)}">
                            ▢ Copy name
                        </button>

                    </td>

                    <td>

                        <label class="status-check">

                            <input
                                type="checkbox"
                                data-check="${index}"
                                ${checks[index] ? "checked" : ""}>

                            ${checks[index] ? "Done" : "Not taken"}

                        </label>

                    </td>

                </tr>

            `;
        }
    ).join("");

    const count = Object.values(checks)
        .filter(Boolean)
        .length;

    $("backupProgress").textContent =
        `${count} / 20 done`;
}

/* ==========================================
   BACKUP DATE SELECTION
========================================== */

function setBackupDate(mode, date) {

    backupMode = mode;

    backupDate = date;

    document.querySelectorAll("[data-backup-mode]")
        .forEach(button => {

            button.classList.toggle(
                "selected",
                button.dataset.backupMode === mode
            );

        });

    renderBackups();
}

/* ==========================================
   PAGE NAVIGATION
========================================== */

function showPage(page) {

    ["templates", "drafts", "backups"].forEach(name => {

        const element = $(name + "Page");

        if (element) {
            element.classList.toggle(
                "hidden",
                name !== page
            );
        }

    });

    document.querySelectorAll(".nav-item")
        .forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.page === page
            );

        });

    if (page === "drafts") {
        renderDrafts();
    }

    if (page === "backups") {
        renderBackups();
    }
}

/* ==========================================
   MAIN CLICK EVENTS
========================================== */

document.addEventListener("click", event => {

    const page = event.target.closest("[data-page]");

    if (page) {

        event.preventDefault();

        showPage(page.dataset.page);
    }

    /* Preview template */

    const preview = event.target.closest("[data-preview]");

    if (preview) {
        openTemplate(+preview.dataset.preview);
    }

    /* Edit template */

    const edit = event.target.closest("[data-edit]");

    if (edit) {

        openTemplate(+edit.dataset.edit);

        notify("Edit your template and save changes.");
    }

    /* Compose template */

    const composeButton =
        event.target.closest("[data-compose]");

    if (composeButton) {
        composeTemplate(+composeButton.dataset.compose);
    }

    /* Copy sheet name */

    const copy = event.target.closest("[data-copy]");

    if (copy) {

        const text = copy.dataset.copy;

        if (navigator.clipboard?.writeText) {

            navigator.clipboard.writeText(text)
                .then(() => notify("Sheet name copied."))
                .catch(() => notify("Please copy the sheet name manually."));

        } else {

            notify("Clipboard is not supported in this browser.");

        }
    }

    /* Open saved draft in Gmail */

    const draftButton = event.target.closest("[data-draft]");

    if (draftButton) {

        const draft = drafts[+draftButton.dataset.draft];

        if (!draft) return;

        openGmailDraft({

            to: splitEmails(draft.to || ""),

            cc: splitEmails(draft.cc || ""),

            subject: draft.subject,

            body: draft.body

        });
    }

});

/* ==========================================
   BACKUP CHECKBOX EVENTS
========================================== */

document.addEventListener("change", event => {

    if (event.target.matches("[data-check]")) {

        const checks = getChecks();

        checks[event.target.dataset.check] =
            event.target.checked;

        localStorage.setItem(
            backupKey(),
            JSON.stringify(checks)
        );

        renderBackups();
    }

});

/* ==========================================
   TODAY / TOMORROW DATE BUTTONS
========================================== */

document.querySelectorAll("[data-date-mode]")
    .forEach(button => {

        button.addEventListener("click", () => {

            const date = new Date();

            if (button.dataset.dateMode === "tomorrow") {
                date.setDate(date.getDate() + 1);
            }

            selectedDate = date;

            document.querySelectorAll("[data-date-mode]")
                .forEach(item => {

                    item.classList.toggle(
                        "selected",
                        item === button
                    );

                });

            $("customDate").value = iso(selectedDate);

            updateDateLabels();

            renderTemplates(
                $("searchTemplates").value
            );

        });

    });

/* ==========================================
   CUSTOM EMAIL DATE
========================================== */

$("customDate").addEventListener("change", event => {

    if (!event.target.value) return;

    selectedDate = new Date(
        event.target.value + "T12:00:00"
    );

    document.querySelectorAll("[data-date-mode]")
        .forEach(button => button.classList.remove("selected"));

    updateDateLabels();

    renderTemplates(
        $("searchTemplates").value
    );

});

/* ==========================================
   TODAY / TOMORROW BACKUP BUTTONS
========================================== */

document.querySelectorAll("[data-backup-mode]")
    .forEach(button => {

        button.addEventListener("click", () => {

            const date = new Date();

            if (button.dataset.backupMode === "tomorrow") {
                date.setDate(date.getDate() + 1);
            }

            $("backupCustomDate").value = iso(date);

            setBackupDate(
                button.dataset.backupMode,
                date
            );

        });

    });

/* ==========================================
   CUSTOM BACKUP DATE
========================================== */

$("backupCustomDate").addEventListener("change", event => {

    if (event.target.value) {

        setBackupDate(
            "custom",
            new Date(event.target.value + "T12:00:00")
        );

    }

});

/* ==========================================
   UNCHECK ALL BACKUPS
========================================== */

$("uncheckAll").addEventListener("click", () => {

    localStorage.setItem(
        backupKey(),
        JSON.stringify({})
    );

    renderBackups();

    notify("All backup checks cleared.");

});

/* ==========================================
   SEARCH TEMPLATES
========================================== */

$("searchTemplates").addEventListener("input", event => {

    renderTemplates(event.target.value);

});

/* ==========================================
   MODAL EVENTS
========================================== */

$("closeModal").addEventListener("click", closeModal);

$("previewModal").addEventListener("click", event => {

    if (event.target === $("previewModal")) {
        closeModal();
    }

});

/* ==========================================
   SAVE / COMPOSE BUTTONS
========================================== */

$("saveDraft").addEventListener("click", saveDraft);

$("saveTemplate").addEventListener("click", saveTemplate);

$("composeMail").addEventListener("click", compose);

/* ==========================================
   CLOSE PREVIEW BANNER
========================================== */

$("closeBanner").addEventListener("click", () => {

    $("previewBanner").remove();

});

/* ==========================================
   INITIAL PAGE LOAD
========================================== */

$("customDate").value = iso(selectedDate);

$("backupCustomDate").value = iso(backupDate);

updateDateLabels();

renderTemplates();

renderBackups();

renderDrafts();

/* ==========================================
   SCRIPT READY
========================================== */

console.log("Lakshman Personal Workspace loaded successfully.");
