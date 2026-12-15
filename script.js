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
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function showToast(messageKey) {
    toast.textContent = labels[messageKey] || messageKey;
    toast.classList.add("show");
    window.clearTimeout(showToast.timeout);
    showToast.timeout = window.setTimeout(() => toast.classList.remove("show"), 2600);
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

menuButton.addEventListener("click", () => sidebar.classList.add("open"));
sidebarClose.addEventListener("click", () => sidebar.classList.remove("open"));
document.getElementById("notificationButton").addEventListener("click", () => showView("notifications"));

document.querySelectorAll(".alert-banner button").forEach((button) => {
    button.addEventListener("click", () => button.closest(".alert-banner").remove());
});

document.querySelectorAll(".dose-row button").forEach((button) => {
    button.addEventListener("click", () => {
        button.textContent = "✓";
        button.style.borderColor = "#167d74";
        button.style.background = "#167d74";
        button.style.color = "#fff";
        showToast("Medication marked as administered.");
    });
});

document.getElementById("startSession").addEventListener("click", () => {
    showToast("Gyro Glove session setup opened.");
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

languageSelect.addEventListener("change", () => loadLanguage(languageSelect.value));

const savedLanguage = (() => {
    try { return localStorage.getItem("mabuchi-language") || "en"; }
    catch { return "en"; }
})();

loadLanguage(savedLanguage);
