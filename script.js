const toast = document.getElementById("toast");
const toastText = document.getElementById("toastText");
const yearEl = document.getElementById("year");
yearEl.textContent = new Date().getFullYear();

function showToast(message) {
    toastText.textContent = message;
    toast.classList.add("toast--show");
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => toast.classList.remove("toast--show"), 1400);
}

async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
        showToast("คัดลอกลิงก์ Discord แล้ว");
    } catch {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.top = "-9999px";
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        try {
            document.execCommand("copy");
            showToast("คัดลอกลิงก์ Discord แล้ว");
        } catch {
            showToast("คัดลอกไม่สำเร็จ — ลองคัดลอกจากหน้าเว็บ");
        } finally {
            document.body.removeChild(ta);
        }
    }
}

function bindCopyButton(id) {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.addEventListener("click", () => {
        const text = btn.getAttribute("data-copy") || "";
        if (text) copyToClipboard(text);
    });
}

bindCopyButton("copyDiscord");
bindCopyButton("copyDiscord2");
bindCopyButton("copyDiscord3");

// Smooth scroll + active nav
const navLinks = document.querySelectorAll("[data-nav]");
const sections = ["home", "services", "why", "contact"].map(id => document.getElementById(id));

function setActiveNav(hash) {
    navLinks.forEach(a => a.classList.toggle("navItem--active", a.getAttribute("href") === hash));
}

navLinks.forEach(a => {
    a.addEventListener("click", (e) => {
        const href = a.getAttribute("href");
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        setActiveNav(href);
        history.replaceState(null, "", href);
    });
});

window.addEventListener("scroll", () => {
    const y = window.scrollY + 120;
    let current = "#home";
    for (const sec of sections) {
        if (!sec) continue;
        const top = sec.offsetTop;
        if (y >= top) current = "#" + sec.id;
    }
    setActiveNav(current);
});

// Service search filter
const input = document.getElementById("serviceSearch");
const rowsWrap = document.getElementById("serviceRows");
const rows = rowsWrap ? Array.from(rowsWrap.querySelectorAll(".row")) : [];

function filterRows(q) {
    const query = (q || "").trim().toLowerCase();
    if (!query) {
        rows.forEach(r => (r.style.display = ""));
        return;
    }
    rows.forEach(r => {
        const text = (r.getAttribute("data-text") || "").toLowerCase();
        r.style.display = text.includes(query) ? "" : "none";
    });
}

if (input) {
    input.addEventListener("input", () => filterRows(input.value));

    // Ctrl/⌘+K focus
    window.addEventListener("keydown", (e) => {
        const isMac = navigator.platform.toLowerCase().includes("mac");
        const combo = (isMac && e.metaKey && e.key.toLowerCase() === "k") || (!isMac && e.ctrlKey && e.key.toLowerCase() === "k");
        if (combo) {
            e.preventDefault();
            input.focus();
        }
    });
}
