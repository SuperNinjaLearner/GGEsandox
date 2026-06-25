(function () {
  "use strict";

  const body = document.body;
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.querySelector("#site-nav");
  const navLinks = Array.from(document.querySelectorAll(".site-nav__link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const contactTabs = Array.from(document.querySelectorAll("[data-contact-tab]"));
  const contactForms = Array.from(document.querySelectorAll("[data-form-panel]"));
  const contactTriggers = Array.from(document.querySelectorAll("[data-open-contact]"));

  function closeMobileNav() {
    body.classList.remove("nav-open");
    if (navToggle) {
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open navigation menu");
    }
  }

  function openContactTab(tabName) {
    if (!tabName) {
      return;
    }

    contactTabs.forEach((button) => {
      const isActive = button.dataset.contactTab === tabName;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-selected", String(isActive));
    });

    contactForms.forEach((form) => {
      form.classList.toggle("is-active", form.dataset.formPanel === tabName);
    });
  }

  function scrollToTarget(targetId) {
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function normalizePageHref(href) {
    if (!href || href.startsWith("#")) {
      return href;
    }

    const link = document.createElement("a");
    link.href = href;
    return link.pathname.split("/").pop() || "index.html";
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = body.classList.toggle("nav-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const hash = link.getAttribute("href");
      if (!hash || hash === "#") {
        return;
      }

      const target = document.querySelector(hash);
      if (!target) {
        return;
      }

      event.preventDefault();
      closeMobileNav();
      scrollToTarget(hash);
    });
  });

  contactTabs.forEach((button) => {
    button.addEventListener("click", () => {
      openContactTab(button.dataset.contactTab);
    });
  });

  contactTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openContactTab(trigger.dataset.openContact);
    });
  });

  const initialContactType = new URLSearchParams(window.location.search).get("type");
  if (initialContactType === "seller" || initialContactType === "buyer") {
    openContactTab(initialContactType);
  }

  document.querySelectorAll(".faq-item").forEach((item) => {
    const question = item.querySelector(".faq-item__question");
    const answer = item.querySelector(".faq-item__answer");

    if (!question || !answer) {
      return;
    }

    question.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");

      document.querySelectorAll(".faq-item.is-open").forEach((openItem) => {
        const openQuestion = openItem.querySelector(".faq-item__question");
        const openAnswer = openItem.querySelector(".faq-item__answer");
        openItem.classList.remove("is-open");
        if (openQuestion) {
          openQuestion.setAttribute("aria-expanded", "false");
        }
        if (openAnswer) {
          openAnswer.style.maxHeight = "0px";
        }
      });

      if (!isOpen) {
        item.classList.add("is-open");
        question.setAttribute("aria-expanded", "true");
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });

  const revealItems = Array.from(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  function setActiveNavLink(sectionId) {
    const sectionPageMap = {
      home: "index.html",
      about: "about.html",
      contact: "contact.html"
    };
    const targetPage = sectionPageMap[sectionId] || null;

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      const normalizedHref = normalizePageHref(href);
      const isActive = href === `#${sectionId}` || (targetPage && normalizedHref === targetPage);
      link.classList.toggle("is-active", isActive);
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveNavLink(entry.target.id);
        }
      });
    }, {
      rootMargin: "-35% 0px -55% 0px",
      threshold: 0
    });

    sections.forEach((section) => navObserver.observe(section));
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const href = link.getAttribute("href");
      if (href && href.startsWith("#")) {
        setActiveNavLink(href.replace("#", ""));
      }
    });
  });

  document.querySelectorAll(".contact-form").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const message = form.querySelector(".form-message");
      if (message) {
        message.textContent = "Thanks. This frontend form is ready to connect to WordPress when you are.";
      }
      form.reset();
    });
  });
})();
