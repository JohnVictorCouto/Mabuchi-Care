const navItems = document.querySelectorAll(".nav-item");
const views = document.querySelectorAll(".view");
const sidebar = document.getElementById("sidebar");
const menuButton = document.getElementById("menuButton");
const sidebarClose = document.getElementById("sidebarClose");
const toast = document.getElementById("toast");
const languageSelect = document.getElementById("languageSelect");

let labels = {};
let ariaLabels = {};
const originalTextNodes = new WeakMap();

function showView(viewId) {
    views.forEach((view) => view.classList.toggle("active", view.id === `view-${viewId}`));
    navItems.forEach((item) => item.classList.toggle("active", item.dataset.view === viewId));
    sidebar.classList.remove("open");
    document.body.classList.remove("sidebar-open");
    menuButton.setAttribute("aria-expanded", "false");
    const activeItem = [...navItems].find((item) => item.dataset.view === viewId);
    if (activeItem) document.title = `${activeItem.textContent.trim()} · Mabuchi Care`;
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function showToast(messageKey) {
    toast.textContent = labels[messageKey] || messageKey;
    toast.classList.add("show");
    window.clearTimeout(showToast.timeout);
    showToast.timeout = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

const contentModal = document.getElementById("contentModal");
const contentModalTitle = document.getElementById("contentModalTitle");
const contentModalKicker = document.getElementById("contentModalKicker");
const contentModalBody = document.getElementById("contentModalBody");

function openContentModal(title, kicker, html) {
    contentModalTitle.textContent = title;
    contentModalKicker.textContent = kicker;
    contentModalBody.innerHTML = html;
    contentModal.classList.add("open");
    contentModal.setAttribute("aria-hidden", "false");
    applyLanguage(document.documentElement.lang === "ja" ? "ja" : "en");
}

function closeContentModal() {
    contentModal.classList.remove("open");
    contentModal.setAttribute("aria-hidden", "true");
}

function applyAriaLabels(language) {
    document.querySelectorAll("[aria-label]").forEach((element) => {
        const value = element.getAttribute("aria-label");
        const original = element.dataset.originalAriaLabel || value;
        element.dataset.originalAriaLabel = original;
        element.setAttribute("aria-label", language === "ja" ? (ariaLabels[original] || original) : original);
    });
}

function applyLanguage(language) {
    document.documentElement.lang = language;
    languageSelect.value = language;
    if (typeof authLanguageSelect !== "undefined") authLanguageSelect.value = language;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;

    while ((node = walker.nextNode())) {
        if (!originalTextNodes.has(node)) originalTextNodes.set(node, node.textContent);
        const original = originalTextNodes.get(node);
        const trimmed = original.trim();
        if (!trimmed) continue;

        const translated = language === "en" ? null : labels[trimmed];
        node.textContent = translated ? original.replace(trimmed, translated) : original;
    }

    document.querySelectorAll("[placeholder]").forEach((element) => {
        const original = element.dataset.originalPlaceholder || element.getAttribute("placeholder");
        element.dataset.originalPlaceholder = original;
        element.setAttribute("placeholder", language === "ja" ? (labels[original] || original) : original);
    });

    applyAriaLabels(language);
    try { localStorage.setItem("mabuchi-language", language); } catch {}
}

async function loadLanguage(language) {
    try {
        const response = await fetch(`bundles/${language}.json`);
        if (!response.ok) throw new Error(`Unable to load ${language} bundle`);
        const bundle = await response.json();
        labels = bundle.labels || {};
        ariaLabels = bundle.ariaLabels || {};
        applyLanguage(language);
    } catch (error) {
        console.error(error);
        labels = {};
        applyLanguage("en");
    }
}

navItems.forEach((item) => item.addEventListener("click", () => showView(item.dataset.view)));

document.querySelectorAll("[data-view-link]").forEach((button) => {
    button.addEventListener("click", () => showView(button.dataset.viewLink));
});

menuButton.addEventListener("click", () => {
    const open = sidebar.classList.toggle("open");
    document.body.classList.toggle("sidebar-open", open);
    menuButton.setAttribute("aria-expanded", String(open));
});
sidebarClose.addEventListener("click", () => {
    sidebar.classList.remove("open");
    document.body.classList.remove("sidebar-open");
    menuButton.setAttribute("aria-expanded", "false");
});
document.getElementById("notificationButton").addEventListener("click", () => showView("notifications"));

document.querySelectorAll(".alert-banner button").forEach((button) => {
    button.addEventListener("click", () => button.closest(".alert-banner").remove());
});

document.querySelectorAll(".dose-row button").forEach((button) => {
    button.addEventListener("click", () => {
        button.textContent = "✓";
        button.disabled = true;
        button.setAttribute("aria-label", "Medication administered");
        button.classList.add("administered");
        showToast("Medication marked as administered.");
    });
});

const sessionModal = document.getElementById("sessionModal");
const openSessionModal = () => {
    sessionModal.classList.add("open");
    sessionModal.setAttribute("aria-hidden", "false");
    document.getElementById("sessionName").focus();
};
const closeSessionModal = () => {
    sessionModal.classList.remove("open");
    sessionModal.setAttribute("aria-hidden", "true");
};

document.getElementById("startSession").addEventListener("click", openSessionModal);
document.getElementById("closeSessionModal").addEventListener("click", closeSessionModal);
document.getElementById("cancelSessionModal").addEventListener("click", closeSessionModal);
document.getElementById("closeContentModal").addEventListener("click", closeContentModal);
sessionModal.addEventListener("click", (event) => {
    if (event.target === sessionModal) closeSessionModal();
});
contentModal.addEventListener("click", (event) => {
    if (event.target === contentModal) closeContentModal();
    if (event.target.id === "pauseSession") {
        event.target.textContent = event.target.textContent === "Resume" ? "Pause" : "Resume";
        showToast(event.target.textContent === "Resume" ? "Session paused." : "Session resumed.");
    }
    if (event.target.id === "finishSession") {
        closeContentModal();
        showToast("Session completed and added to history.");
    }
    const patientOption = event.target.closest(".patient-option");
    if (patientOption) {
        const name = patientOption.dataset.patient;
        const initials = name.split(" ").map((part) => part[0]).join("").slice(0, 2);
        document.querySelector(".patient-switcher strong").textContent = name;
        document.querySelector(".top-avatar").textContent = initials;
        document.querySelector(".patient-card-name");
        closeContentModal();
        showToast(`${name} selected.`);
    }
    if (event.target.id === "newPatient") {
        openContentModal("Add patient", "Patient directory", `
            <form class="form-grid" id="newPatientForm">
                <label><span>Full name</span><input required value=""></label>
                <label><span>Date of birth</span><input type="date" required></label>
                <label><span>Patient ID</span><input value="MC-001"></label>
                <label><span>Primary caregiver</span><input value="Emily Carter"></label>
                <div class="modal-actions" style="grid-column:1/-1"><button class="secondary-button" type="button" id="cancelNewPatient">Cancel</button><button class="primary-button" type="submit">Create patient</button></div>
            </form>
        `);
    }
    if (event.target.id === "cancelNewPatient") closeContentModal();
});
document.getElementById("sessionForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("sessionName").value;
    closeSessionModal();
    openContentModal("Session in progress", "Gyro Glove", `
        <div class="session-progress">
            <div class="session-live-ring"><strong>00:18</strong><span>elapsed</span></div>
            <div class="device-summary">
                <div class="device-status"><span></span> Stabilizing</div>
                <div><span>Amplitude</span><strong>2.1°</strong></div>
                <div><span>Frequency</span><strong>4.6 Hz</strong></div>
            </div>
            <p class="note">${name || "Glove session"} is running in prototype mode.</p>
            <div class="modal-actions"><button class="secondary-button" type="button" id="pauseSession">Pause</button><button class="primary-button" type="button" id="finishSession">Finish session</button></div>
        </div>
    `);
});

["saveProfile", "saveMedical", "savePrivacy"].forEach((id) => {
    document.getElementById(id).addEventListener("click", () => {
        showToast("Changes saved successfully.");
    });
});

document.getElementById("copyAssessment").addEventListener("click", async () => {
    const result = languageSelect.value === "ja"
        ? "日常生活動作評価\n食事：自立\n筆記：困難\nコップを持つ：自立\n食器を使う：困難\n着替え：介助が必要\n身の回り：自立"
        : "Daily Living Assessment\nEating: Independent\nWriting: Difficulty\nHolding a cup: Independent\nUsing cutlery: Difficulty\nDressing: Needs assistance\nPersonal hygiene: Independent";

    try {
        await navigator.clipboard.writeText(result);
        showToast("Assessment copied to clipboard.");
    } catch {
        showToast("Assessment ready to copy.");
    }
});

document.getElementById("exportReport").addEventListener("click", () => {
    showToast("PDF report generation started.");
});

document.getElementById("markRead").addEventListener("click", () => {
    document.querySelectorAll(".notification-row").forEach((row) => row.classList.remove("unread"));
    document.querySelectorAll(".notification-row b").forEach((badge) => {
        badge.style.background = "#edf2f0";
        badge.style.color = "#6d7976";
    });
    document.querySelector(".nav-badge").textContent = "0";
    showToast("All notifications marked as read.");
});

document.querySelectorAll(".period-tabs button").forEach((button) => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".period-tabs button").forEach((tab) => tab.classList.remove("active"));
        button.classList.add("active");
    });
});

