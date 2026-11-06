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
    booking: "Olá! Vim pelo site da Moldar e quero falar com a equipe.",
    header: "Olá! Vim pelo site da Moldar. Quero conhecer os serviços e saber como posso agendar.",
    hero: "Olá! Vim pelo site da Moldar. Quero entender qual atendimento combina com o que procuro.",
    prices: "Olá! Vim pelo site da Moldar. Quero consultar horários disponíveis e valores dos serviços.",
    contact: "Olá! Vim pelo site da Moldar. Quero consultar horários e valores para agendar um atendimento.",
    phone: "Olá! Vim pelo site da Moldar. Encontrei este número no site e gostaria de falar com a equipe.",
    footer: "Olá! Vim pelo site e quero falar com a equipe da Moldar sobre um atendimento.",
    floating: "Olá! Vim pelo site da Moldar. Pode me ajudar a escolher um atendimento?",
    massagens: "Olá! Vim pelo site da Moldar. Quero saber mais sobre as opções de massagens, valores e horários.",
    gabriella: "Olá! Vim pelo site da Moldar. Gostaria de saber sobre harmonização facial com Gabriella Monteiro.",
    laser: "Olá! Vim pelo site da Moldar. Quero conhecer os procedimentos a laser disponíveis, valores e cuidados.",
    harmonizacao: "Olá! Vim pelo site da Moldar. Quero saber quais opções de harmonização facial estão disponíveis, incluindo Botox e ácido hialurônico.",
    estetica: "Olá! Vim pelo site da Moldar. Quero conhecer os cuidados de estética feminina disponíveis e consultar valores.",
    outros: "Olá! Vim pelo site da Moldar e quero conhecer outros cuidados disponíveis.",
    questions: "Olá! Vim pelo site da Moldar e estou com uma dúvida sobre os serviços. Podem me ajudar?"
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
  const syncInert = () => { nav.inert = window.innerWidth <= 720 && !nav.classList.contains("is-open"); };
  const closeMenu = () => {
    toggle.classList.remove("is-active");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menu");
    nav.classList.remove("is-open");
    document.body.classList.remove("menu-open");
    syncInert();
  };
  syncInert();
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.classList.toggle("is-active", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
    document.body.classList.toggle("menu-open", isOpen);
    syncInert();
  });
  $$("a", nav).forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !nav.classList.contains("is-open")) return;
    closeMenu();
    toggle.focus();
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 720) closeMenu();
    else syncInert();
  });
}

function setupHeader() {
  const header = $(".site-header");
  const hero = $(".hero");
  const update = () => {
    const headerThreshold = window.innerWidth <= 720 && hero ? hero.offsetHeight - 100 : 24;
    header?.classList.toggle("is-scrolled", window.scrollY > headerThreshold);
    document.body.classList.toggle("hero-in-view", !!hero && window.scrollY < hero.offsetHeight - window.innerHeight / 3);
  };
  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
}

