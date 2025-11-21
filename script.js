
document.addEventListener("DOMContentLoaded", function () {
  const audio = document.getElementById("bg-music");
  const musicBtn = document.getElementById("music-toggle");
  const musicLabel = document.getElementById("music-label");
  const musicIcon = document.getElementById("music-icon");

  if (audio && musicBtn) {
    audio.volume = 0.25;

    musicBtn.addEventListener("click", async () => {
      try {
        if (audio.paused) {
          await audio.play();
          musicLabel.textContent = "Pause song";
          musicIcon.textContent = "⏸️";
        } else {
          audio.pause();
          musicLabel.textContent = "Play song";
          musicIcon.textContent = "▶️";
        }
      } catch (err) {
        console.error("Audio error:", err);
      }
    });
  }

  // Hero slider
  const slides = document.querySelectorAll(".hero-slider .slide");
  let currentSlide = 0;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === index);
    });
  }

  if (slides.length > 0) {
    showSlide(currentSlide);
    setInterval(() => {
      currentSlide = (currentSlide + 1) % slides.length;
      showSlide(currentSlide);
    }, 6000);
  }

  // Lightbox gallery
  const galleryImages = document.querySelectorAll(".gallery-grid img");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxClose = document.getElementById("lightbox-close");

  galleryImages.forEach((img) => {
    img.addEventListener("click", () => {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = img.src;
      lightbox.classList.add("open");
    });
  });

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
  }

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
  }

  document.addEventListener("keyup", (e) => {
    if (e.key === "Escape" && lightbox && lightbox.classList.contains("open")) {
      closeLightbox();
    }
  });
});
