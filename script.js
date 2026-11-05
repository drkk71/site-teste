/*
  Moldar Centro Estético — configuração centralizada
  Use apenas números, com código do país e DDD.
*/
const business = {
  whatsappNumber: "553598452225",
  instagramUrl: "https://www.instagram.com/moldar_centroestetico/",
  mapsUrl: "https://www.google.com/maps/@-21.0909555,-45.0861834,838a,75y,15.75h,88.33t/data=!3m7!1e1!3m5!1sXnjsgWotchP3iTxNCMzUtQ!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D1.667179718406885%26panoid%3DXnjsgWotchP3iTxNCMzUtQ%26yaw%3D15.745637030271922!7i16384!8i8192?entry=ttu&g_ep=EgoyMDI2MTEwMi4wIKXMDSoASAFQAw%3D%3D",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=-21.0909555,-45.0861834",
  whatsappMessages: {
    booking: "Olá! Vim pelo site da Moldar e quero conhecer os horários disponíveis.",
    massagens: "Olá! Vim pelo site da Moldar e quero saber sobre massagens.",
    gabriella: "Olá! Vim pelo site da Moldar e quero saber sobre harmonização facial.",
    laser: "Olá! Vim pelo site da Moldar e quero saber sobre procedimentos a laser.",
    harmonizacao: "Olá! Vim pelo site da Moldar e quero saber sobre harmonização facial.",
    estetica: "Olá! Vim pelo site da Moldar e quero saber sobre estética feminina.",
    outros: "Olá! Vim pelo site da Moldar e quero conhecer outros cuidados.",
    questions: "Olá! Vim pelo site da Moldar e tenho uma dúvida."
  }
};

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (selector, context = document) => context.querySelector(selector);
const $$ = (selector, context = document) => [...context.querySelectorAll(selector)];

function whatsappUrl(messageKey = "booking") {
  if (!business.whatsappNumber) return "";
  const message = business.whatsappMessages[messageKey] || business.whatsappMessages.booking;
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("is-visible"), 4500);
}

function setupWhatsApp() {
  $$(".js-whatsapp").forEach((link) => {
    if (link.dataset.whatsappBound === "true") return;
    link.dataset.whatsappBound = "true";
    const messageKey = link.dataset.message || "booking";
    const url = whatsappUrl(messageKey);
    if (url) {
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      return;
    }
    link.href = "#contato";
  });
}

function setupMaps() {
  $$(".js-maps").forEach((link) => {
    const target = link.dataset.mapAction === "route" ? business.directionsUrl : business.mapsUrl;
    if (!target) return;
    link.href = target;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });
}

function setupMenu() {
  const toggle = $(".menu-toggle");
  const nav = $("#mainNav");
  if (!toggle || !nav) return;
  const closeMenu = () => {
    toggle.classList.remove("is-active");
    toggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  };
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.classList.toggle("is-active", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("menu-open", isOpen);
  });
  $$("a", nav).forEach((link) => link.addEventListener("click", closeMenu));
  window.addEventListener("resize", () => { if (window.innerWidth > 720) closeMenu(); });
}

function setupHeader() {
  const header = $(".site-header");
  const update = () => header?.classList.toggle("is-scrolled", window.scrollY > 24);
  update();
  window.addEventListener("scroll", update, { passive: true });
}