document.querySelectorAll(".daily-checklist input").forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
        const items = document.querySelectorAll(".daily-checklist input");
        const completed = [...items].filter((item) => item.checked).length;
        document.querySelectorAll(".daily-checklist label").forEach((label) => {
            label.classList.toggle("completed", label.querySelector("input").checked);
        });
        if (completed === items.length) showToast("Daily care checklist completed.");
    });
});

document.querySelectorAll(".hoehn-stage input").forEach((stage) => {
    stage.addEventListener("change", () => {
        document.querySelectorAll(".hoehn-stage").forEach((card) => {
            card.setAttribute("aria-checked", String(card.querySelector("input").checked));
        });
        stage.closest(".hoehn-yahr-grid").setAttribute("aria-valuetext", `Stage ${stage.value}`);
    });
});

document.querySelectorAll(".patient-switcher").forEach((button) => {
    button.addEventListener("click", () => openContentModal("Switch patient", "Patient directory", `
        <div class="patient-directory">
            <label class="directory-search"><span>Search patients</span><input id="patientSearch" type="search" placeholder="Name or patient ID"></label>
            <div class="patient-options">
                <button type="button" class="patient-option active" data-patient="Michael Reed"><span>MR</span><div><strong>Michael Reed</strong><small>MC-001284 · 68 years</small></div><b>Selected</b></button>
                <button type="button" class="patient-option" data-patient="Sophia Lee"><span>SL</span><div><strong>Sophia Lee</strong><small>MC-001311 · 74 years</small></div><b>Open</b></button>
                <button type="button" class="patient-option" data-patient="James Wilson"><span>JW</span><div><strong>James Wilson</strong><small>MC-001389 · 61 years</small></div><b>Open</b></button>
            </div>
            <button class="secondary-button full-width" type="button" id="newPatient">+ Add patient</button>
        </div>
    `));
});

