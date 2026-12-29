// ===================================
// GAMING GLOW CURSOR (Simplified)
// ===================================

// Create single cursor element (desktop pointer-fine only)
const gamingCursor = document.createElement("div");
gamingCursor.className = "gaming-cursor";
const isTouchOnly =
  window.matchMedia &&
  window.matchMedia("(hover: none), (pointer: coarse)").matches;
if (!isTouchOnly) {
  document.body.appendChild(gamingCursor);

  // Track mouse position and update cursor instantly (no delay)
  document.addEventListener("mousemove", (e) => {
    gamingCursor.style.left = e.clientX + "px";
    gamingCursor.style.top = e.clientY + "px";
  });

  // Delegated hover effects so dynamic JSON elements also trigger hover state
  const interactiveSelector =
    "a, button, .btn-primary, .btn-secondary, .glass-card, .carousel-btn, .nav-links a, input, textarea";

  document.addEventListener("mouseover", (e) => {
    if (e.target.closest && e.target.closest(interactiveSelector)) {
      gamingCursor.classList.add("hover");
    }
  });

  document.addEventListener("mouseout", (e) => {
    if (e.target.closest && e.target.closest(interactiveSelector)) {
      gamingCursor.classList.remove("hover");
    }
  });

  // Click effect
  document.addEventListener("mousedown", () => {
    gamingCursor.classList.add("click");
  });

  document.addEventListener("mouseup", () => {
    gamingCursor.classList.remove("click");
  });

  // Text selection cursor
  document.addEventListener("selectstart", () => {
    gamingCursor.classList.add("text-select");
  });

  document.addEventListener("mouseup", () => {
    gamingCursor.classList.remove("text-select");
  });

  // Hide cursor when leaving window
  document.addEventListener("mouseleave", () => {
    gamingCursor.style.opacity = "0";
  });

  document.addEventListener("mouseenter", () => {
    gamingCursor.style.opacity = "1";
  });
}

console.log("🎮 Gaming Cursor Activated!");

// ===================================
// MODERN LOADING SCREEN (Fast & Non-Blocking)
// ===================================

let loaderDismissed = false;
function dismissLoader() {
  if (loaderDismissed) return;
  loaderDismissed = true;
  const loader = document.getElementById("loader");
  if (loader) loader.classList.add("hidden");
  document.body.style.overflow = "auto";
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => setTimeout(dismissLoader, 450));
} else {
  setTimeout(dismissLoader, 450);
}
// Safety fallback so loader can never get stuck
setTimeout(dismissLoader, 1000);

// ===================================
// MODERN UI ENHANCEMENTS
// ===================================

// Progress Bar
const progressBar = document.createElement("div");
progressBar.className = "progress-bar";
document.body.appendChild(progressBar);

window.addEventListener("scroll", () => {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  const scrollHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;
  const scrollPercentage = (scrollTop / scrollHeight) * 100;
  progressBar.style.transform = `scaleX(${scrollPercentage / 100})`;
});

// Magnetic Card Effect
document.querySelectorAll(".glass-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  });
});

// Smooth Navbar Scroll Effect
let lastScroll = 0;
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll > 100) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  lastScroll = currentScroll;
});

// Parallax Effect for Hero (scoped strictly to hero heading so Contact heading is never displaced)
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset;
  const parallaxElements = document.querySelectorAll(".hero-content h1");

  parallaxElements.forEach((el) => {
    const speed = 0.5;
    el.style.transform = `translateY(${scrolled * speed}px)`;
  });
});

// ===================================
// INITIALIZE AOS ANIMATIONS
// ===================================

if (typeof AOS !== "undefined") {
  AOS.init({
    duration: 1000,
    easing: "ease-out-cubic",
    once: true,
    mirror: false,
    offset: 120,
    delay: 50,
  });
}

// ===================================
// PARTICLES.JS CONFIGURATION
// ===================================

