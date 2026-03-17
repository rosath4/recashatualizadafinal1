// Ano automático no rodapé
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Menu mobile
const navToggle = document.querySelector(".nav__toggle");
const nav = document.querySelector(".nav");

if (navToggle && nav) {
  nav.classList.remove("nav--open");

  navToggle.addEventListener("click", () => {
    nav.classList.toggle("nav--open");
    document.body.classList.toggle("menu-open");
  });

  nav.addEventListener("click", (event) => {
    if (event.target.tagName === "A") {
      nav.classList.remove("nav--open");
      document.body.classList.remove("menu-open");
    }
  });
}

// Scroll suave
document.querySelectorAll("[data-scroll-to]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.getAttribute("data-scroll-to");
    if (!target) return;

    const el = document.querySelector(target);
    if (!el) return;

    const headerOffset = 72;
    const elementPosition = el.getBoundingClientRect().top + window.scrollY;
    const offsetPosition = elementPosition - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });
  });
});

// FAQ accordion
const faqItems = document.querySelectorAll(".faq__item");

faqItems.forEach((item) => {
  const question = item.querySelector(".faq__question");

  if (question) {
    question.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");

      faqItems.forEach((it) => it.classList.remove("is-open"));

      if (!isOpen) {
        item.classList.add("is-open");
      }
    });
  }
});

/* ================================
   CONTADOR ANIMADO – HERO CARD
================================ */

const counters = document.querySelectorAll(".hero-card__stat-number");

const animateCounter = (counter) => {
  const target = Number(counter.getAttribute("data-target"));
  let current = 0;
  const increment = target / 60;

  const update = () => {
    current += increment;

    if (current < target) {
      const value = Math.ceil(current);

      if (target === 100 || target === 40) {
        counter.textContent = value + "%";
      } else if (target === 20) {
        counter.textContent = value + " dias";
      } else {
        counter.textContent = value;
      }

      requestAnimationFrame(update);
    } else {
      if (target === 100 || target === 40) {
        counter.textContent = target + "%";
      } else if (target === 20) {
        counter.textContent = target + " dias";
      } else {
        counter.textContent = target;
      }
    }
  };

  update();
};

// Observer para ativar quando aparecer na tela
const observer = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

// Aplicar em todos os números
counters.forEach((counter) => observer.observe(counter));
// Animação botão WhatsApp
const whatsappBtn = document.querySelector(".btn-whatsapp");

if (whatsappBtn) {
  const observerBtn = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          whatsappBtn.classList.add("show");
        }
      });
    },
    { threshold: 0.5 }
  );

  observerBtn.observe(whatsappBtn);
}