document.querySelectorAll(".primary-button, .secondary-button, .report-row button").forEach((button) => {
    const text = button.textContent.trim();
    if (text === "+ Add medication") button.addEventListener("click", () => openContentModal("Add medication", "Prescribed treatments", `
        <form class="form-grid" id="medicationForm">
            <label><span>Medication name</span><input required value="Levodopa"></label>
            <label><span>Dosage</span><input required value="100 mg"></label>
            <label><span>Frequency</span><select><option>Once per day</option><option selected>3 times per day</option><option>As needed</option></select></label>
            <label><span>First dose</span><input type="time" value="13:00"></label>
            <label class="full"><span>Administration notes</span><textarea placeholder="Observation or special instruction"></textarea></label>
            <div class="modal-actions" style="grid-column:1/-1"><button class="secondary-button" type="button" data-close-modal>Cancel</button><button class="primary-button" type="submit">Save medication</button></div>
        </form>
    `));
    if (text === "+ Add caregiver") button.addEventListener("click", () => openContentModal("Invite caregiver", "Family access", `
        <form class="form-grid" id="caregiverForm">
            <label><span>Full name</span><input required placeholder="Name"></label>
            <label><span>Email</span><input type="email" required placeholder="caregiver@email.com"></label>
            <label><span>Relationship</span><input value="Daughter"></label>
            <label><span>Access level</span><select><option>Caregiver</option><option>Read-only family</option><option>Clinical professional</option></select></label>
            <div class="modal-actions" style="grid-column:1/-1"><button class="secondary-button" type="button" data-close-modal>Cancel</button><button class="primary-button" type="submit">Send invitation</button></div>
        </form>
    `));
    if (text === "Download") button.addEventListener("click", () => openReportPreview(button));
});

