
/* =========================================
   AQIB AUTOS - WEBSITE JAVASCRIPT
   Developed by UDH Digital
========================================= */

const SITE_CONFIG = {
  whatsapp: "923056880160",
  phone: "+923056880160",
  email: "aqibabbas6880@gmail.com",
  address: "Hussaini Chowk, Uch Sharif, Pakistan",
  latitude: 29.2495456,
  longitude: 71.0630809
};

document.addEventListener("DOMContentLoaded", () => {

  const $ = (selector, scope = document) =>
    scope.querySelector(selector);

  const $$ = (selector, scope = document) =>
    [...scope.querySelectorAll(selector)];

  // Initialize Lucide icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  /* =========================================
     1. HEADER & MOBILE NAVIGATION
  ========================================= */

  const header = $("#siteHeader");
  const menuToggle = $("#menuToggle");
  const mainNav = $("#mainNav");
  const backToTop = $("#backToTop");

  const navLinks = $$(".nav-link");

  const closeMenu = () => {
    mainNav.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute(
      "aria-label",
      "Open navigation menu"
    );

    menuToggle.innerHTML =
      '<i data-lucide="menu"></i>';

    if (window.lucide) {
      window.lucide.createIcons();
    }
  };

  menuToggle.addEventListener("click", () => {

    const isOpen = mainNav.classList.toggle("open");

    menuToggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

    menuToggle.setAttribute(
      "aria-label",
      isOpen
        ? "Close navigation menu"
        : "Open navigation menu"
    );

    menuToggle.innerHTML = isOpen
      ? '<i data-lucide="x"></i>'
      : '<i data-lucide="menu"></i>';

    if (window.lucide) {
      window.lucide.createIcons();
    }

  });

  navLinks.forEach(link => {
    link.addEventListener("click", closeMenu);
  });


  /* =========================================
     2. STICKY HEADER & BACK TO TOP
  ========================================= */

  const onScroll = () => {

    const scrollPosition = window.scrollY;

    header.classList.toggle(
      "scrolled",
      scrollPosition > 10
    );

    backToTop.classList.toggle(
      "visible",
      scrollPosition > 500
    );

  };

  window.addEventListener(
    "scroll",
    onScroll,
    { passive: true }
  );

  onScroll();

  backToTop.addEventListener("click", () => {

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });


  /* =========================================
     3. ACTIVE NAVIGATION ON SCROLL
  ========================================= */

  const sections = [
    "home",
    "products",
    "gallery",
    "contact",
    "about"
  ]
  .map(id => document.getElementById(id))
  .filter(Boolean);

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
      entries => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            navLinks.forEach(link => {

              link.classList.toggle(
                "active",
                link.getAttribute("href") ===
                `#${entry.target.id}`
              );

            });

          }

        });

      },
      {
        rootMargin: "-35% 0px -55% 0px"
      }
    );

    sections.forEach(section => {
      observer.observe(section);
    });

  }


  /* =========================================
     4. WHATSAPP CONFIGURATION
  ========================================= */

  const whatsappUrl = (
    message =
      "Assalam-o-Alaikum, I want to inquire about motorcycle spare parts."
  ) => {

    return (
      `https://wa.me/${SITE_CONFIG.whatsapp}` +
      `?text=${encodeURIComponent(message)}`
    );

  };

  // Apply the saved language after the WhatsApp helper is initialized.
  translatePage(currentLanguage);

  /* =========================================
     5. PRODUCT WHATSAPP INQUIRIES
  ========================================= */

  $$(".whatsapp-product").forEach(link => {

    const productName =
      link.closest(".product-card")
      ?.querySelector("h3")
      ?.textContent.trim() ||
      "motorcycle spare parts";

    link.href = whatsappUrl(
      `Assalam-o-Alaikum, I want to inquire about ${productName}. Please share details.`
    );

    link.target = "_blank";
    link.rel = "noopener";

  });


  /* =========================================
     6. GALLERY IMAGE SLIDER
  ========================================= */

  const slider = $("#gallerySlider");
  const track = $("#galleryTrack");

  const slides = $$(".gallery-slide", track);

  const dotsWrap = $("#galleryDots");
  const counter = $("#galleryCounter");

  let currentSlide = 0;
  let autoplayId;
  let touchStartX = 0;


  // Change gallery slide
  const goToSlide = index => {

    currentSlide =
      (index + slides.length) % slides.length;

    track.style.transform =
      `translateX(-${currentSlide * 100}%)`;

    $$(".gallery-dot", dotsWrap).forEach(
      (dot, i) => {

        dot.classList.toggle(
          "active",
          i === currentSlide
        );

        dot.setAttribute(
          "aria-current",
          i === currentSlide ? "true" : "false"
        );

      }
    );

    counter.textContent =
      `${String(currentSlide + 1).padStart(2, "0")} / ` +
      `${String(slides.length).padStart(2, "0")}`;

  };


  // Create slider dots
  slides.forEach((slide, index) => {

    const dot = document.createElement("button");

    dot.className = "gallery-dot";
    dot.type = "button";

    dot.setAttribute(
      "aria-label",
      `Show gallery image ${index + 1}`
    );

    dot.addEventListener("click", () => {

      goToSlide(index);
      restartAutoplay();

    });

    dotsWrap.appendChild(dot);

  });


  // Automatic slider
  const startAutoplay = () => {

    if (slides.length > 1) {

      autoplayId = window.setInterval(
        () => goToSlide(currentSlide + 1),
        5000
      );

    }

  };


  const stopAutoplay = () => {
    window.clearInterval(autoplayId);
  };


  const restartAutoplay = () => {

    stopAutoplay();
    startAutoplay();

  };


  // Previous and next buttons
  $("#galleryPrev").addEventListener("click", () => {

    goToSlide(currentSlide - 1);
    restartAutoplay();

  });


  $("#galleryNext").addEventListener("click", () => {

    goToSlide(currentSlide + 1);
    restartAutoplay();

  });


  // Pause when mouse enters gallery
  slider.addEventListener(
    "mouseenter",
    stopAutoplay
  );

  slider.addEventListener(
    "mouseleave",
    startAutoplay
  );


  slider.addEventListener(
    "focusin",
    stopAutoplay
  );

  slider.addEventListener(
    "focusout",
    startAutoplay
  );


  // Mobile touch swipe
  slider.addEventListener(
    "touchstart",
    event => {

      touchStartX =
        event.changedTouches[0].screenX;

      stopAutoplay();

    },
    { passive: true }
  );


  slider.addEventListener(
    "touchend",
    event => {

      const delta =
        event.changedTouches[0].screenX -
        touchStartX;

      if (Math.abs(delta) > 45) {

        goToSlide(
          currentSlide + (delta < 0 ? 1 : -1)
        );

      }

      startAutoplay();

    },
    { passive: true }
  );


  goToSlide(0);
  startAutoplay();


  /* =========================================
     7. GALLERY LIGHTBOX
  ========================================= */

  const lightbox = $("#lightbox");
  const lightboxImage = $("#lightboxImage");

  const closeLightbox = () => {

    lightbox.classList.remove("open");

    lightbox.setAttribute(
      "aria-hidden",
      "true"
    );

    document.body.style.overflow = "";

    lightboxImage.src = "";

  };


  slides.forEach(slide => {

    const image = slide.querySelector("img");

    image.style.cursor = "zoom-in";

    image.addEventListener("click", () => {

      lightboxImage.src = image.src;
      lightboxImage.alt = image.alt;

      lightbox.classList.add("open");

      lightbox.setAttribute(
        "aria-hidden",
        "false"
      );

      document.body.style.overflow = "hidden";

    });

  });


  $("#lightboxClose").addEventListener(
    "click",
    closeLightbox
  );


  lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {
      closeLightbox();
    }

  });


  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
      closeLightbox();
    }

  });


  /* =========================================
     8. CONTACT FORM VALIDATION
  ========================================= */

  const form = $("#contactForm");
  const feedback = $("#formFeedback");

  form.addEventListener("submit", event => {

    event.preventDefault();

    const name =
      $("#name").value.trim();

    const phone =
      $("#phone").value.trim();

    const subject =
      $("#subject").value.trim();

    const message =
      $("#message").value.trim();


    // Validate empty fields
    if (!name || !phone || !subject || !message) {

      feedback.textContent =
        currentLanguage === "ur" ? "آگے بڑھنے سے پہلے تمام خانے پُر کریں۔" : "Please complete all fields before continuing.";

      return;

    }


    // Validate phone number
    const phoneDigits =
      phone.replace(/\D/g, "");

    if (
      phoneDigits.length < 7 ||
      phoneDigits.length > 15
    ) {

      feedback.textContent =
        currentLanguage === "ur" ? "براہِ کرم درست فون نمبر درج کریں۔" : "Please enter a valid phone number.";

      $("#phone").focus();

      return;

    }


    // Prepare WhatsApp message
    const inquiry = [

      "Assalam-o-Alaikum Aqib Autos,",
      "",
      "I would like to make an inquiry through your website.",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Subject: ${subject}`,
      `Message: ${message}`

    ].join("\n");


    feedback.textContent =
      currentLanguage === "ur" ? "آپ کے پیغام کے ساتھ واٹس ایپ کھولا جا رہا ہے..." : "Opening WhatsApp with your inquiry...";


    const url = whatsappUrl(inquiry);


    // Open WhatsApp
    const opened = window.open(
      url,
      "_blank",
      "noopener,noreferrer"
    );

    if (!opened) {
      window.location.href = url;
    }

  });


  /* =========================================
     9. DYNAMIC COPYRIGHT YEAR
  ========================================= */

  $("#copyrightYear").textContent =
    new Date().getFullYear();


  /* =========================================
     10. GOOGLE MAPS DIRECTIONS
  ========================================= */

  const directions =
    `https://www.google.com/maps/dir/?api=1&destination=` +
    `${SITE_CONFIG.latitude},${SITE_CONFIG.longitude}`;

  $$('a[href*="maps/dir/"]').forEach(link => {

    link.href = directions;

  });


  /* =========================================
     WEBSITE INITIALIZATION COMPLETE
  ========================================= */

  console.log(
    "Aqib Autos website initialized successfully."
  );

});
