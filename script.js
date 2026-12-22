
document.addEventListener("DOMContentLoaded", () => {

  // WELCOME SCREEN
  const welcomeScreen = document.getElementById("welcomeScreen");
  const enterBtn = document.getElementById("enterBtn");

  if (enterBtn && welcomeScreen) {
    enterBtn.addEventListener("click", () => {
      welcomeScreen.classList.add("hide");
    });
  }

  // MOBILE MENU
  const menuToggle = document.getElementById("menuToggle");
  const navigation = document.getElementById("navigation");

  if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
      navigation.classList.toggle("open");
      menuToggle.textContent =
        navigation.classList.contains("open") ? "✕" : "☰";
    });

    navigation.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navigation.classList.remove("open");
        menuToggle.textContent = "☰";
      });
    });
  }

  // 3D SERVICES SLIDER
  const slider = document.getElementById("serviceSlider");
  const sliderWindow = document.querySelector(".slider-window");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const dotsContainer = document.getElementById("sliderDots");

  if (slider && sliderWindow && prevBtn && nextBtn && dotsContainer) {

    const cards = Array.from(slider.children);
    let currentIndex = 0;
    let autoSlide;

    function getVisibleCards() {
      if (window.innerWidth <= 650) return 1;
      if (window.innerWidth <= 900) return 2;
      return 3;
    }

    function getMaxIndex() {
      return Math.max(0, cards.length - getVisibleCards());
    }

    function getCardStep() {
      if (!cards.length) return 0;

      const cardWidth = cards[0].getBoundingClientRect().width;
      const gap = parseFloat(getComputedStyle(slider).gap) || 0;

      return cardWidth + gap;
    }

    function createDots() {
      dotsContainer.innerHTML = "";

      const total = getMaxIndex() + 1;

      for (let i = 0; i < total; i++) {
        const dot = document.createElement("button");

        dot.type = "button";
        dot.setAttribute("aria-label", "Go to slide " + (i + 1));

        dot.addEventListener("click", () => {
          currentIndex = i;
          updateSlider();
          restartAutoSlide();
        });

        dotsContainer.appendChild(dot);
      }
    }

    function updateSlider() {
      currentIndex = Math.min(currentIndex, getMaxIndex());
      currentIndex = Math.max(0, currentIndex);

      const move = getCardStep() * currentIndex;

      slider.style.transform = `translateX(-${move}px)`;

      cards.forEach((card, index) => {
        const distance = index - currentIndex;
        const visible = getVisibleCards();

        if (index >= currentIndex && index < currentIndex + visible) {
          card.style.opacity = "1";
          card.style.filter = "none";

          if (visible === 3) {
            card.style.transform =
              distance === 0
                ? "perspective(1000px) rotateY(8deg) scale(.97)"
                : distance === 1
                ? "perspective(1000px) rotateY(0deg) scale(1)"
                : "perspective(1000px) rotateY(-8deg) scale(.97)";
          } else {
            card.style.transform = "none";
          }
        } else {
          card.style.opacity = "0.35";
          card.style.filter = "grayscale(30%)";
          card.style.transform = "scale(.94)";
        }
      });

      Array.from(dotsContainer.children).forEach((dot, index) => {
        dot.classList.toggle("active", index === currentIndex);
      });

      prevBtn.disabled = currentIndex === 0;
      nextBtn.disabled = currentIndex === getMaxIndex();

      prevBtn.style.opacity = prevBtn.disabled ? ".4" : "1";
      nextBtn.style.opacity = nextBtn.disabled ? ".4" : "1";
    }

    function nextSlide() {
      currentIndex =
        currentIndex >= getMaxIndex() ? 0 : currentIndex + 1;

      updateSlider();
    }

    function previousSlide() {
      currentIndex =
        currentIndex <= 0 ? getMaxIndex() : currentIndex - 1;

      updateSlider();
    }

    function startAutoSlide() {
      stopAutoSlide();

      autoSlide = setInterval(() => {
        nextSlide();
      }, 4000);
    }

    function stopAutoSlide() {
      clearInterval(autoSlide);
    }

    function restartAutoSlide() {
      startAutoSlide();
    }

    nextBtn.addEventListener("click", () => {
      nextSlide();
      restartAutoSlide();
    });

    prevBtn.addEventListener("click", () => {
      previousSlide();
      restartAutoSlide();
    });

    sliderWindow.addEventListener("mouseenter", stopAutoSlide);
    sliderWindow.addEventListener("mouseleave", startAutoSlide);

    // MOBILE SWIPE
    let touchStartX = 0;

    sliderWindow.addEventListener("touchstart", event => {
      touchStartX = event.touches[0].clientX;
      stopAutoSlide();
    }, { passive: true });

    sliderWindow.addEventListener("touchend", event => {
      const touchEndX = event.changedTouches[0].clientX;
      const difference = touchStartX - touchEndX;

      if (Math.abs(difference) > 45) {
        if (difference > 0) {
          nextSlide();
        } else {
          previousSlide();
        }
      }

      startAutoSlide();
    }, { passive: true });

    window.addEventListener("resize", () => {
      createDots();
      updateSlider();
    });

    createDots();
    updateSlider();
    startAutoSlide();
  }

  // INQUIRY FORM
  const inquiryForm = document.getElementById("inquiryForm");

  if (inquiryForm) {
    inquiryForm.addEventListener("submit", event => {
      event.preventDefault();

      const name = document.getElementById("clientName").value.trim();
      const email = document.getElementById("clientEmail").value.trim();
      const service = document.getElementById("serviceChoice").value;
      const message = document.getElementById("clientMessage").value.trim();

      const subject = encodeURIComponent("New Project Inquiry - " + service);

      const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\nService: " + service +
        "\n\nMessage:\n" + message
      );

      // Replace with your real business email.
      window.location.href =
        "mailto:your-email@example.com?subject=" +
        subject + "&body=" + body;
    });
  }

  // LEAVE SITE CONFIRMATION
  const leaveModal = document.getElementById("leaveModal");
  const stayBtn = document.getElementById("stayBtn");
  const leaveBtn = document.getElementById("leaveBtn");
  const thankyouScreen = document.getElementById("thankyouScreen");
  const closeThankYou = document.getElementById("closeThankYou");

  let leaveTimer;

  document.addEventListener("click", event => {
    const link = event.target.closest("a");

    if (!link) return;

    const url = link.getAttribute("href");

    if (!url || url.startsWith("#") || url.startsWith("mailto:") ||
        url.startsWith("tel:") || link.target === "_blank") {
      return;
    }

    event.preventDefault();

    leaveModal.classList.add("show");

    leaveTimer = setTimeout(() => {
      leaveModal.classList.remove("show");
      window.location.href = url;
    }, 10000);
  });

  if (stayBtn) {
    stayBtn.addEventListener("click", () => {
      clearTimeout(leaveTimer);
      leaveModal.classList.remove("show");
    });
  }

  if (leaveBtn) {
    leaveBtn.addEventListener("click", () => {
      clearTimeout(leaveTimer);
      leaveModal.classList.remove("show");
      thankyouScreen.classList.add("show");
    });
  }

  if (closeThankYou) {
    closeThankYou.addEventListener("click", () => {
      thankyouScreen.classList.remove("show");
      window.location.href = "#home";
    });
  }

});
