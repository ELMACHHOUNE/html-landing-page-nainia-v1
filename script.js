// Nainia landing interactions
document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("site-header");
  const yearEl = document.getElementById("year");
  const menuBtn = document.querySelector(".js-menu-button");
  const mobileNav = document.getElementById("mobile-nav");
  const newsletterForm = document.getElementById("newsletter-form");
  const newsletterFeedback = document.getElementById("newsletter-feedback");

  // Set current year in footer
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile menu toggle
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", () => {
      const expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", (!expanded).toString());
      mobileNav.classList.toggle("hidden");
    });
  }

  // Header shadow on scroll
  const onScroll = () => {
    if (!header) return;
    if (window.scrollY > 8) {
      header.classList.add("shadow-subtle");
    } else {
      header.classList.remove("shadow-subtle");
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Smooth scroll for in-page anchors
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href").slice(1);
      if (!targetId) return;
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        // Close mobile nav after navigation
        if (mobileNav && !mobileNav.classList.contains("hidden")) {
          mobileNav.classList.add("hidden");
          menuBtn?.setAttribute("aria-expanded", "false");
        }
      }
    });
  });

  // Reveal on scroll
  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("opacity-0", "translate-y-4");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  // Newsletter submit (mock)
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(newsletterForm);
      const email = (formData.get("email") || "").toString().trim();

      if (!/^\S+@\S+\.\S+$/.test(email)) {
        newsletterFeedback.textContent = "Please enter a valid email address.";
        newsletterFeedback.classList.remove("hidden");
        return;
      }

      try {
        // Persist lightly
        localStorage.setItem("nainia_newsletter_email", email);
      } catch (_) {
        // ignore storage errors
      }

      newsletterFeedback.textContent =
        "Thanks! Please check your inbox to confirm.";
      newsletterFeedback.classList.remove("hidden");
      newsletterForm.reset();
    });
  }
});
