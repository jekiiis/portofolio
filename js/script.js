// Navigation, scroll state, active section highlighting, and entrance animations.
(() => {
  "use strict";

  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#primary-navigation");
  const navLinks = Array.from(document.querySelectorAll(".site-nav-link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const desktopQuery = window.matchMedia("(min-width: 1000px)");

  /* ---------------------------------------------------------- header state */

  const updateHeader = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* ---------------------------------------------------------- mobile nav */

  if (navToggle && nav) {
    const navFocusable = () => [navToggle, ...nav.querySelectorAll("a[href]")];

    const closeNav = (returnFocus = false) => {
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open navigation menu");
      nav.classList.remove("is-open");
      document.body.classList.remove("nav-open");
      if (returnFocus) navToggle.focus();
    };

    const openNav = () => {
      navToggle.setAttribute("aria-expanded", "true");
      navToggle.setAttribute("aria-label", "Close navigation menu");
      nav.classList.add("is-open");
      document.body.classList.add("nav-open");
    };

    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      if (isOpen) {
        closeNav();
      } else {
        openNav();
      }
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        const wasOpen = nav.classList.contains("is-open");
        closeNav(wasOpen);
      });
    });

    document.addEventListener("keydown", (event) => {
      if (!nav.classList.contains("is-open")) return;

      if (event.key === "Escape") {
        closeNav(true);
        return;
      }

      if (event.key === "Tab") {
        const focusable = navFocusable();
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    document.addEventListener("click", (event) => {
      if (!nav.classList.contains("is-open")) return;
      if (nav.contains(event.target) || navToggle.contains(event.target)) return;
      closeNav();
    });

    const handleDesktopChange = (event) => {
      if (event.matches) closeNav();
    };

    if (desktopQuery.addEventListener) {
      desktopQuery.addEventListener("change", handleDesktopChange);
    } else {
      desktopQuery.addListener(handleDesktopChange);
    }
  }

  /* ---------------------------------------------------------- active link */

  if (navLinks.length && sections.length && "IntersectionObserver" in window) {
    const setActiveLink = (id) => {
      navLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${id}`;
        link.classList.toggle("is-active", isActive);
        if (isActive) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    };

    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveLink(entry.target.id);
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
    );

    sections.forEach((section) => spyObserver.observe(section));
    setActiveLink(sections[0].id);
  }

  /* ---------------------------------------------------------- reveal */

  const revealItems = Array.from(document.querySelectorAll("[data-reveal]"));

  if (revealItems.length) {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            const delay = Number(entry.target.dataset.revealDelay || 0);
            if (delay > 0) entry.target.style.setProperty("--reveal-delay", `${delay}ms`);

            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
      );

      revealItems.forEach((item) => revealObserver.observe(item));
    }
  }
})();
