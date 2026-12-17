const root = document.documentElement;
const themeButton = document.getElementById("theme-toggle");
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
let savedTheme = null;
try {
    savedTheme = localStorage.getItem("orbit-theme");
} catch {}

function applyTheme(theme) {
    const dark = theme === "dark";
    root.dataset.theme = dark ? "dark" : "light";
    themeButton.setAttribute("aria-pressed", String(dark));
    themeButton.textContent = dark ? "☀️ Гэрэлтэй горим" : "🌙 Харанхуй горим";
}

applyTheme(savedTheme || "dark");

themeButton.addEventListener("click", () => {
    savedTheme = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(savedTheme);
    try {
        localStorage.setItem("orbit-theme", savedTheme);
    } catch {}
});

systemTheme.addEventListener("change", event => {
    if (!savedTheme) applyTheme(event.matches ? "dark" : "light");
});

document.querySelectorAll(".flip-stage").forEach(button => {
    const inner = document.getElementById(button.getAttribute("aria-controls"));
    const front = inner.querySelector(".card-front");
    const back = inner.querySelector(".card-back");

    function flip() {
        const flipped = inner.classList.toggle("is-flipped");
        button.setAttribute("aria-pressed", String(flipped));
        front.setAttribute("aria-hidden", String(flipped));
        back.setAttribute("aria-hidden", String(!flipped));
        if (flipped) {
            button.setAttribute("aria-describedby", back.id);
        } else {
            button.removeAttribute("aria-describedby");
        }
    }

    button.addEventListener("click", flip);
    button.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            flip();
        }
    });
});

const categoryButtons = document.querySelectorAll(".category-button");
const galleryCards = document.querySelectorAll(".gallery .card");
const galleryCount = document.getElementById("gallery-count");
const searchInput = document.getElementById("gallery-search");
const emptyState = document.getElementById("empty-state");
let activeCategory = "all";

function filterGallery() {
    const query = searchInput.value.trim().toLowerCase();
    let count = 0;
    galleryCards.forEach(card => {
        const matchesCategory = activeCategory === "all" || card.dataset.category === activeCategory;
        const matchesQuery = card.dataset.search.toLowerCase().includes(query);
        const show = matchesCategory && matchesQuery;
        card.hidden = !show;
        if (show) {
            card.style.setProperty("--i", count);
            count++;
        }
    });
    galleryCount.textContent = count + " зураг";
    emptyState.hidden = count !== 0;
}

searchInput.addEventListener("input", filterGallery);

categoryButtons.forEach(button => {
    const item = button.closest(".category-item");
    button.addEventListener("click", () => {
        activeCategory = button.dataset.category;
        categoryButtons.forEach(other => {
            other.setAttribute("aria-pressed", String(other === button));
        });
        filterGallery();
    });
    item.addEventListener("mouseenter", () => item.classList.remove("dismissed"));
    item.addEventListener("focusin", () => item.classList.remove("dismissed"));
    item.addEventListener("keydown", event => {
        if (event.key === "Escape") item.classList.add("dismissed");
    });
});
