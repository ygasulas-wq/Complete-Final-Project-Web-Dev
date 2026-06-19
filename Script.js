// ===== Smooth scroll (safe version) =====
document.querySelectorAll('nav a[href^="#"]').forEach(link => {
  link.addEventListener("click", e => {
    const targetId = link.getAttribute("href");
    const target = document.querySelector(targetId);
    if (!target) return; // avoid crash kung walay matching section
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// ===== Scroll reveal (staggered, uses IntersectionObserver — mas efficient) =====
const revealEls = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
      revealObserver.unobserve(entry.target); // run once ra
    }
  });
}, { threshold: 0.15 });

revealEls.forEach((el, index) => {
  el.style.transitionDelay = `${index * 0.05}s`;
  revealObserver.observe(el);
});

// ===== Active nav link highlight while scrolling =====
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll("nav a[href^='#']");

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute("id");
      navLinks.forEach(link => {
        link.classList.toggle("active-link", link.getAttribute("href") === `#${id}`);
      });
    }
  });
}, { rootMargin: "-40% 0px -55% 0px" });

sections.forEach(section => navObserver.observe(section));

// ===== Typing effect =====
const text = "BSIT Student | UI/UX Designer | Future Developer";
const typingEl = document.querySelector(".typing");
let i = 0;

function type() {
  if (i < text.length) {
    typingEl.innerHTML += text.charAt(i);
    i++;
    setTimeout(type, 60);
  }
}

if (typingEl) type();