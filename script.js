/* ═══════════════════════════════════════════
   APEX MALL — script.js
   Arabic RTL — No smooth scroll
═══════════════════════════════════════════ */

/* ════════════════════════════════
   SMOOTH SCROLL (nav links)
════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const href = link.getAttribute("href");
    if (href === "#") return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const navHeight = document.getElementById("nav").offsetHeight;
    const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
    window.scrollTo({ top, behavior: "smooth" });
  });
});

/* ════════════════════════════════
   NAV — SCROLL EFFECT
════════════════════════════════ */
window.addEventListener("scroll", () => {
  const nav = document.getElementById("nav");
  if (window.scrollY > 60) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});

/* ════════════════════════════════
   MOBILE MENU
════════════════════════════════ */
document.getElementById("nav-burger").addEventListener("click", () => {
  document.getElementById("mobile-menu").classList.add("open");
});

document.getElementById("mobile-close").addEventListener("click", () => {
  document.getElementById("mobile-menu").classList.remove("open");
});

function closeMobileMenu() {
  document.getElementById("mobile-menu").classList.remove("open");
}

/* ════════════════════════════════
   SCROLL REVEAL (Intersection Observer)
════════════════════════════════ */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 },
);

document
  .querySelectorAll(".reveal")
  .forEach((el) => revealObserver.observe(el));

/* ════════════════════════════════
   ACTIVE NAV LINK ON SCROLL
════════════════════════════════ */
window.addEventListener("scroll", () => {
  let current = "";
  document.querySelectorAll("section[id]").forEach((section) => {
    if (window.scrollY >= section.offsetTop - 200) {
      current = section.getAttribute("id");
    }
  });
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

/* ════════════════════════════════
   CONTACT FORM
════════════════════════════════ */
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const fm = document.getElementById("form-msg");
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    fm.className = "";
    fm.style.display = "none";

    if (!name || !email || !message) {
      fm.textContent = "يرجى ملء جميع الحقول المطلوبة.";
      fm.className = "error";
      fm.style.display = "block";
      return;
    }

    if (!emailRe.test(email)) {
      fm.textContent = "يرجى إدخال بريد إلكتروني صحيح.";
      fm.className = "error";
      fm.style.display = "block";
      return;
    }

    fm.textContent = "شكراً لتواصلك — سنرد عليك قريباً.";
    fm.className = "success";
    fm.style.display = "block";

    setTimeout(() => {
      contactForm.reset();
      fm.className = "";
      fm.textContent = "";
      fm.style.display = "none";
    }, 4000);
  });
}

/* ════════════════════════════════
   WELCOME LOG
════════════════════════════════ */
console.log(
  "%c أبيكس مول — APEX Mall ",
  "background:#c9a84c;color:#0a0a0a;font-size:18px;padding:10px;font-weight:bold;",
);
