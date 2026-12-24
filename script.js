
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
     AQIB AUTOS BILINGUAL LANGUAGE SYSTEM
  ========================================= */
  const languageToggle = $("#languageToggle");
  const languageText = {
    "Hussaini Chowk, Uch Sharif": "حسینی چوک، اوچ شریف",
    "MOTORCYCLE SPARE PARTS": "موٹر سائیکل کے اسپیئر پارٹس",
    "Home": "ہوم", "Products": "مصنوعات", "Gallery": "گیلری", "Contact": "رابطہ", "About Us": "ہمارے بارے میں", "WhatsApp": "واٹس ایپ",
    "YOUR LOCAL MOTORCYCLE PARTS SHOP": "آپ کی مقامی موٹر سائیکل پارٹس شاپ",
    "THE RIGHT PARTS.": "درست پارٹس۔", "THE RIGHT RIDE.": "بہترین سواری۔",
    "Looking for motorcycle spare parts? Explore our product categories and contact Aqib Autos for your parts inquiry.": "موٹر سائیکل کے اسپیئر پارٹس درکار ہیں؟ ہماری مصنوعات کی اقسام دیکھیں اور معلومات کے لیے عقیب آٹوز سے رابطہ کریں۔",
    "Explore Products": "مصنوعات دیکھیں", "Contact on WhatsApp": "واٹس ایپ پر رابطہ کریں", "Visit us at": "ہمیں یہاں وزٹ کریں:",
    "PARTS": "پارٹس", "FOR": "کے لیے", "YOUR": "آپ کی", "RIDE": "سواری", "BUILT FOR THE ROAD": "سفر کے لیے تیار",
    "Motorcycle Spare Parts": "موٹر سائیکل کے اسپیئر پارٹس", "Easy WhatsApp Inquiries": "واٹس ایپ پر آسان رابطہ", "Located in Uch Sharif": "اوچ شریف میں موجود",
    "WHAT YOU'RE LOOKING FOR": "آپ کیا تلاش کر رہے ہیں", "EXPLORE OUR": "ہماری", "PRODUCTS": "مصنوعات",
    "Browse some common motorcycle spare parts categories. Contact us to ask about a specific part or model.": "موٹر سائیکل کے عام اسپیئر پارٹس کی اقسام دیکھیں۔ کسی خاص پارٹ یا ماڈل کے بارے میں ہم سے رابطہ کریں۔",
    "Chains & Sprockets": "چین اور سپراکٹ", "Motorcycle chain and sprocket parts.": "موٹر سائیکل چین اور سپراکٹ کے پارٹس۔", "Ask on WhatsApp": "واٹس ایپ پر پوچھیں",
    "Brake Parts": "بریک کے پارٹس", "Brake shoes and related components.": "بریک شوز اور متعلقہ پرزے۔",
    "Mirrors & Accessories": "آئینے اور لوازمات", "Mirrors and selected motorcycle accessories.": "موٹر سائیکل کے آئینے اور منتخب لوازمات۔",
    "Lights & Indicators": "لائٹس اور انڈیکیٹرز", "Motorcycle lighting and indicator parts.": "موٹر سائیکل کی لائٹس اور انڈیکیٹرز کے پارٹس۔",
    "Cables & Levers": "کیبلز اور لیورز", "Clutch, accelerator cables and levers.": "کلچ، ایکسیلیٹر کیبلز اور لیورز۔",
    "Other Spare Parts": "دیگر اسپیئر پارٹس", "Ask us about other motorcycle parts.": "دیگر موٹر سائیکل پارٹس کے بارے میں ہم سے پوچھیں۔",
    "Product images are illustrative samples. Replace them with Aqib Autos' actual product photographs before publishing.": "مصنوعات کی تصاویر صرف مثال کے لیے ہیں۔ شائع کرنے سے پہلے انہیں عقیب آٹوز کی اصل تصاویر سے تبدیل کریں۔",
    "A CLOSER LOOK": "ایک قریبی نظر", "SHOP": "دکان", "GALLERY": "گیلری",
    "Take a look at the shop and its products. Actual shop photographs can be added here.": "دکان اور اس کی مصنوعات دیکھیں۔ یہاں دکان کی اصل تصاویر شامل کی جا سکتی ہیں۔",
    "SHOWCASE": "نمائش", "Motorcycle & Parts": "موٹر سائیکل اور پارٹس", "DETAILS": "تفصیلات", "Made for the Ride": "بہترین سواری کے لیے", "QUALITY": "معیار", "Parts & Accessories": "پارٹس اور لوازمات",
    "Gallery currently uses sample images. Replace these with real photographs of Aqib Autos.": "گیلری میں فی الحال نمونہ تصاویر ہیں۔ انہیں عقیب آٹوز کی اصل تصاویر سے تبدیل کریں۔",
    "GET TO KNOW US": "ہمارے بارے میں جانیں", "ABOUT": "تعارف", "AQIB AUTOS": "عقیب آٹوز",
    "Your local destination for motorcycle spare parts in Uch Sharif.": "اوچ شریف میں موٹر سائیکل کے اسپیئر پارٹس کے لیے آپ کی مقامی دکان۔",
    "Aqib Autos is located at Hussaini Chowk, Uch Sharif. Get in touch with us to ask about motorcycle spare parts, product details and availability.": "عقیب آٹوز حسینی چوک، اوچ شریف میں واقع ہے۔ موٹر سائیکل کے اسپیئر پارٹس، تفصیلات اور دستیابی کے لیے ہم سے رابطہ کریں۔",
    "We offer a wide range of spare parts for Honda, Suzuki and Yamaha motorcycles at reasonable, competitive prices. Visit Aqib Autos at Hussaini Chowk, Uch Sharif, and find the parts you need.": "ہمارے پاس ہونڈا، سوزوکی اور یاماہا موٹر سائیکلوں کے مختلف اسپیئر پارٹس مناسب اور مسابقتی قیمتوں پر دستیاب ہیں۔ اپنی ضرورت کے پارٹس کے لیے عقیب آٹوز، حسینی چوک اوچ شریف تشریف لائیں۔",
    "Get in Touch": "رابطہ کریں", "WE'RE HERE TO HELP": "ہم آپ کی مدد کے لیے موجود ہیں", "GET IN": "رابطہ", "TOUCH": "کریں",
    "Have a question about a motorcycle spare part? Call, email or send us a WhatsApp message.": "موٹر سائیکل کے کسی اسپیئر پارٹ کے بارے میں سوال ہے؟ ہمیں کال کریں، ای میل کریں یا واٹس ایپ پیغام بھیجیں۔",
    "CALL US": "ہمیں کال کریں", "Tap to call": "کال کرنے کے لیے دبائیں", "WHATSAPP": "واٹس ایپ", "Chat with us": "ہم سے بات کریں",
    "EMAIL US": "ہمیں ای میل کریں", "Send an email": "ای میل بھیجیں", "VISIT OUR SHOP": "ہماری دکان پر آئیں", "Pakistan": "پاکستان", "Get Directions": "راستہ دیکھیں",
    "SEND AN INQUIRY": "سوال بھیجیں", "Fill in the form and continue to WhatsApp to send your message.": "فارم پُر کریں اور پیغام بھیجنے کے لیے واٹس ایپ پر جائیں۔",
    "Full Name": "پورا نام", "Your name": "اپنا نام لکھیں", "Phone Number": "فون نمبر", "Your phone number": "اپنا فون نمبر لکھیں", "Subject": "موضوع", "What are you looking for?": "آپ کیا تلاش کر رہے ہیں؟", "Message": "پیغام", "Write your message...": "اپنا پیغام لکھیں...",
    "Continue to WhatsApp": "واٹس ایپ پر جاری رکھیں", "This form opens WhatsApp with your inquiry. It does not store or submit information to a website server.": "یہ فارم آپ کے پیغام کے ساتھ واٹس ایپ کھولتا ہے۔ معلومات ویب سائٹ کے سرور پر محفوظ نہیں ہوتیں۔",
    "FIND OUR LOCATION": "ہماری جگہ تلاش کریں", "VISIT": "وزٹ کریں", "Open in Google Maps": "گوگل میپس میں کھولیں", "Hussaini Chowk, Uch Sharif, Pakistan": "حسینی چوک، اوچ شریف، پاکستان",
    "Your local motorcycle spare parts shop in Hussaini Chowk, Uch Sharif. Contact us for product inquiries.": "حسینی چوک، اوچ شریف میں موٹر سائیکل کے اسپیئر پارٹس کی آپ کی مقامی دکان۔ معلومات کے لیے رابطہ کریں۔",
    "Chat on WhatsApp": "واٹس ایپ پر بات کریں", "QUICK LINKS": "اہم لنکس", "FIND OUR SHOP": "ہماری دکان تلاش کریں",
    "Visit Aqib Autos in Uch Sharif or use Google Maps to get directions.": "اوچ شریف میں عقیب آٹوز تشریف لائیں یا راستہ معلوم کرنے کے لیے گوگل میپس استعمال کریں۔",
    "Aqib Autos. All Rights Reserved.": "عقیب آٹوز۔ جملہ حقوق محفوظ ہیں۔", "Designed & Developed by": "ڈیزائن اور ڈیولپمنٹ:",
    "/ BUILT FOR THE ROAD": "/ سڑک کے لیے تیار", "01 / SHOWCASE": "01 / نمائش", "02 / DETAILS": "02 / تفصیلات", "03 / QUALITY": "03 / معیار", "Uch Sharif, Pakistan": "اوچ شریف، پاکستان",
    "Please complete all fields before continuing.": "آگے بڑھنے سے پہلے تمام خانے پُر کریں۔", "Please enter a valid phone number.": "براہِ کرم درست فون نمبر درج کریں۔", "Opening WhatsApp with your inquiry...": "آپ کا پیغام واٹس ایپ پر کھولا جا رہا ہے۔"
  };
  const attributeTranslations = {
    "Open navigation menu": "نیویگیشن مینو کھولیں", "Close navigation menu": "نیویگیشن مینو بند کریں",
    "Previous gallery image": "گیلری کی پچھلی تصویر", "Next gallery image": "گیلری کی اگلی تصویر", "Close image preview": "تصویر کا پیش منظر بند کریں",
    "Back to top": "اوپر جائیں", "Chat with Aqib Autos on WhatsApp": "عقیب آٹوز سے واٹس ایپ پر رابطہ کریں", "Aqib Autos home": "عقیب آٹوز ہوم",
    "Aqib Autos location map": "عقیب آٹوز کا نقشہ", "Your name": "اپنا نام لکھیں", "Your phone number": "اپنا فون نمبر لکھیں",
    "What are you looking for?": "آپ کیا تلاش کر رہے ہیں؟", "Write your message...": "اپنا پیغام لکھیں..."
  };
  let currentLanguage = localStorage.getItem("aqibAutosLanguage") || "en";
  const translatePage = language => {
    currentLanguage = language;
    const urdu = language === "ur";
    document.documentElement.lang = urdu ? "ur" : "en";
    document.documentElement.dir = urdu ? "rtl" : "ltr";
    document.body.classList.toggle("urdu-language", urdu);
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      if (node.__aqibEnglishText === undefined) node.__aqibEnglishText = node.nodeValue;
      const original = node.__aqibEnglishText;
      const key = original.trim();
      if (!key) return;
      const translated = languageText[key];
      node.nodeValue = urdu && translated ? original.replace(key, translated) : original;
    });
    ["placeholder", "aria-label", "title"].forEach(attribute => {
      document.querySelectorAll("[" + attribute + "]").forEach(element => {
        const storageKey = "__aqibEnglish_" + attribute;
        if (element[storageKey] === undefined) element[storageKey] = element.getAttribute(attribute);
        const original = element[storageKey];
        element.setAttribute(attribute, urdu ? (attributeTranslations[original] || original) : original);
      });
    });
    document.title = urdu ? "عقیب آٹوز | اوچ شریف میں موٹر سائیکل اسپیئر پارٹس" : "Aqib Autos | Motorcycle Spare Parts in Uch Sharif";
    if (languageToggle) {
      languageToggle.querySelector(".language-toggle-label").textContent = urdu ? "English" : "اردو";
      languageToggle.setAttribute("aria-label", urdu ? "Switch language to English" : "Switch language to Urdu");
      languageToggle.setAttribute("title", urdu ? "Switch to English" : "اردو");
    }
    document.querySelectorAll(".whatsapp-product").forEach(link => {
      const product = link.closest(".product-card")?.querySelector("h3")?.textContent.trim() || "motorcycle spare parts";
      const message = urdu ? "السلام علیکم، مجھے " + product + " کے بارے میں معلومات درکار ہیں۔ براہِ کرم تفصیلات بتائیں۔" : "Assalam-o-Alaikum, I want to inquire about " + product + ". Please share details.";
      link.href = whatsappUrl(message);
    });
    localStorage.setItem("aqibAutosLanguage", language);
  };
  if (languageToggle) languageToggle.addEventListener("click", () => translatePage(currentLanguage === "en" ? "ur" : "en"));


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

    const productInquiry = currentLanguage === "ur"
      ? "السلام علیکم، مجھے " + productName + " کے بارے میں معلومات درکار ہیں۔ براہِ کرم تفصیلات بتائیں۔"
      : "Assalam-o-Alaikum, I want to inquire about " + productName + ". Please share details.";

    link.href = whatsappUrl(productInquiry);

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
        3000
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
    const inquiry = currentLanguage === "ur"
      ? ["السلام علیکم عقیب آٹوز،", "", "میں آپ کی ویب سائٹ کے ذریعے معلومات حاصل کرنا چاہتا ہوں۔", "نام: " + name, "فون: " + phone, "موضوع: " + subject, "پیغام: " + message].join("\n")
      : ["Assalam-o-Alaikum Aqib Autos,", "", "I would like to make an inquiry through your website.", "Name: " + name, "Phone: " + phone, "Subject: " + subject, "Message: " + message].join("\n");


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