function setupReveals() {
  const revealItems = $$(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }
  document.documentElement.classList.add("motion-ready");
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: .01, rootMargin: "0px 0px 100px 0px" });
  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${(index % 3) * 35}ms`;
    observer.observe(item);
  });
  let ticking = false;
  const revealPassedItems = () => {
    const limit = window.innerHeight + 100;
    revealItems.forEach((item) => {
      if (item.classList.contains("is-visible")) return;
      if (item.getBoundingClientRect().top > limit) return;
      item.classList.add("is-visible");
      observer.unobserve(item);
    });
    ticking = false;
  };
  const scheduleRevealCheck = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(revealPassedItems);
  };
  window.addEventListener("scroll", scheduleRevealCheck, { passive: true });
  window.addEventListener("resize", scheduleRevealCheck);
  scheduleRevealCheck();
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
    massagens: { image: "assets/massoterapia-sem-texto.jpg", width: 760, height: 962, alt: "Massagem nas costas, imagem ilustrativa", text: "Uma pausa para relaxar e cuidar do corpo.", cta: "Perguntar sobre massagens" },
    laser: { image: "https://images.unsplash.com/photo-1700760933574-9f0f4ea9aa3b?auto=format&fit=crop&w=1000&h=760&q=78", width: 1000, height: 760, alt: "Procedimento a laser, imagem ilustrativa", text: "Conheça as opções disponíveis e os cuidados indicados para você.", cta: "Perguntar sobre laser" },
    harmonizacao: { image: "https://images.unsplash.com/photo-1761819921052-2c34973e012c?auto=format&fit=crop&w=1000&h=760&q=78", width: 1000, height: 760, alt: "Procedimento facial, imagem ilustrativa", text: "Botox e ácido hialurônico com indicação após avaliação individual.", cta: "Falar sobre harmonização" },
    estetica: { image: "https://images.unsplash.com/photo-1731355771317-b2ab72c79124?auto=format&fit=crop&w=1000&h=760&q=78", width: 1000, height: 760, alt: "Cuidado estético facial, imagem ilustrativa", text: "Descubra os cuidados estéticos disponíveis na Moldar.", cta: "Conhecer cuidados" }
  };
  const detail = $("#treatmentDetail");
  if (!detail) return;
  const markup = (data, treatment) => `<div class="treatment-visual"><img src="${data.image}" alt="${data.alt}" width="${data.width}" height="${data.height}" loading="lazy" decoding="async" /></div><div class="treatment-detail__copy"><p>${data.text}</p><a class="arrow-link arrow-link--light js-whatsapp" href="#contato" data-message="${treatment}">${data.cta}</a></div>`;
  const getDetail = (button) => details[button?.dataset?.treatment];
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
    setupWhatsApp();
  };
  const renderDetail = (button) => {
    const data = getDetail(button);
    if (!data) return;
    detail.innerHTML = markup(data, button.dataset.treatment);
    setupWhatsApp();
  };
  const keepMobileSelectionVisible = (button) => {
    if (window.innerWidth > 720) return;
    window.requestAnimationFrame(() => {
      const top = button.getBoundingClientRect().top;
      const safeTop = ($(".site-header")?.getBoundingClientRect().height || 0) + 12;
      if (top < safeTop || top > window.innerHeight * .34) {
        window.scrollTo({ top: window.scrollY + top - safeTop, behavior: reduceMotion ? "auto" : "smooth" });
      }
    });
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
      const selected = window.innerWidth <= 720 && button.classList.contains("is-active") ? null : button;
      $$(".treatment-item").forEach((item) => {
        const active = item === selected;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-expanded", String(active));
      });
      syncInlineDetails(selected);
      if (!selected) return;
      renderDetail(button);
      keepMobileSelectionVisible(button);
      if (!reduceMotion && typeof detail.animate === "function") {
        detail.animate([{ opacity: .55, transform: "translateY(12px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 420, easing: "cubic-bezier(.22, 1, .36, 1)" });
      }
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
        if (!reduceMotion && typeof answer.animate === "function") {
          answer.animate([{ opacity: 0, transform: "translateY(-5px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 260, easing: "ease-out" });
        }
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

function setupFloatingWhatsApp() {
  const button = $(".whatsapp-fab");
  const main = $("main");
  if (!button || !main) return;
  const contentSelectors = [
    ".hero__content > *", ".treatment-item", ".treatment-inline:not([hidden])", ".treatments-footer > *",
    ".team-card__meta > *", ".faq-aside", ".faq-item h3", ".faq-answer:not([hidden])",
    ".contact-copy > *", ".contact-card__row", ".location-facade", ".location-address",
    ".location-actions > *", ".location-map", ".footer-top > *", ".footer-bottom > *"
  ].join(",");
  let frame = 0;
  const update = () => {
    frame = 0;
    const box = button.getBoundingClientRect();
    const obscuresContent = $$(contentSelectors).some((element) => {
      if (element.hidden) return false;
      const style = window.getComputedStyle(element);
      if (style.display === "none" || style.visibility === "hidden") return false;
      const content = element.getBoundingClientRect();
      if (!content.width || !content.height || content.bottom <= 0 || content.top >= window.innerHeight) return false;
      return box.left < content.right && box.right > content.left && box.top < content.bottom && box.bottom > content.top;
    });
    button.classList.toggle("is-obscured", obscuresContent);
  };
  const scheduleUpdate = () => {
    if (!frame) frame = window.requestAnimationFrame(update);
  };
  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  new MutationObserver(scheduleUpdate).observe(main, { attributes: true, childList: true, subtree: true, attributeFilter: ["class", "hidden"] });
  update();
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
  setupFloatingWhatsApp();
  $("#currentYear").textContent = String(new Date().getFullYear());
});
