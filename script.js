// ---------- Light / Dark theme ----------
const root = document.documentElement;
const toggle = document.getElementById("themeToggle");
const SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>';

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  toggle.innerHTML = theme === "dark" ? SUN : MOON;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "dark" ? "#14130f" : "#f8f1e6");
}
let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
applyTheme(saved === "dark" ? "dark" : "light");
toggle.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) {}
});

// ---------- Reveal on scroll ----------
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in");
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
document.querySelectorAll(".reveal, .side-l, .side-r").forEach((el) => io.observe(el));

// ---------- Scroll progress ----------
const progress = document.getElementById("progress");
let ticking = false;
function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = "scaleX(" + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ")";
  ticking = false;
}
window.addEventListener("scroll", () => {
  if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
}, { passive: true });
window.addEventListener("resize", onScroll);
onScroll();

// ---------- Contact form (opens the visitor's email app) ----------
const MY_EMAIL = "tanvibro@outlook.com";
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const subject = encodeURIComponent("Message from " + name + " (portfolio)");
  const body = encodeURIComponent(message + "\n\n— " + name + " (" + email + ")");
  window.location.href = "mailto:" + MY_EMAIL + "?subject=" + subject + "&body=" + body;
});

// ---------- Footer year ----------
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ---------- Feature video: plays by itself (muted) while it is on screen, pauses when it is not ----------
const promoVideo = document.getElementById("promoVideo");
if (promoVideo && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { const p = promoVideo.play(); if (p && p.catch) p.catch(() => {}); }
      else promoVideo.pause();
    });
  }, { threshold: 0.4 }).observe(promoVideo);
}

// ---------- Logo / name: go to the top of the home page and refresh it ----------
const brandLink = document.getElementById("brandLink");
if (brandLink) {
  brandLink.addEventListener("click", (e) => {
    e.preventDefault();
    try { sessionStorage.setItem("goTop", "1"); } catch (err) {}
    history.replaceState(null, "", location.pathname + location.search);
    location.reload();
  });
}
try {
  if (sessionStorage.getItem("goTop")) {
    sessionStorage.removeItem("goTop");
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    window.addEventListener("load", () => window.scrollTo(0, 0));
  }
} catch (err) {}