if (typeof particlesJS !== "undefined") {
  particlesJS("particles-js", {
    particles: {
      number: {
        value: 80,
        density: {
          enable: true,
          value_area: 800,
        },
      },
      color: {
        value: ["#00d2ff", "#9d00ff", "#6366f1"],
      },
      shape: {
        type: "circle",
        stroke: {
          width: 0,
          color: "#000000",
        },
      },
      opacity: {
        value: 0.5,
        random: false,
        anim: {
          enable: true,
          speed: 1,
          opacity_min: 0.1,
          sync: false,
        },
      },
      size: {
        value: 3,
        random: true,
        anim: {
          enable: true,
          speed: 2,
          size_min: 0.1,
          sync: false,
        },
      },
      line_linked: {
        enable: true,
        distance: 150,
        color: "#00d2ff",
        opacity: 0.2,
        width: 1,
      },
      move: {
        enable: true,
        speed: 2,
        direction: "none",
        random: false,
        straight: false,
        out_mode: "out",
        bounce: false,
        attract: {
          enable: false,
          rotateX: 600,
          rotateY: 1200,
        },
      },
    },
    interactivity: {
      detect_on: "canvas",
      events: {
        onhover: {
          enable: true,
          mode: "grab",
        },
        onclick: {
          enable: true,
          mode: "push",
        },
        resize: true,
      },
      modes: {
        grab: {
          distance: 140,
          line_linked: {
            opacity: 0.5,
          },
        },
        push: {
          particles_nb: 4,
        },
      },
    },
    retina_detect: true,
  });
}

// ===================================
// SMOOTH SCROLL NAVIGATION
// ===================================

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// ===================================
// NAVBAR SCROLL EFFECT (Enhanced with hide/show)
// ===================================

let lastScrollTop = 0;

// ===================================
// FADE ON SCROLL ANIMATION
// ===================================

const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all fade-on-scroll elements
document.querySelectorAll(".fade-on-scroll").forEach((element) => {
  element.style.opacity = "0";
  element.style.transform = "translateY(50px)";
  element.style.transition = "opacity 0.8s ease, transform 0.8s ease";
  observer.observe(element);
});

// ===================================
// MOBILE MENU TOGGLE
// ===================================

const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");
const navBar = document.querySelector(".navbar");

if (hamburger) {
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");

    // Create/toggle mobile menu
    let mobileMenu = document.querySelector(".mobile-menu");

    if (!mobileMenu) {
      mobileMenu = document.createElement("div");
      mobileMenu.className = "mobile-menu";
      mobileMenu.innerHTML = navLinks.innerHTML;
      navBar.appendChild(mobileMenu);

      // Add click handlers to mobile menu links
      mobileMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          hamburger.classList.remove("active");
          mobileMenu.classList.remove("active");
        });
      });
    }

    mobileMenu.classList.toggle("active");
  });
}

// ===================================
// PARALLAX EFFECT FOR HERO
// ===================================

window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset;
  const meshGradient1 = document.querySelector(".mesh-gradient-1");
  const meshGradient2 = document.querySelector(".mesh-gradient-2");

  if (meshGradient1) {
    meshGradient1.style.transform = `translateY(${scrolled * 0.5}px)`;
  }

  if (meshGradient2) {
    meshGradient2.style.transform = `translateY(${scrolled * 0.3}px)`;
  }
});

// ===================================
// SPOTLIGHT EFFECT ON GLASS CARDS
// ===================================

const spotlightCards = document.querySelectorAll(".spotlight-card");

spotlightCards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  });

  card.addEventListener("mouseleave", () => {
    card.style.setProperty("--mouse-x", "50%");
    card.style.setProperty("--mouse-y", "50%");
  });
});

// ===================================
// SKILL ANIMATION ON HOVER
// ===================================

const skillItems = document.querySelectorAll(".skill-item");

skillItems.forEach((item) => {
  item.addEventListener("mouseenter", () => {
    // Remove animation from all items
    skillItems.forEach((i) => (i.style.animation = "none"));

    // Apply animation to hovered item
    item.style.animation = "pulse 0.6s ease-out";
  });
});

