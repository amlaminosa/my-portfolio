/* =========================================
   MOBILE NAVIGATION — HAMBURGER TOGGLE
========================================= */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Certificate viewer
const certButtons = document.querySelectorAll(".cert-image");
const lightbox = document.getElementById("cert-lightbox");

if (certButtons.length && lightbox) {
  const lightboxImg = lightbox.querySelector("img");
  const closeButton = lightbox.querySelector(".cert-lightbox-close");
  let lastFocused = null;

  function openLightbox(button) {
    lastFocused = button;
    lightboxImg.src = button.dataset.full;
    lightboxImg.alt = button.querySelector("img").alt;
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
    closeButton.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = "";
    document.body.classList.remove("lightbox-open");
    if (lastFocused) lastFocused.focus();
  }

  certButtons.forEach((button) => {
    button.addEventListener("click", () => openLightbox(button));
  });

  // Close on the close button, or a click on the dark area
  lightbox.addEventListener("click", (event) => {
    if (event.target !== lightboxImg) closeLightbox();
  });

  // Close with the Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !lightbox.hidden) closeLightbox();
  });
}

// Portfolio galleries
document.querySelectorAll(".gallery").forEach((gallery) => {
  const mainButton = gallery.querySelector(".gallery-main");
  const mainImg = mainButton.querySelector("img");
  const thumbs = Array.from(gallery.querySelectorAll(".gallery-thumb"));
  const counter = gallery.querySelector(".gallery-counter");
  const prev = gallery.querySelector(".gallery-prev");
  const next = gallery.querySelector(".gallery-next");
  const stage = gallery.querySelector(".gallery-stage");
  let current = 0;

  function pad(number) {
    return String(number).padStart(2, "0");
  }

  function show(index) {
    current = (index + thumbs.length) % thumbs.length;
    const thumbImg = thumbs[current].querySelector("img");

    mainImg.classList.add("fade");
    setTimeout(() => {
      mainImg.src = thumbImg.src;
      mainImg.alt = thumbImg.alt;
      mainImg.classList.remove("fade");
    }, 150);

    thumbs.forEach((thumb, i) => {
      thumb.classList.toggle("active", i === current);
    });

    counter.textContent = pad(current + 1) + " / " + pad(thumbs.length);
    thumbs[current].scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  }

  prev.addEventListener("click", () => show(current - 1));
  next.addEventListener("click", () => show(current + 1));
  thumbs.forEach((thumb, i) => {
    thumb.addEventListener("click", () => show(i));
  });

  // Arrow keys while the gallery has focus
  gallery.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") show(current - 1);
    if (event.key === "ArrowRight") show(current + 1);
  });

  // Swipe on touch screens
  let startX = 0;
  stage.addEventListener(
    "touchstart",
    (event) => {
      startX = event.touches[0].clientX;
    },
    { passive: true },
  );
  stage.addEventListener("touchend", (event) => {
    const diff = event.changedTouches[0].clientX - startX;
    if (Math.abs(diff) > 50) show(diff < 0 ? current + 1 : current - 1);
  });

  // Click the big image to open the full-screen viewer
  const viewer = document.getElementById("cert-lightbox");
  if (viewer) {
    const viewerImg = viewer.querySelector("img");
    const closeButton = viewer.querySelector(".cert-lightbox-close");

    function closeViewer() {
      viewer.hidden = true;
      viewerImg.src = "";
      document.body.classList.remove("lightbox-open");
      mainButton.focus();
    }

    mainButton.addEventListener("click", () => {
      viewerImg.src = mainImg.src;
      viewerImg.alt = mainImg.alt;
      viewer.hidden = false;
      document.body.classList.add("lightbox-open");
      closeButton.focus();
    });

    viewer.addEventListener("click", (event) => {
      if (event.target !== viewerImg) closeViewer();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !viewer.hidden) closeViewer();
    });
  }
});

/* =========================================
   CONTACT FORM - AJAX SUBMISSION
   ========================================= */

const contactForm = document.getElementById("contact-form");
const contactModal = document.getElementById("contact-modal");
const modalTitle = document.getElementById("modal-title");
const modalMessage = document.getElementById("modal-message");
const modalIcon = document.getElementById("modal-icon");
const modalClose = document.getElementById("modal-close");
const modalOk = document.getElementById("modal-ok");

function showContactModal(success) {
  if (success) {
    modalIcon.innerHTML = '<i class="fa-solid fa-check"></i>';
    modalTitle.textContent = "Message Sent!";
    modalMessage.textContent =
      "Thank you for reaching out. I'll get back to you as soon as possible.";
  } else {
    modalIcon.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i>';
    modalTitle.textContent = "Something Went Wrong";
    modalMessage.textContent =
      "Your message couldn't be sent. Please try again in a moment.";
  }

  contactModal.hidden = false;
  document.body.classList.add("modal-open");
  modalOk.focus();
}

function closeContactModal() {
  contactModal.hidden = true;
  document.body.classList.remove("modal-open");
}

if (contactForm) {
  contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const submitButton = contactForm.querySelector('button[type="submit"]');

    const originalButtonText = submitButton.innerHTML;

    submitButton.disabled = true;
    submitButton.textContent = "SENDING...";

    try {
      const response = await fetch(contactForm.action, {
        method: "POST",
        body: new FormData(contactForm),
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        contactForm.reset();
        showContactModal(true);
      } else {
        showContactModal(false);
      }
    } catch (error) {
      showContactModal(false);
    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML = originalButtonText;
    }
  });
}

if (modalClose) {
  modalClose.addEventListener("click", closeContactModal);
}

if (modalOk) {
  modalOk.addEventListener("click", closeContactModal);
}

if (contactModal) {
  contactModal.addEventListener("click", function (event) {
    if (event.target === contactModal) {
      closeContactModal();
    }
  });
}

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && contactModal && !contactModal.hidden) {
    closeContactModal();
  }
});