const commandPalette = document.getElementById("commandPalette");
const globalSearch = document.getElementById("globalSearch");
const commandResults = document.getElementById("commandResults");
const searchItems = [
    { title: "Dashboard", subtitle: "Overview and wellbeing", view: "dashboard", icon: "01" },
    { title: "Patient Profile", subtitle: "Personal information", view: "profile", icon: "02" },
    { title: "Medical Profile", subtitle: "Conditions and symptoms", view: "medical", icon: "03" },
    { title: "Medications", subtitle: "Levodopa, Losartan", view: "medications", icon: "04" },
    { title: "Tremor Monitoring", subtitle: "Gyro Glove measurements", view: "monitoring", icon: "05" },
    { title: "Daily Activities", subtitle: "Independence assessment", view: "activities", icon: "06" },
    { title: "Family & Caregivers", subtitle: "Permissions and access", view: "family", icon: "07" },
    { title: "Health Reports", subtitle: "December health summary", view: "reports", icon: "08" },
    { title: "Notifications", subtitle: "Medication and device alerts", view: "notifications", icon: "09" }
];

function renderSearchResults(query = "") {
    const normalized = query.toLowerCase().trim();
    const matches = searchItems.filter((item) => `${item.title} ${item.subtitle}`.toLowerCase().includes(normalized));
    commandResults.innerHTML = matches.length ? matches.map((item) => `
        <button type="button" class="command-result" data-search-view="${item.view}">
            <span class="command-result-icon">${item.icon}</span>
            <div><strong>${item.title}</strong><span>${item.subtitle}</span></div>
            <b>Open</b>
        </button>
    `).join("") : `<div class="empty-search">No results found. Try a patient, medication or report name.</div>`;
}

function openCommandPalette() {
    renderSearchResults();
    commandPalette.classList.add("open");
    commandPalette.setAttribute("aria-hidden", "false");
    globalSearch.value = "";
    window.setTimeout(() => globalSearch.focus(), 50);
}

function closeCommandPalette() {
    commandPalette.classList.remove("open");
    commandPalette.setAttribute("aria-hidden", "true");
}

document.getElementById("searchButton").addEventListener("click", openCommandPalette);
globalSearch.addEventListener("input", () => renderSearchResults(globalSearch.value));
commandPalette.addEventListener("click", (event) => {
    if (event.target === commandPalette) closeCommandPalette();
    const result = event.target.closest("[data-search-view]");
    if (result) {
        closeCommandPalette();
        showView(result.dataset.searchView);
    }
});

document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openCommandPalette();
        return;
    }
    if (event.key === "Escape") {
        closeSessionModal();
        closeContentModal();
        closeCommandPalette();
        sidebar.classList.remove("open");
        document.body.classList.remove("sidebar-open");
        menuButton.setAttribute("aria-expanded", "false");
    }
});

contentModal.addEventListener("submit", (event) => {
    event.preventDefault();
    const formId = event.target.id;
    if (formId === "newPatientForm") showToast("Patient created in the prototype.");
    if (formId === "medicationForm") showToast("Medication added to the prototype.");
    if (formId === "caregiverForm") showToast("Caregiver invitation prepared.");
    if (formId === "careEventForm") showToast("Care observation saved.");
    if (formId === "resetPasswordForm") showToast("Password reset link prepared.");
    closeContentModal();
});