// Add pulse animation to CSS
const style = document.createElement("style");
style.textContent = `
    @keyframes pulse {
        0% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.1);
        }
        100% {
            transform: scale(1);
        }
    }
    
    .mobile-menu {
        display: none;
        position: fixed;
        top: 70px;
        left: 50%;
        transform: translateX(-50%);
        width: 90%;
        max-width: 400px;
        background: linear-gradient(135deg, rgba(3, 3, 5, 0.98) 0%, rgba(10, 10, 15, 0.95) 100%);
        backdrop-filter: blur(20px) saturate(180%);
        -webkit-backdrop-filter: blur(20px) saturate(180%);
        border: 1px solid rgba(0, 210, 255, 0.2);
        border-radius: 20px;
        padding: 15px 0;
        list-style: none;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5), 0 0 20px rgba(0, 210, 255, 0.1);
        z-index: 99;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .mobile-menu.active {
        display: flex;
        flex-direction: column;
        opacity: 1;
        visibility: visible;
        animation: slideDown 0.3s ease-out;
    }
    
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateX(-50%) translateY(-10px);
        }
        to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
    }
    
    .mobile-menu a {
        padding: 14px 25px;
        color: rgba(255, 255, 255, 0.8);
        text-decoration: none;
        transition: all 0.3s ease;
        display: block;
        font-size: 0.95rem;
        font-weight: 500;
        border-left: 3px solid transparent;
        position: relative;
    }
    
    .mobile-menu a::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        width: 3px;
        background: linear-gradient(180deg, var(--accent-cyan), var(--accent-violet));
        transform: scaleY(0);
        transition: transform 0.3s ease;
    }
    
    .mobile-menu a:hover {
        color: white;
        background: rgba(0, 210, 255, 0.08);
        padding-left: 28px;
    }
    
    .mobile-menu a:hover::before {
        transform: scaleY(1);
    }
    
    .mobile-menu a:active {
        background: rgba(0, 210, 255, 0.15);
        transform: scale(0.98);
    }
    
    .hamburger.active span:nth-child(1) {
        transform: rotate(45deg) translateY(8px);
        background: var(--accent-cyan);
    }
    
    .hamburger.active span:nth-child(2) {
        opacity: 0;
        transform: translateX(-20px);
    }
    
    .hamburger.active span:nth-child(3) {
        transform: rotate(-45deg) translateY(-8px);
        background: var(--accent-cyan);
    }
`;
document.head.appendChild(style);

// ===================================
// ACTIVE NAV LINK INDICATOR
// ===================================

const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navItems.forEach((item) => {
    item.classList.remove("active");
    if (current && item.getAttribute("href").slice(1) === current) {
      item.classList.add("active");
    }
  });
});

// ===================================
// ADD ACTIVE NAV LINK STYLING
// ===================================

const navStyle = document.createElement("style");
navStyle.textContent = `
    .nav-links a.active {
        color: white;
    }
    
    .nav-links a.active::after {
        width: 100%;
    }
`;
document.head.appendChild(navStyle);

// ===================================
// LAZY LOADING FOR IMAGES
// ===================================

if ("IntersectionObserver" in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src || img.src;
        img.classList.add("loaded");
        observer.unobserve(img);
      }
    });
  });

  document.querySelectorAll("img").forEach((img) => imageObserver.observe(img));
}

// ===================================
// SMOOTH PAGE TRANSITIONS
// ===================================

window.addEventListener("load", () => {
  document.body.style.opacity = "1";
});

// ===================================
// CONTACT FORM VALIDATION (if needed)
// ===================================

function validateForm() {
  const email = document.getElementById("email");
  const message = document.getElementById("message");

  if (!email || !message) return true;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email.value)) {
    alert("Please enter a valid email address");
    return false;
  }

  if (message.value.trim().length < 10) {
    alert("Message should be at least 10 characters long");
    return false;
  }

  return true;
}

// ===================================
// COPY TO CLIPBOARD FUNCTIONALITY
// ===================================

function copyToClipboard(text) {
  navigator.clipboard
    .writeText(text)
    .then(() => {
      alert("Copied to clipboard!");
    })
    .catch((err) => {
      console.error("Failed to copy:", err);
    });
}

// ===================================
// SCROLL TO TOP BUTTON
// ===================================

const scrollToTopBtn = document.createElement("button");
scrollToTopBtn.id = "scrollToTop";
scrollToTopBtn.innerHTML = '<i class="bx bx-chevron-up"></i>';
scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 105px;
    right: 35px;
    width: 50px;
    height: 50px;
    background: rgba(0, 210, 255, 0.1);
    border: 1px solid rgba(0, 210, 255, 0.3);
    color: #00d2ff;
    border-radius: 50%;
    cursor: pointer;
    font-size: 1.5rem;
    display: none;
    align-items: center;
    justify-content: center;
    transition: all 0.3s;
    z-index: 50;
    backdrop-filter: blur(12px);
