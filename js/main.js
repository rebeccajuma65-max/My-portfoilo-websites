/* ==========================================================================
   Rebecca Juma — Portfolio Interactive Scripts
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // Mobile Navigation Toggle
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Project Category Filtering (Page 2: Skills & Projects)
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  if (filterButtons.length && projectCards.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const category = btn.dataset.filter;
        projectCards.forEach((card) => {
          if (category === "all" || card.dataset.category === category) {
            card.classList.remove("hidden");
          } else {
            card.classList.add("hidden");
          }
        });
      });
    });
  }

  // Project Lightbox Preview
  const lightbox = document.getElementById("projectLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxClose = document.getElementById("lightboxClose");

  if (lightbox && lightboxImg && lightboxTitle) {
    document.querySelectorAll(".project-thumb").forEach((thumb) => {
      thumb.addEventListener("click", () => {
        const img = thumb.querySelector("img");
        const title = thumb.dataset.title || img?.alt || "Project Preview";
        if (img) {
          lightboxImg.src = img.src;
          lightboxImg.alt = img.alt;
          lightboxTitle.textContent = title;
          lightbox.classList.add("open");
          lightbox.setAttribute("aria-hidden", "false");
        }
      });
    });

    const closeLightbox = () => {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
    };

    if (lightboxClose) {
      lightboxClose.addEventListener("click", closeLightbox);
    }

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox.classList.contains("open")) {
        closeLightbox();
      }
    });
  }

  // Copy Phone Number Helper
  document.querySelectorAll("[data-copy-phone]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const phone = "+254758102740";
      try {
        await navigator.clipboard.writeText(phone);
        const original = btn.textContent;
        btn.textContent = "Copied: +254758102740";
        setTimeout(() => {
          btn.textContent = original;
        }, 2200);
      } catch {
        window.location.href = "tel:+254758102740";
      }
    });
  });

  // Contact Form Handler (Page 3: Experience & Contact)
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName")?.value.trim() || "Friend";
      const service = document.getElementById("serviceType")?.value || "Project Inquiry";
      const message = document.getElementById("senderMessage")?.value.trim() || "";

      const whatsappText = encodeURIComponent(
        `Hello Rebecca, my name is ${name}. I am reaching out regarding ${service}. ${message}`
      );
      const whatsappUrl = `https://wa.me/254758102740?text=${whatsappText}`;

      formFeedback.innerHTML = `Thank you, <strong>${name}</strong>! Your message is ready. You can also send it directly on <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;color:#1d4ed8;">WhatsApp (+254758102740)</a> or call immediately.`;
      formFeedback.classList.add("show");
      contactForm.reset();
    });
  }
});