contentModal.addEventListener("input", (event) => {
    if (event.target.id !== "patientSearch") return;
    const query = event.target.value.toLowerCase();
    document.querySelectorAll(".patient-option").forEach((option) => {
        option.hidden = !option.textContent.toLowerCase().includes(query);
    });
});

contentModal.addEventListener("click", (event) => {
    if (event.target.closest("[data-close-modal]")) closeContentModal();
    if (event.target.id === "shareReport") {
        closeContentModal();
        showToast("Secure report link prepared.");
    }
    if (event.target.id === "printReport") {
        closeContentModal();
        showToast("PDF report preview prepared.");
    }
});

function openReportPreview(button) {
    const title = button.closest(".report-row")?.querySelector("h2")?.textContent || "December health summary";
    openContentModal("Report preview", "Health Reports", `
        <div class="report-preview">
            <div class="preview-header"><div><b>MABUCHI CARE</b><span>Observational health summary</span></div><strong>CONFIDENTIAL</strong></div>
            <h3>${title}</h3>
            <div class="preview-grid">
                <div><span>Glove usage</span><strong>42 min</strong></div>
                <div><span>Estimated reduction</span><strong>38%</strong></div>
                <div><span>Independence</span><strong>82%</strong></div>
            </div>
            <div class="preview-note">This report summarizes prototype observations and must not be interpreted as an automatic diagnosis.</div>
            <label class="check-row"><input type="checkbox" checked><span>Include tremor observations</span></label>
            <label class="check-row"><input type="checkbox" checked><span>Include daily activity assessment</span></label>
            <label class="check-row"><input type="checkbox"><span>Include private caregiver notes</span></label>
            <div class="modal-actions">
                <button class="secondary-button" type="button" data-close-modal>Cancel</button>
                <button class="secondary-button" type="button" id="shareReport">Share securely</button>
                <button class="primary-button" type="button" id="printReport">Export PDF</button>
            </div>
        </div>
    `);
}

const preferenceMap = [
    ["darkModeToggle", "theme-dark"],
    ["largeTextToggle", "theme-large"],
    ["motionToggle", "theme-reduced-motion"],
    ["contrastToggle", "theme-high-contrast"]
];

preferenceMap.forEach(([id, className]) => {
    const control = document.getElementById(id);
    if (!control) return;
    const saved = (() => {
        try { return localStorage.getItem(`mabuchi-${id}`) === "true"; } catch { return false; }
    })();
    control.checked = saved;
    document.body.classList.toggle(className, saved);
    control.addEventListener("change", () => {
        document.body.classList.toggle(className, control.checked);
        try { localStorage.setItem(`mabuchi-${id}`, String(control.checked)); } catch {}
        showToast("Interface preference updated.");
    });
});

const onboarding = document.getElementById("onboarding");
const onboardingSteps = [
    ["Welcome to Mabuchi Care", "Follow the patient overview, record observations and review authorized family information in one place."],
    ["Prepare each glove session", "Check the device, confirm the patient is comfortable and complete the safety check."],
    ["Review before sharing", "Use the report preview to verify observations and consent before export or sharing."]
];
let onboardingIndex = 0;

function closeOnboarding() {
    onboarding.classList.add("hidden");
    try { localStorage.setItem("mabuchi-onboarding-seen", "true"); } catch {}
}

document.getElementById("closeOnboarding").addEventListener("click", closeOnboarding);
document.getElementById("skipOnboarding").addEventListener("click", closeOnboarding);
document.getElementById("nextOnboarding").addEventListener("click", () => {
    onboardingIndex = (onboardingIndex + 1) % onboardingSteps.length;
    const [title, description] = onboardingSteps[onboardingIndex];
    onboarding.querySelector(".onboarding-step").textContent = `0${onboardingIndex + 1} / 03`;
    onboarding.querySelector("h2").textContent = title;
    onboarding.querySelector("p").textContent = description;
    if (onboardingIndex === onboardingSteps.length - 1) document.getElementById("nextOnboarding").textContent = "Got it";
    if (onboardingIndex === 0) document.getElementById("nextOnboarding").textContent = "Next";
});