function setupReveals() {
  const revealItems = $$(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: .14, rootMargin: "0px 0px -8% 0px" });
  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min((index % 4) * 65, 195)}ms`;
    observer.observe(item);
  });
}

function setupScrollJourney() {
  const dot = $("#scrollDot");
  const progress = $("#scrollProgress");
  const timelineProgress = $(".timeline__track span");
  if (!dot || !progress || reduceMotion) return;
  let ticking = false;
  const update = () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pageProgress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    const bounded = Math.min(1, Math.max(0, pageProgress));
    dot.style.top = `${bounded * 100}%`;
    progress.style.height = `${bounded * 100}%`;
    if (timelineProgress) timelineProgress.style.width = `${Math.min(1, Math.max(0, (window.scrollY - 3100) / 720)) * 100}%`;
    ticking = false;
  };
  const requestUpdate = () => { if (!ticking) { window.requestAnimationFrame(update); ticking = true; } };
  update();
  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
}

function setupParallax() {
  if (reduceMotion || window.innerWidth < 721) return;
  const items = $$(".parallax img");
  let ticking = false;
  const update = () => {
    const viewport = window.innerHeight;
    items.forEach((image) => {
      const box = image.closest(".parallax")?.getBoundingClientRect();
      if (!box || box.bottom < 0 || box.top > viewport) return;
      const offset = (box.top - viewport / 2) * -.06;
      image.style.transform = `translateY(${offset}px) scale(1.05)`;
    });
    ticking = false;
  };
  window.addEventListener("scroll", () => { if (!ticking) { window.requestAnimationFrame(update); ticking = true; } }, { passive: true });
  update();
}

function setupTreatments() {
  const details = {
    massagens: { eyebrow: "Seu momento de relaxar", title: "Massagens", text: "Entre a correria do dia a dia e os compromissos da rotina, permita-se fazer uma pausa. Nossas massagens são um convite para desacelerar e dedicar um tempo ao seu bem-estar.", cta: "Conhecer massagens" },
    laser: { eyebrow: "Tecnologia a favor do seu cuidado", title: "Procedimentos a laser", text: "Conheça os procedimentos a laser disponíveis na Moldar, suas indicações e os cuidados envolvidos. Nossa equipe poderá orientar você sobre as opções oferecidas.", cta: "Conhecer procedimentos" },
    harmonizacao: { eyebrow: "Beleza com indicação individual", title: "Harmonização facial", text: "Converse com a Gabriella Monteiro sobre botox e ácido hialurônico. A indicação é feita após uma avaliação individual, de acordo com seus objetivos e características.", cta: "Tirar dúvidas sobre harmonização" },
    estetica: { eyebrow: "Mais cuidado para a sua beleza", title: "Estética feminina", text: "Cada mulher tem suas preferências e sua própria maneira de se sentir bonita. Conheça cuidados estéticos para quem deseja dedicar mais atenção à beleza e ao autocuidado.", cta: "Conhecer cuidados estéticos" },
    outros: { eyebrow: "Seu autocuidado pode ir além", title: "Outros cuidados", text: "Quer conhecer outras opções de atendimento? Converse com a Moldar e descubra quais serviços estão disponíveis.", cta: "Ver outras opções" }
  };
  const detail = $("#treatmentDetail");
  if (!detail) return;
  const markup = (data, treatment) => `<p class="eyebrow">${data.eyebrow}</p><h3>${data.title}</h3><p>${data.text}</p><a class="arrow-link arrow-link--light js-whatsapp" href="#contato" data-message="${treatment}">${data.cta} <span aria-hidden="true">↗</span></a>`;
  const getDetail = (button) => {
    const key = (button?.dataset?.treatment || "").trim();
    return details[key] || ((button?.textContent || "").toLowerCase().includes("harmonização") ? details.harmonizacao : null);
  };
  const syncInlineDetails = (activeButton) => {
    $$(".treatment-entry").forEach((entry) => {
      const item = $(".treatment-item", entry);
      const inline = $(".treatment-inline", entry);
      const active = item === activeButton;
      entry.classList.toggle("is-active", active);
      if (!inline) return;
      inline.hidden = !active;
      const data = getDetail(item);
      inline.innerHTML = active && data ? markup(data, item.dataset.treatment) : "";
    });
  };
  const renderDetail = (button) => {
    const data = getDetail(button);
    if (!data) return;
    detail.innerHTML = markup(data, button.dataset.treatment);
    setupWhatsApp();
  };
  const initial = $(".treatment-item.is-active");
  if (initial && details[initial.dataset.treatment]) {
    renderDetail(initial);
    syncInlineDetails(initial);
  }
  $$(".treatment-item").forEach((button) => {
    button.addEventListener("click", () => {
      const data = getDetail(button);
      if (!data) return;
      $$(".treatment-item").forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-expanded", String(active));
      });
      syncInlineDetails(button);
      detail.classList.remove("is-visible");
      window.setTimeout(() => {
        renderDetail(button);
        detail.classList.add("is-visible");
      }, reduceMotion ? 0 : 180);
    });
  });
}

function setupAccordion() {
  $$("[data-accordion] button").forEach((button) => {
    button.addEventListener("click", () => {
      const answer = document.getElementById(button.getAttribute("aria-controls"));
      const wasOpen = button.getAttribute("aria-expanded") === "true";
      $$("[data-accordion] button").forEach((other) => {
        other.setAttribute("aria-expanded", "false");
        const otherAnswer = document.getElementById(other.getAttribute("aria-controls"));
        if (otherAnswer) otherAnswer.hidden = true;
      });
      if (!wasOpen && answer) {
        button.setAttribute("aria-expanded", "true");
        answer.hidden = false;
      }
    });
  });
}

function setupMagneticButtons() {
  if (reduceMotion || window.innerWidth < 900) return;
  $$(".magnetic").forEach((button) => {
    button.addEventListener("pointermove", (event) => {
      const rect = button.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) * .08;
      const y = (event.clientY - rect.top - rect.height / 2) * .08;
      button.style.transform = `translate(${x}px, ${y}px)`;
    });
    button.addEventListener("pointerleave", () => { button.style.transform = ""; });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupWhatsApp();
  setupMaps();
  setupMenu();
  setupHeader();
  setupReveals();
  setupScrollJourney();
  setupParallax();
  setupTreatments();
  setupAccordion();
  setupMagneticButtons();
  $("#currentYear").textContent = String(new Date().getFullYear());
});

