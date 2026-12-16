(() => {
  "use strict";

  if (!Array.isArray(window.weddingPhotos)) {
    throw new Error("Wedding photo list is missing. Check assets/js/photos.js.");
  }

  const photoNames = [...window.weddingPhotos].sort((first, second) => {
    return first.localeCompare(second, undefined, { numeric: true, sensitivity: "base" });
  });
  const photoTimes = window.weddingPhotoTimes || {};
  const getPhotoTime = (filename) => photoTimes[filename] || "記録なし";
  const makeImagePath = (filename) => `images/${encodeURIComponent(filename)}`;

  document.querySelectorAll("[data-photo-index]").forEach((image) => {
    const filename = photoNames[Number(image.dataset.photoIndex)];
    const frame = image.closest(".photo-frame, .hero-photo");
    const placeholder = frame && frame.querySelector(".photo-placeholder");
    if (!filename || !placeholder) return;

    image.alt = `LingとLiangのウェディングフォト：${filename}`;
    image.decoding = "async";
    placeholder.hidden = false;
    image.addEventListener("load", () => { placeholder.hidden = true; }, { once: true });
    image.addEventListener("error", () => {
      image.hidden = true;
      placeholder.hidden = false;
    }, { once: true });
    image.src = makeImagePath(filename);
  });

  const menuToggle = document.querySelector(".menu-toggle");
  const primaryNav = document.querySelector(".primary-nav");
  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      menuToggle.setAttribute("aria-label", expanded ? "メニューを開く" : "メニューを閉じる");
      primaryNav.classList.toggle("is-open", !expanded);
    });
    primaryNav.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "メニューを開く");
        primaryNav.classList.remove("is-open");
      }
    });
  }

  const backToTop = document.querySelector(".back-to-top");
  if (backToTop) {
    const updateBackToTop = () => backToTop.classList.toggle("is-visible", window.scrollY > 420);
    window.addEventListener("scroll", updateBackToTop, { passive: true });
    updateBackToTop();
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  const slides = Array.from(document.querySelectorAll(".hero-slide"));
  const dots = Array.from(document.querySelectorAll(".carousel-dot"));
  if (slides.length) {
    let activeSlide = 0;
    let timer;
    const showSlide = (index) => {
      activeSlide = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => slide.classList.toggle("is-active", slideIndex === activeSlide));
      dots.forEach((dot, dotIndex) => {
        const isCurrent = dotIndex === activeSlide;
        dot.classList.toggle("is-active", isCurrent);
        if (isCurrent) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
    };
    const restartTimer = () => {
      window.clearInterval(timer);
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        timer = window.setInterval(() => showSlide(activeSlide + 1), 6000);
      }
    };
    document.querySelectorAll("[data-slide]").forEach((button) => {
      button.addEventListener("click", () => {
        showSlide(activeSlide + (button.dataset.slide === "next" ? 1 : -1));
        restartTimer();
      });
    });
    dots.forEach((dot, index) => dot.addEventListener("click", () => {
      showSlide(index);
      restartTimer();
    }));
    restartTimer();
  }

  const gallery = document.querySelector("#gallery-grid");
  if (gallery) {
    const galleryNote = document.querySelector("#gallery-note");
    const emptyGallery = document.querySelector("#empty-gallery");
    if (galleryNote) galleryNote.textContent = `全${photoNames.length}枚の写真をファイル名順に表示しています。`;
    if (emptyGallery) emptyGallery.hidden = photoNames.length !== 0;

    photoNames.forEach((filename, index) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "gallery-card";
      card.dataset.index = String(index);
      card.setAttribute("aria-label", `写真を表示 ${filename}`);

      const image = document.createElement("img");
      image.alt = `LingとLiangのウェディングフォト：${filename}`;
      image.loading = "lazy";
      image.decoding = "async";

      const placeholder = document.createElement("div");
      placeholder.className = "photo-placeholder";
      placeholder.hidden = true;
      placeholder.setAttribute("aria-hidden", "true");
      const label = document.createElement("span");
      label.textContent = filename;
      const ornament = document.createElement("i");
      placeholder.append(label, ornament);

      image.addEventListener("error", () => {
        image.hidden = true;
        placeholder.hidden = false;
      }, { once: true });
      image.src = makeImagePath(filename);

      const caption = document.createElement("span");
      caption.className = "card-caption";
      caption.textContent = filename;
      card.append(image, placeholder, caption);
      gallery.append(card);
    });

    const timelineRange = document.querySelector("#timeline-slider");
    const timelineCurrent = document.querySelector("#timeline-current");
    const timelinePreview = document.querySelector("#timeline-preview");
    const timelinePreviewName = document.querySelector("#timeline-preview-name");
    const timelineMarkers = document.querySelector("#timeline-markers");
    const timelineJump = document.querySelector("#timeline-jump");
    let timelineIndex = 0;
    let targetTimer;
    const formatPhotoNumber = (index) => String(index + 1).padStart(3, "0");
    const updateTimeline = (index) => {
      if (!photoNames.length || !timelineRange) return;
      timelineIndex = Math.max(0, Math.min(index, photoNames.length - 1));
      const filename = photoNames[timelineIndex];
      timelineRange.value = String(timelineIndex);
      if (timelineCurrent) {
        timelineCurrent.textContent = `写真 ${formatPhotoNumber(timelineIndex)} / ${photoNames.length} · ${getPhotoTime(filename)}`;
      }
      if (timelinePreview) {
        timelinePreview.hidden = false;
        timelinePreview.alt = "";
        timelinePreview.src = makeImagePath(filename);
      }
      if (timelinePreviewName) timelinePreviewName.textContent = `${getPhotoTime(filename)} · ${filename}`;
      if (timelineMarkers) {
        timelineMarkers.querySelectorAll(".timeline-marker").forEach((marker) => {
          marker.classList.toggle("is-active", Number(marker.dataset.index) === timelineIndex);
        });
      }
    };

    if (timelineRange) {
      timelineRange.max = String(Math.max(0, photoNames.length - 1));
      timelineRange.disabled = photoNames.length === 0;
      if (timelineJump) timelineJump.disabled = photoNames.length === 0;

      const firstLabel = document.querySelector("#timeline-first-label");
      const lastLabel = document.querySelector("#timeline-last-label");
      if (firstLabel) firstLabel.textContent = photoNames.length ? getPhotoTime(photoNames[0]) : "--:--";
      if (lastLabel) lastLabel.textContent = photoNames.length ? getPhotoTime(photoNames[photoNames.length - 1]) : "--:--";

      if (timelineMarkers && photoNames.length) {
        const markerIndexes = [];
        for (let index = 0; index < photoNames.length; index += 50) markerIndexes.push(index);
        if (markerIndexes[markerIndexes.length - 1] !== photoNames.length - 1) {
          markerIndexes.push(photoNames.length - 1);
        }
        markerIndexes.forEach((index) => {
          const marker = document.createElement("button");
          marker.type = "button";
          marker.className = "timeline-marker";
          marker.dataset.index = String(index);
          const time = getPhotoTime(photoNames[index]);
          marker.textContent = time;
          marker.setAttribute("aria-label", `写真${index + 1}、撮影時刻 ${time}`);
          marker.addEventListener("click", () => updateTimeline(index));
          timelineMarkers.append(marker);
        });
      }

      timelineRange.addEventListener("input", () => updateTimeline(Number(timelineRange.value)));
      if (timelineJump) {
        timelineJump.addEventListener("click", () => {
          const card = gallery.children[timelineIndex];
          if (!card) return;
          card.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
            block: "center"
          });
          card.classList.add("is-timeline-target");
          window.clearTimeout(targetTimer);
          targetTimer = window.setTimeout(() => card.classList.remove("is-timeline-target"), 1600);
        });
      }
      updateTimeline(0);
      if (timelinePreview) {
        timelinePreview.addEventListener("error", () => { timelinePreview.hidden = true; });
      }
    }

    const lightbox = document.querySelector("#lightbox");
    if (lightbox && photoNames.length) {
      const lightboxImage = lightbox.querySelector(".lightbox-image");
      const lightboxPlaceholder = lightbox.querySelector(".lightbox-placeholder");
      const caption = lightbox.querySelector(".lightbox-caption");
      const playToggle = lightbox.querySelector(".lightbox-play-toggle");
      const playIcon = lightbox.querySelector(".lightbox-play-icon");
      const playLabel = lightbox.querySelector(".lightbox-play-label");
      let currentIndex = 0;
      let slideshowTimer;
      let isSlideshowPlaying = false;
      const updatePlayToggle = () => {
        playToggle.setAttribute("aria-pressed", String(isSlideshowPlaying));
        playToggle.setAttribute("aria-label", isSlideshowPlaying ? "スライドショーを停止" : "スライドショーを開始");
        playIcon.textContent = isSlideshowPlaying ? "Ⅱ" : "▶";
        playLabel.textContent = isSlideshowPlaying ? "停止" : "スライドショー";
      };
      const stopSlideshow = () => {
        window.clearInterval(slideshowTimer);
        isSlideshowPlaying = false;
        updatePlayToggle();
      };
      const openPhoto = (index) => {
        currentIndex = (index + photoNames.length) % photoNames.length;
        const filename = photoNames[currentIndex];
        updateTimeline(currentIndex);
        lightboxImage.hidden = true;
        lightboxPlaceholder.hidden = false;
        lightboxImage.alt = `LingとLiangのウェディングフォト：${filename}`;
        lightboxPlaceholder.querySelector("span").textContent = filename;
        caption.textContent = filename;
        lightboxImage.onload = () => {
          lightboxImage.hidden = false;
          lightboxPlaceholder.hidden = true;
        };
        lightboxImage.onerror = () => {
          lightboxImage.hidden = true;
          lightboxPlaceholder.hidden = false;
        };
        lightboxImage.src = makeImagePath(filename);
        if (!lightbox.open) lightbox.showModal();
      };
      gallery.addEventListener("click", (event) => {
        const card = event.target.closest(".gallery-card");
        if (card) openPhoto(Number(card.dataset.index));
      });
      playToggle.addEventListener("click", () => {
        if (isSlideshowPlaying) {
          stopSlideshow();
          return;
        }
        isSlideshowPlaying = true;
        updatePlayToggle();
        slideshowTimer = window.setInterval(() => openPhoto(currentIndex + 1), 5000);
      });
      lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
      lightbox.querySelector(".lightbox-prev").addEventListener("click", () => openPhoto(currentIndex - 1));
      lightbox.querySelector(".lightbox-next").addEventListener("click", () => openPhoto(currentIndex + 1));
      lightbox.addEventListener("close", stopSlideshow);
      lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) lightbox.close();
      });
      lightbox.addEventListener("keydown", (event) => {
        if (event.key === "ArrowRight") openPhoto(currentIndex + 1);
        if (event.key === "ArrowLeft") openPhoto(currentIndex - 1);
      });
    }
  }
})();