try {
    if (localStorage.getItem("mabuchi-onboarding-seen") === "true") onboarding.classList.add("hidden");
} catch {}

document.getElementById("addCareEvent").addEventListener("click", () => openContentModal("Record care observation", "Timeline", `
    <form class="form-grid" id="careEventForm">
        <label><span>Event type</span><select><option>Observation</option><option>Fall incident</option><option>Sleep</option><option>Medication note</option><option>Stress</option></select></label>
        <label><span>Recorded at</span><input type="datetime-local" value="2026-12-15T13:25"></label>
        <label class="full"><span>Observation</span><textarea required placeholder="Describe the observation"></textarea></label>
        <label class="full check-row"><input type="checkbox"><span>Share this observation with authorized caregivers</span></label>
        <div class="modal-actions" style="grid-column:1/-1"><button class="secondary-button" type="button" data-close-modal>Cancel</button><button class="primary-button" type="submit">Save observation</button></div>
    </form>
`));

document.getElementById("exportReport").addEventListener("click", () => openReportPreview(document.querySelector(".report-row")));

const reviewConsent = document.getElementById("reviewConsent");
if (reviewConsent) {
    reviewConsent.addEventListener("click", () => openContentModal("Consent history", "Privacy and security", `
        <div class="consent-timeline">
            <div class="consent-event"><b>✓</b><div><strong>Family access accepted</strong><p>10 Dec 2026 · Emily Carter</p></div></div>
            <div class="consent-event"><b>✓</b><div><strong>Data processing accepted</strong><p>10 Dec 2026 · Michael Reed</p></div></div>
            <div class="consent-event"><b>✓</b><div><strong>Clinical sharing enabled</strong><p>08 Dec 2026 · Authorized professional</p></div></div>
            <div class="consent-event revoke"><b>−</b><div><strong>No previous access revoked</strong><p>Audit log is clear</p></div></div>
        </div>
        <div class="modal-actions"><button class="secondary-button" type="button" data-close-modal>Close</button><button class="primary-button" type="button" id="revokeAll">Review access</button></div>
    `));
}

contentModal.addEventListener("click", (event) => {
    if (event.target.id === "revokeAll") {
        closeContentModal();
        showToast("Access review opened.");
    }
});

document.querySelectorAll(".notification-row").forEach((row) => {
    row.style.cursor = "pointer";
    row.setAttribute("tabindex", "0");
    const openNotification = () => {
        row.classList.remove("unread");
        openContentModal(row.querySelector("strong").textContent, "Notification", `
            <div class="notification-detail">
                <p>${row.querySelector("p").textContent}</p>
                <div class="consent-event"><b>i</b><div><strong>${row.querySelector("span").textContent}</strong><p>Notification marked as read</p></div></div>
            </div>
            <div class="modal-actions"><button class="secondary-button" type="button" data-close-modal>Close</button><button class="primary-button" type="button" data-close-modal>Done</button></div>
        `);
    };
    row.addEventListener("click", openNotification);
    row.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") openNotification();
    });
});

languageSelect.addEventListener("change", () => loadLanguage(languageSelect.value));

const savedLanguage = (() => {
    try { return localStorage.getItem("mabuchi-language") || "en"; }
    catch { return "en"; }
})();

loadLanguage(savedLanguage);

const authScreen = document.getElementById("authScreen");
const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const authLanguageSelect = document.getElementById("authLanguageSelect");

function setAuthMode(mode) {
    const isLogin = mode === "login";
    loginTab.classList.toggle("active", isLogin);
    registerTab.classList.toggle("active", !isLogin);
    loginTab.setAttribute("aria-selected", String(isLogin));
    registerTab.setAttribute("aria-selected", String(!isLogin));
    loginForm.classList.toggle("active", isLogin);
    registerForm.classList.toggle("active", !isLogin);
}

loginTab.addEventListener("click", () => setAuthMode("login"));
registerTab.addEventListener("click", () => setAuthMode("register"));

function enterApplication(message) {
    authScreen.classList.add("hidden");
    try { localStorage.setItem("mabuchi-session", "active"); } catch {}
    showToast(message);
}

loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    enterApplication("Welcome back, Emily.");
});
registerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    enterApplication("Account created successfully.");
});
document.querySelectorAll(".password-toggle").forEach((button) => {
    button.addEventListener("click", () => {
        const input = button.previousElementSibling;
        const isPassword = input.type === "password";
        input.type = isPassword ? "text" : "password";
        button.textContent = isPassword ? "Hide" : "Show";
        button.setAttribute("aria-label", isPassword ? "Hide password" : "Show password");
    });
});
document.getElementById("forgotPassword").addEventListener("click", () => {
    openContentModal("Reset password", "Account security", `
        <form class="form-grid" id="resetPasswordForm">
            <label class="full"><span>Email address</span><input type="email" required value="emily.carter@email.com"></label>
            <div class="modal-actions" style="grid-column:1/-1"><button class="secondary-button" type="button" data-close-modal>Cancel</button><button class="primary-button" type="submit">Send reset link</button></div>
        </form>
    `);
});

authLanguageSelect.value = savedLanguage;
authLanguageSelect.addEventListener("change", () => {
    languageSelect.value = authLanguageSelect.value;
    applyAuthLanguage(authLanguageSelect.value);
    loadLanguage(authLanguageSelect.value);
});
languageSelect.addEventListener("change", () => {
    authLanguageSelect.value = languageSelect.value;
    applyAuthLanguage(languageSelect.value);
});

document.getElementById("caregiverMenu").addEventListener("click", () => openContentModal("Caregiver menu", "Account", `
    <div class="account-menu">
        <button type="button"><strong>Profile</strong><span>Emily Carter</span></button>
        <button type="button"><strong>Preferences</strong><span>Language and accessibility</span></button>
        <button type="button" id="logoutButton" class="logout-option"><strong>Sign out</strong><span>Return to the login screen</span></button>
    </div>
`));

contentModal.addEventListener("click", (event) => {
    if (event.target.closest("#logoutButton")) {
        closeContentModal();
        try { localStorage.removeItem("mabuchi-session"); } catch {}
        authScreen.classList.remove("hidden");
        setAuthMode("login");
        showToast("Signed out successfully.");
    }
    if (event.target.closest("#resetPasswordForm")) {
        closeContentModal();
        showToast("Password reset link prepared.");
    }
});

try {
    localStorage.removeItem("mabuchi-session");
} catch {}

const authTranslations = {
    ja: {
        "Sign in": "ログイン",
        "Create account": "アカウント作成",
        "Welcome back": "おかえりなさい",
        "Sign in to Mabuchi Care": "Mabuchi Careにログイン",
        "Email address": "メールアドレス",
        "Password": "パスワード",
        "Remember me": "ログイン情報を保存",
        "Forgot password?": "パスワードをお忘れですか？",
        "or continue with": "または次で続行",
        "Continue with demo account": "デモアカウントで続行",
        "New account": "新規アカウント",
        "Create your profile": "プロフィールを作成",
        "First name": "名",
        "Last name": "姓",
        "Account type": "アカウント種類",
        "Caregiver": "介助者",
        "Patient": "患者",
        "Clinical professional": "医療専門家",
        "I agree to the privacy and data processing terms.": "プライバシーとデータ処理規約に同意します。",
        "Observe. Support.": "観察。",
        "Care with confidence.": "自信を持ってケア。",
        "Integrated care": "統合ケア",
        "A centralized visual workspace for patient observations, glove sessions and authorized family support.": "患者の観察、手袋セッション、承認された家族サポートを一元管理するビジュアルワークスペース。"
    }
};

function applyAuthLanguage(language) {
    if (language === "en") {
        authScreen.querySelectorAll("[data-auth-original]").forEach((element) => {
            element.textContent = element.dataset.authOriginal;
        });
        return;
    }
    authScreen.querySelectorAll("*").forEach((element) => {
        if (element.children.length || !element.textContent?.trim()) return;
        const text = element.textContent.trim();
        if (!element.dataset.authOriginal) element.dataset.authOriginal = text;
        const translated = authTranslations.ja[text];
        if (translated) element.textContent = translated;
    });
}

applyAuthLanguage(savedLanguage);
