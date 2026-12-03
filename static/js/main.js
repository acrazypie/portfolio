/* ─── NAV: scroll state ──────────────────────────────────── */
const nav = document.getElementById("nav");

window.addEventListener(
    "scroll",
    () => {
        nav.classList.toggle("scrolled", window.scrollY > 20);
    },
    { passive: true },
);

/* ─── NAV: mobile burger ─────────────────────────────────── */
const burger = document.getElementById("burger");
const drawer = document.getElementById("drawer");

if (burger && drawer) {
    burger.addEventListener("click", () => {
        const isOpen = drawer.classList.toggle("open");
        burger.classList.toggle("open", isOpen);
        document.body.style.overflow = isOpen ? "hidden" : "";
    });
}

function closeDrawer() {
    if (drawer) drawer.classList.remove("open");
    if (burger) burger.classList.remove("open");
    document.body.style.overflow = "";
}

/* ─── THEME TOGGLE ──────────────────────────────────────── */
function initializeTheme() {
    const savedTheme = localStorage.getItem("theme") || "dark";
    document.documentElement.setAttribute("data-theme", savedTheme);
}

function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
}

function toggleTheme(event) {
    const currentTheme =
        document.documentElement.getAttribute("data-theme") || "dark";
    const newTheme = currentTheme === "dark" ? "light" : "dark";

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!document.startViewTransition || reduceMotion) {
        applyTheme(newTheme);
        return;
    }

    // Expand a circle from the click point (or the button's centre for
    // keyboard activation) until it covers the whole viewport.
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX || rect.left + rect.width / 2;
    const y = event.clientY || rect.top + rect.height / 2;
    const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
    );

    const transition = document.startViewTransition(() => applyTheme(newTheme));
    transition.ready
        .then(() => {
            document.documentElement.animate(
                {
                    clipPath: [
                        `circle(0px at ${x}px ${y}px)`,
                        `circle(${radius}px at ${x}px ${y}px)`,
                    ],
                },
                {
                    duration: 600,
                    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                    pseudoElement: "::view-transition-new(root)",
                },
            );
        })
        // A rapid second click skips the running transition; that's fine.
        .catch(() => {});
}

/* ─── MOBILE LANGUAGE SELECTOR ─────────────────────────────── */
function initializeMobileLang() {
    const langToggleMobile = document.getElementById("lang-toggle-mobile");
    const langMenuMobile = document.getElementById("lang-menu-mobile");
    if (!langToggleMobile || !langMenuMobile) return;

    const currentLang = localStorage.getItem("lang") || "en";
    langToggleMobile.querySelector(".drawer-lang-current").textContent =
        currentLang.toUpperCase();

    langToggleMobile.addEventListener("click", (e) => {
        e.stopPropagation();
        langMenuMobile.classList.toggle("show");
    });

    document.addEventListener("click", (e) => {
        if (
            !langMenuMobile.contains(e.target) &&
            !langToggleMobile.contains(e.target)
        ) {
            langMenuMobile.classList.remove("show");
        }
    });

    langMenuMobile.querySelectorAll("li").forEach((item) => {
        item.addEventListener("click", () => {
            const lang = item.dataset.lang;
            localStorage.setItem("lang", lang);
            langToggleMobile.querySelector(".drawer-lang-current").textContent =
                lang.toUpperCase();
            if (window.applyLanguage) {
                window.applyLanguage(lang);
            } else if (typeof applyLanguage === "function") {
                applyLanguage(lang);
            } else {
                document.documentElement.setAttribute("lang", lang);
                fetch(`/lang/${lang}.json`)
                    .then((r) => r.json())
                    .then((t) => {
                        document
                            .querySelectorAll("[data-i18n]")
                            .forEach((el) => {
                                const key = el.getAttribute("data-i18n");
                                if (t[key]) el.innerHTML = t[key];
                            });
                    });
            }
            langMenuMobile.classList.remove("show");
            closeDrawer();
        });
    });
}

/* ─── INITIALIZE ──────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
    initializeTheme();

    const themeToggleDesktop = document.getElementById("theme-toggle");
    const themeToggleMobile = document.getElementById("theme-toggle-mobile");
    if (themeToggleDesktop) {
        themeToggleDesktop.addEventListener("click", toggleTheme);
    }
    if (themeToggleMobile) {
        themeToggleMobile.addEventListener("click", toggleTheme);
    }

    initializeMobileLang();
});

/* ─── SMOOTH SCROLL ──────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
        const href = a.getAttribute("href");
        if (href === "#") return;
        e.preventDefault();
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    });
});

/* ─── SCROLL REVEAL ──────────────────────────────────────── */
const io = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("in");
                io.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.08,
        rootMargin: "0px 0px -40px 0px",
    },
);

document.querySelectorAll(".r, .r-group").forEach((el) => io.observe(el));