// Rooted resistance — lively animations, parallax, 3D tilt, scroll reveals & form feedback
document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Mobile navigation toggle
  const toggleBtn = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  if (toggleBtn && nav) {
    toggleBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggleBtn.setAttribute("aria-expanded", String(open));
    });
  }

  // 2. Home Hero interactive mouse parallax (landscape + botanical leaves)
  const hero = document.querySelector(".hero");
  const heroPhoto = document.querySelector(".hero-photo");
  const heroLeaves = document.querySelector(".hero-leaves");
  if (hero && !prefersReducedMotion) {
    hero.addEventListener("mousemove", (e) => {
      const rect = hero.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      if (heroPhoto) {
        heroPhoto.style.transform = `scale(1.05) translate(${nx * -14}px, ${ny * -10}px)`;
      }
      if (heroLeaves) {
        heroLeaves.style.marginLeft = `${nx * 10}px`;
      }
    });

    hero.addEventListener("mouseleave", () => {
      if (heroPhoto) heroPhoto.style.transform = "scale(1.02)";
      if (heroLeaves) heroLeaves.style.marginLeft = "0px";
    });
  }

  // 3. Interactive cursor spotlight glow on dark green cards (Vision, Pillar detail & Contact info)
  document.querySelectorAll(".vision-card, .contact-info-card, .pillar-detail-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
    });
  });

  // 4. Tactile 3D micro-tilt on Goal cards & Mission pillar pills
  if (!prefersReducedMotion) {
    document.querySelectorAll(".goal-card, .pillar-pill").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        const lift = card.classList.contains("goal-card") ? -10 : -8;
        card.style.transform = `perspective(700px) translateY(${lift}px) rotateX(${py * -7}deg) rotateY(${px * 7}deg) scale(1.02)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  // 5. Mission Pillar interactive click-to-appear details
  const pillarData = {
    protection: {
      title: "Protection",
      text: "Protect forests, wildlife, and natural habitats from destruction caused by deforestation and irresponsible mining.",
    },
    "global-warming": {
      title: "Global Warming",
      text: "Raise awareness about how deforestation contributes to climate change and why protecting forests helps reduce its impacts.",
    },
    restoration: {
      title: "Restoration",
      text: "Restore damaged ecosystems through tree planting, reforestation, habitat rehabilitation, and environmental conservation.",
    },
  };

  const pillarButtons = document.querySelectorAll(".pillar-pill[data-pillar]");
  const detailPanel = document.getElementById("pillarDetailPanel");
  const detailCard = detailPanel ? detailPanel.querySelector(".pillar-detail-card") : null;
  const detailIcon = document.getElementById("pillarDetailIcon");
  const detailTitle = document.getElementById("pillarDetailTitle");
  const detailText = document.getElementById("pillarDetailText");
  const detailClose = document.getElementById("pillarDetailClose");
  let activePillarKey = null;

  const closePillarDetail = () => {
    if (!detailPanel) return;
    activePillarKey = null;
    pillarButtons.forEach((btn) => {
      btn.classList.remove("is-active");
      btn.setAttribute("aria-expanded", "false");
    });
    detailPanel.classList.remove("is-open");
    detailPanel.setAttribute("aria-hidden", "true");
  };

  if (pillarButtons.length && detailPanel && detailTitle && detailText && detailIcon) {
    pillarButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.pillar;
        const info = pillarData[key];
        if (!info) return;

        // Clicking the already active pill toggles it closed
        if (activePillarKey === key) {
          closePillarDetail();
          return;
        }

        const wasOpen = Boolean(activePillarKey);
        activePillarKey = key;

        pillarButtons.forEach((b) => {
          const isCurrent = b === btn;
          b.classList.toggle("is-active", isCurrent);
          b.setAttribute("aria-expanded", String(isCurrent));
        });

        detailTitle.textContent = info.title;
        detailText.textContent = info.text;
        const svg = btn.querySelector("svg");
        detailIcon.innerHTML = svg ? svg.outerHTML : "";

        if (detailCard && wasOpen) {
          detailCard.classList.remove("is-switching");
          void detailCard.offsetWidth;
          detailCard.classList.add("is-switching");
        }

        detailPanel.setAttribute("aria-hidden", "false");
        detailPanel.classList.add("is-open");
      });
    });

    if (detailClose) {
      detailClose.addEventListener("click", closePillarDetail);
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && activePillarKey) {
        closePillarDetail();
      }
    });
  }

  // 6. Scroll-triggered staggered reveals on About & Contact pages
  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    const revealTargets = document.querySelectorAll(
      ".framed-photo, .mission-copy, .pillar-pill, .vision-card, .purpose-header, .awareness-copy, .section-mining .bullet-heading, .section-mining .body-serif-xl, .deforestation-text-wrap, .future-text-wrap, .goals-letters span, .goal-card, .videos-header, .video-card, .contact-header-block, .contact-info-card, .social-card, .contact-form-card"
    );

    revealTargets.forEach((el) => {
      // Stagger sibling items automatically
      const parent = el.parentElement;
      if (parent) {
        const siblings = Array.from(parent.children).filter((c) => c.matches(el.tagName));
        const idx = siblings.indexOf(el);
        if (idx > 0 && idx < 6) {
          el.style.setProperty("--reveal-delay", `${idx * 85}ms`);
        }
      }
      el.classList.add("js-reveal");
    });

    document.querySelectorAll(".dots-divider .dot").forEach((dot) => {
      const siblings = Array.from(dot.parentElement.children);
      dot.style.setProperty("--reveal-delay", `${siblings.indexOf(dot) * 90}ms`);
      dot.classList.add("js-reveal-dot");
    });

    document.querySelectorAll(".dots-divider .divider-line").forEach((line) => {
      line.classList.add("js-reveal-line");
    });

    const allRevealEls = Array.from(
      document.querySelectorAll(".js-reveal, .js-reveal-dot, .js-reveal-line")
    );

    const revealInView = () => {
      const limit = window.innerHeight * 1.1;
      allRevealEls.forEach((el) => {
        if (!el.classList.contains("is-revealed")) {
          const rect = el.getBoundingClientRect();
          if (rect.top < limit && rect.bottom > -40) {
            el.classList.add("is-revealed");
          }
        }
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -10px 0px" }
    );

    allRevealEls.forEach((el) => io.observe(el));

    // Guarantee immediate reveal for elements already inside the initial viewport (including file://)
    requestAnimationFrame(() => requestAnimationFrame(revealInView));
    window.addEventListener("scroll", revealInView, { passive: true });
  }

  // 6. Purpose stepper smooth scroll + subtle arrival highlight
  document.querySelectorAll(".stepper-node").forEach((node) => {
    node.addEventListener("click", () => {
      const targetId = node.getAttribute("href");
      const target = targetId ? document.querySelector(targetId) : null;
      if (target) {
        target.classList.remove("section-highlight");
        void target.offsetWidth;
        target.classList.add("section-highlight");
      }
    });
  });

  // 7. Contact page form submission feedback
  const contactForm = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");
  if (contactForm && feedback) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = contactForm.fullName.value.trim();
      const email = contactForm.email.value.trim();
      const message = contactForm.message.value.trim();

      feedback.classList.remove("is-visible");
      void feedback.offsetWidth;

      if (!name || !email || !message) {
        feedback.textContent = "Please fill in your name, email address, and message.";
        feedback.className = "form-feedback error is-visible";
        return;
      }

      feedback.textContent = `Thank you, ${name}! Your message has been received by the Rooted resistance team.`;
      feedback.className = "form-feedback success is-visible";
      contactForm.reset();
    });
  }
});