`;

document.body.appendChild(scrollToTopBtn);

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 300) {
    scrollToTopBtn.style.display = "flex";
  } else {
    scrollToTopBtn.style.display = "none";
  }
});

scrollToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

scrollToTopBtn.addEventListener("mouseenter", () => {
  scrollToTopBtn.style.background = "rgba(0, 210, 255, 0.2)";
  scrollToTopBtn.style.transform = "translateY(-5px)";
});

scrollToTopBtn.addEventListener("mouseleave", () => {
  scrollToTopBtn.style.background = "rgba(0, 210, 255, 0.1)";
  scrollToTopBtn.style.transform = "translateY(0)";
});

// ===================================
// PAGE LOAD ANIMATION
// ===================================

document.addEventListener("DOMContentLoaded", () => {
  // Fade in hero content
  const heroContent = document.querySelector(".hero-content");
  if (heroContent) {
    heroContent.style.opacity = "1";
  }
});

// ===================================
// CHATBOT INTEGRATION - TAWK.TO
// ===================================

const chatBotBtn = document.getElementById("chatBotBtn");

// Tawk.to Live Chat Integration - Lazy-loaded so it never slows initial page load
var Tawk_API = Tawk_API || {},
  Tawk_LoadStart = new Date();
let tawkLoaded = false;
let tawkOpenPending = false;

function loadTawk() {
  if (tawkLoaded) return;
  tawkLoaded = true;
  var s1 = document.createElement("script"),
    s0 = document.getElementsByTagName("script")[0];
  s1.async = true;
  s1.src = "https://embed.tawk.to/6915034075d117195ac0c166/1j9t19dbm";
  s1.charset = "UTF-8";
  s1.setAttribute("crossorigin", "*");
  s0.parentNode.insertBefore(s1, s0);
}

window.addEventListener("load", () => {
  setTimeout(loadTawk, 2500);
});

// Hide Tawk.to default bubble widget
Tawk_API.onLoad = function () {
  Tawk_API.hideWidget();
  if (tawkOpenPending && Tawk_API.maximize) {
    tawkOpenPending = false;
    Tawk_API.maximize();
  }
};

// Custom Chat Button to open Tawk.to widget
if (chatBotBtn) {
  chatBotBtn.addEventListener("click", function () {
    // Hide notification badge on first click
    this.classList.add("badge-hidden");

    // Load Tawk.to immediately if not yet loaded
    if (!tawkLoaded) {
      tawkOpenPending = true;
      loadTawk();
      return;
    }

    // Check if Tawk.to is loaded and maximize the chat widget
    if (typeof Tawk_API !== "undefined" && Tawk_API.maximize) {
      Tawk_API.maximize();
    } else {
      tawkOpenPending = true;
    }
  });
}

// ===================================
// 3D CAROUSEL FUNCTIONALITY
// ===================================

window.init3DCarousel = function () {
  const carouselWrapper = document.querySelector(".carousel-3d-wrapper");
  const carouselItems = document.querySelectorAll(".carousel-item-3d");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const indicators = document.querySelectorAll(".indicator-dot");

  if (!carouselWrapper || carouselItems.length === 0) return;

  let currentIndex = 0;
  const totalItems = carouselItems.length;
  const angleStep = 360 / totalItems;
  let isAnimating = false;
  let autoRotateInterval;

  // Calculate 3D positions
  function updateCarousel(smooth = true) {
    if (isAnimating && smooth) return;
    isAnimating = true;

    carouselItems.forEach((item, index) => {
      const angle = angleStep * (index - currentIndex);
      const radians = (angle * Math.PI) / 180;

      // Calculate 3D positions (280px desktop preserves exact original look)
      const radius = window.innerWidth <= 480 ? 120 : window.innerWidth <= 768 ? 170 : 280; // Distance from center
      const x = Math.sin(radians) * radius;
      const z = Math.cos(radians) * radius;
      const scale = 0.6 + ((z + radius) / (radius * 2)) * 0.4; // Scale based on depth
      const opacity = 0.4 + ((z + radius) / (radius * 2)) * 0.6;

      // Apply transforms
      item.style.transform = `
        translateX(${x}px) 
        translateZ(${z}px) 
        scale(${scale})
      `;
      item.style.opacity = opacity;
      item.style.zIndex = Math.floor(z + radius);

      // Mark active item (front center)
      if (index === currentIndex) {
        item.classList.add("active");
      } else {
        item.classList.remove("active");
      }
    });

    // Update indicators
    indicators.forEach((dot, index) => {
      if (index === currentIndex) {
        dot.classList.add("active");
      } else {
        dot.classList.remove("active");
      }
    });

    if (smooth) {
      setTimeout(() => {
        isAnimating = false;
      }, 800);
    } else {
      isAnimating = false;
    }
  }

  // Navigate to specific index
  function goToSlide(index) {
    if (isAnimating) return;
    currentIndex = (index + totalItems) % totalItems;
    updateCarousel(true);
    resetAutoRotate();
  }

  // Previous slide
  function prevSlide() {
    goToSlide(currentIndex - 1);
  }

  // Next slide
  function nextSlide() {
    goToSlide(currentIndex + 1);
  }

  // Auto-rotate functionality
  function startAutoRotate() {
    autoRotateInterval = setInterval(() => {
      nextSlide();
    }, 4000); // Rotate every 4 seconds
  }

  function stopAutoRotate() {
    if (autoRotateInterval) {
      clearInterval(autoRotateInterval);
    }
  }

  function resetAutoRotate() {
    stopAutoRotate();
    startAutoRotate();
  }

  // Event Listeners
  if (prevBtn) {
    prevBtn.addEventListener("click", prevSlide);
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", nextSlide);
  }

  // Indicator dots click
  indicators.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      goToSlide(index);
    });
  });

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      prevSlide();
    } else if (e.key === "ArrowRight") {
      nextSlide();
    }
  });

  // Click on carousel items to navigate
  carouselItems.forEach((item, index) => {
    item.addEventListener("click", () => {
      if (index !== currentIndex) {
        goToSlide(index);
      }
    });
  });

  // Pause on hover, resume on leave
  carouselWrapper.addEventListener("mouseenter", stopAutoRotate);
  carouselWrapper.addEventListener("mouseleave", startAutoRotate);

  // Touch/Swipe support for mobile
  let touchStartX = 0;
  let touchEndX = 0;

  carouselWrapper.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
      stopAutoRotate();
    },
    { passive: true }
  );

  carouselWrapper.addEventListener(
    "touchend",
    (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
      startAutoRotate();
    },
    { passive: true }
  );

  function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
  }

  // Initialize carousel
  updateCarousel(false);
  startAutoRotate();

  console.log("✅ 3D Carousel initialized with " + totalItems + " images");
};

// ===================================
// MODERN MOBILE MENU FUNCTIONALITY
// ===================================

const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileFullscreenMenu = document.getElementById("mobileFullscreenMenu");
const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

// Toggle mobile menu
if (mobileMenuBtn && mobileFullscreenMenu) {
  mobileMenuBtn.addEventListener("click", () => {
    mobileMenuBtn.classList.toggle("active");
    mobileFullscreenMenu.classList.toggle("active");

    // Prevent body scroll when menu is open
    if (mobileFullscreenMenu.classList.contains("active")) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  });

  // Close menu when clicking a link
  mobileNavLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenuBtn.classList.remove("active");
      mobileFullscreenMenu.classList.remove("active");
      document.body.style.overflow = "";
    });
  });

  // Close menu when clicking contact button
  const mobileContactBtn = document.querySelector(".mobile-contact-btn");
  if (mobileContactBtn) {
    mobileContactBtn.addEventListener("click", () => {
      mobileMenuBtn.classList.remove("active");
      mobileFullscreenMenu.classList.remove("active");
      document.body.style.overflow = "";
    });
  }

  // Close menu on escape key
  document.addEventListener("keydown", (e) => {
    if (
      e.key === "Escape" &&
      mobileFullscreenMenu.classList.contains("active")
    ) {
      mobileMenuBtn.classList.remove("active");
      mobileFullscreenMenu.classList.remove("active");
      document.body.style.overflow = "";
    }
  });
}

// Refresh dynamic elements injected by json-loader.js
window.refreshDynamicElements = function () {
  document.querySelectorAll(".fade-on-scroll").forEach((element) => {
    if (!element.dataset.scrollObserved) {
      element.dataset.scrollObserved = "true";
      element.style.opacity = "0";
      element.style.transform = "translateY(50px)";
      element.style.transition = "opacity 0.8s ease, transform 0.8s ease";
      observer.observe(element);
    }
  });

  document.querySelectorAll(".glass-card, .spotlight-card").forEach((card) => {
    if (!card.dataset.spotlightBound) {
      card.dataset.spotlightBound = "true";
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);
      });
      card.addEventListener("mouseleave", () => {
        card.style.setProperty("--mouse-x", "50%");
        card.style.setProperty("--mouse-y", "50%");
      });
    }
  });
};

// ===================================
// CONSOLE WELCOME MESSAGE
// ===================================

console.log(
  "%c🌌 Welcome to Vikum Kalhara's Portfolio! 🌌",
  "font-size: 20px; color: #00d2ff; font-weight: bold; text-shadow: 0 0 10px #00d2ff;"
);
console.log(
  "%cLet's create something extraordinary together! ✨",
  "font-size: 14px; color: #9d00ff; font-weight: bold;"
);
console.log(
  "Contact: Vikumkalhara16@gmail.com | GitHub: Sl-master123 | Domain: vikumkalhara.com.lk"
);
