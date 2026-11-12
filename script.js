
document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* Loader */
  const loader = document.getElementById("loader");

  window.addEventListener("load", function () {
    setTimeout(function () {
      loader?.classList.add("hide");
    }, 500);
  });

  // حماية إضافية إذا تأخر تحميل صورة أو مورد
  setTimeout(function () {
    loader?.classList.add("hide");
  }, 2500);

  /* Header scroll effect */
  const header = document.getElementById("header");

  function updateHeader() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 40);
  }

  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  /* Mobile menu */
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-links a");

  function closeMenu() {
    menuToggle?.classList.remove("active");
    navLinks?.classList.remove("open");
    document.body.classList.remove("menu-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  }

  menuToggle?.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navItems.forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", function (event) {
    if (
      navLinks &&
      menuToggle &&
      !navLinks.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeMenu();
      closeLightbox();
    }
  });

  /* Scroll reveal */
  const revealElements = document.querySelectorAll(".reveal");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach(function (element) {
      element.classList.add("is-visible");
    });
  } else {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    revealElements.forEach(function (element, index) {
      element.style.transitionDelay = (index % 4) * 90 + "ms";
      revealObserver.observe(element);
    });
  }

  /* FAQ: allow one open question at a time */
  const faqItems = document.querySelectorAll(".faq-list details");

  faqItems.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (item.open) {
        faqItems.forEach(function (otherItem) {
          if (otherItem !== item) {
            otherItem.open = false;
          }
        });
      }
    });
  });

  /* Gallery lightbox */
  const galleryItems = Array.from(
    document.querySelectorAll(".gallery-item")
  );

  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxNext = document.getElementById("lightboxNext");
  const lightboxPrev = document.getElementById("lightboxPrev");

  let currentImageIndex = 0;

  function showLightboxImage(index) {
    if (!galleryItems.length || !lightboxImage) return;

    currentImageIndex =
      (index + galleryItems.length) % galleryItems.length;

    const selectedImage = galleryItems[currentImageIndex];
    const image = selectedImage.querySelector("img");

    if (!image) return;

    lightboxImage.src = selectedImage.getAttribute("href");
    lightboxImage.alt = image.alt || "صورة من معرض الأعمال";
  }

  function openLightbox(index) {
    if (!lightbox) return;

    showLightboxImage(index);
    lightbox.classList.add("open");
    document.body.classList.add("lightbox-open");
  }

  function closeLightbox() {
    lightbox?.classList.remove("open");
    document.body.classList.remove("lightbox-open");
  }

  galleryItems.forEach(function (item, index) {
    item.addEventListener("click", function (event) {
      event.preventDefault();
      openLightbox(index);
    });
  });

  lightboxClose?.addEventListener("click", closeLightbox);

  lightbox?.addEventListener("click", function (event) {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  lightboxNext?.addEventListener("click", function () {
    showLightboxImage(currentImageIndex + 1);
  });

  lightboxPrev?.addEventListener("click", function () {
    showLightboxImage(currentImageIndex - 1);
  });

  document.addEventListener("keydown", function (event) {
    if (!lightbox?.classList.contains("open")) return;

    if (event.key === "ArrowRight") {
      showLightboxImage(currentImageIndex + 1);
    }

    if (event.key === "ArrowLeft") {
      showLightboxImage(currentImageIndex - 1);
    }
  });

  /* Gallery swipe on mobile */
  let touchStartX = 0;
  let touchEndX = 0;

  lightbox?.addEventListener("touchstart", function (event) {
    touchStartX = event.changedTouches[0].screenX;
  }, { passive: true });

  lightbox?.addEventListener("touchend", function (event) {
    touchEndX = event.changedTouches[0].screenX;

    const difference = touchEndX - touchStartX;

    if (Math.abs(difference) < 50) return;

    if (difference > 0) {
      showLightboxImage(currentImageIndex + 1);
    } else {
      showLightboxImage(currentImageIndex - 1);
    }
  }, { passive: true });

  /* Current year */
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  /* Image fallback */
  document.querySelectorAll("img").forEach(function (image) {
    image.addEventListener("error", function () {
      image.classList.add("image-error");
      image.style.opacity = "0";
    });
  });

  /* Force videos to stay muted */
document.querySelectorAll(".videos-grid video").forEach(function (video) {

    video.muted = true;
    video.defaultMuted = true;
    video.volume = 0;

    video.addEventListener("volumechange", function () {
        video.muted = true;
        video.volume = 0;
    });

    video.addEventListener("play", function () {
        video.muted = true;
        video.volume = 0;
    });

});
});
