// ===================================
// JSON DATA LOADER - DYNAMIC CONTENT
// ===================================

/**
 * HOW TO USE GOOGLE DRIVE IMAGES:
 * 1. Upload image to Google Drive
 * 2. Right-click → Share → Anyone with the link can view
 * 3. Copy the file ID from the share link
 * 4. Use format: https://lh3.googleusercontent.com/d/YOUR_FILE_ID
 */

// Load Hero 3D Carousel Images
async function loadHeroCarousel() {
  try {
    const response = await fetch("data/hero-images.json");
    const data = await response.json();

    const carouselWrapper = document.querySelector(".carousel-3d-wrapper");
    const indicatorsContainer = document.getElementById("carouselIndicators");

    if (carouselWrapper && data.heroImages) {
      carouselWrapper.innerHTML = "";
      indicatorsContainer.innerHTML = "";

      const totalImages = data.heroImages.length;

      data.heroImages.forEach((img, index) => {
        // Create carousel item
        const carouselItem = document.createElement("div");
        carouselItem.className = "carousel-item-3d";
        if (index === 0) carouselItem.classList.add("active");

        const imgElement = document.createElement("img");
        imgElement.src = img.url;
        imgElement.alt = img.alt;
        imgElement.title = img.title || img.alt;

        imgElement.decoding = "async";
        if (index === 0) {
          imgElement.fetchPriority = "high";
        } else {
          imgElement.loading = "lazy";
        }

        imgElement.onerror = function () {
          console.error(`❌ Failed to load hero image: ${img.url}`);
          this.onerror = null;
          this.src = "pic/vikum.webp";
        };

        imgElement.onload = function () {
          console.log(`✅ Hero image loaded: ${img.title || img.alt}`);
        };

        carouselItem.appendChild(imgElement);
        carouselWrapper.appendChild(carouselItem);

        // Create indicator dot
        const indicator = document.createElement("div");
        indicator.className = "indicator-dot";
        if (index === 0) indicator.classList.add("active");
        indicator.setAttribute("data-index", index);
        indicatorsContainer.appendChild(indicator);
      });

      // Initialize 3D carousel after images are loaded
      if (typeof window.init3DCarousel === "function") {
        setTimeout(() => window.init3DCarousel(), 100);
      }
    }

    console.log("✅ Hero carousel loaded successfully");
  } catch (error) {
    console.error("❌ Error loading hero carousel:", error);
  }
}

// Load Portfolio/Experience Images
async function loadPortfolioData() {
  try {
    const response = await fetch("data/portfolio.json");
    const data = await response.json();

    // Load Freelance Design Gallery
    const freelanceGallery = document.querySelector("#freelance-gallery");
    if (freelanceGallery && data.freelanceDesign) {
      const experience = data.freelanceDesign;

      const expBlock = freelanceGallery.closest(".experience-block");
      if (expBlock) {
        expBlock.querySelector(
          "h3"
        ).innerHTML = `<i class='bx bxs-palette'></i> ${experience.title}`;
        expBlock.querySelector(
          ".exp-duration"
        ).textContent = `${experience.company} | ${experience.duration}`;
        expBlock.querySelector(".exp-description").textContent =
          experience.description;
      }

      freelanceGallery.innerHTML = "";
      experience.images.forEach((img, index) => {
        const imgElement = document.createElement("img");
        imgElement.src = img.url;
        imgElement.alt = img.alt;
        imgElement.title = img.title || img.alt;
        imgElement.className = "gallery-item";
        imgElement.loading = "lazy";
        imgElement.decoding = "async";
        imgElement.setAttribute("data-aos", "fade-up");
        imgElement.setAttribute("data-aos-delay", (index * 100).toString());

        imgElement.onerror = function () {
          console.error(`❌ Failed to load image: ${img.url}`);
        };

        imgElement.onload = function () {
          console.log(`✅ Image loaded: ${img.title || img.alt}`);
        };

        freelanceGallery.appendChild(imgElement);
      });
    }

    // Load Barista Gallery
    const baristaGallery = document.querySelector("#barista-gallery");
    if (baristaGallery && data.barista) {
      const experience = data.barista;

      const expBlock = baristaGallery.closest(".experience-block");
      if (expBlock) {
        expBlock.querySelector(
          "h3"
        ).innerHTML = `<i class='bx bxs-coffee'></i> ${experience.title}`;
        expBlock.querySelector(
          ".exp-duration"
        ).textContent = `${experience.company} | ${experience.duration}`;
        expBlock.querySelector(".exp-description").textContent =
          experience.description;
      }

      baristaGallery.innerHTML = "";
      experience.images.forEach((img, index) => {
        const imgElement = document.createElement("img");
        imgElement.src = img.url;
        imgElement.alt = img.alt;
        imgElement.title = img.title || img.alt;
        imgElement.className = "gallery-item";
        imgElement.loading = "lazy";
        imgElement.decoding = "async";
        imgElement.setAttribute("data-aos", "fade-up");
        imgElement.setAttribute("data-aos-delay", (index * 100).toString());

        imgElement.onerror = function () {
          console.error(`❌ Failed to load image: ${img.url}`);
        };

        imgElement.onload = function () {
          console.log(`✅ Image loaded: ${img.title || img.alt}`);
        };

        baristaGallery.appendChild(imgElement);
      });
    }

    console.log("✅ Portfolio data loaded successfully");
  } catch (error) {
    console.error("❌ Error loading portfolio data:", error);
  }
}

// Load Projects/Work Section
async function loadProjectsData() {
  try {
    const response = await fetch("data/projects.json");
    const data = await response.json();

    const bentoGrid = document.querySelector(".bento-grid");
    if (bentoGrid && data.projects) {
      bentoGrid.innerHTML = "";

      data.projects.forEach((project, index) => {
        const projectCard = document.createElement("div");
        projectCard.className = `glass-card spotlight-card project-card ${project.size} fade-on-scroll`;
        projectCard.setAttribute("data-aos", "fade-up");
        projectCard.setAttribute("data-aos-delay", (index * 100).toString());

        if (project.image) {
          projectCard.style.backgroundImage = `linear-gradient(to bottom, rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.8)), url('${project.image}')`;
          projectCard.style.backgroundSize = "cover";
          projectCard.style.backgroundPosition = "center";
        }

        const badgeColorClass = project.badge || "blue";

        let cardHTML = `
          <div class="card-content">
            <span class="badge ${badgeColorClass}">${project.category}</span>
            <h3>${project.title}</h3>
            <p>${project.description}</p>
        `;

        if (project.github || project.demo) {
          cardHTML += `<div class="card-links">`;
          if (project.github) {
            cardHTML += `<a href="${project.github}" target="_blank" rel="noopener noreferrer" title="GitHub"><i class='bx bxl-github'></i></a>`;
          }
          if (project.demo) {
            cardHTML += `<a href="${project.demo}" target="_blank" rel="noopener noreferrer" title="Live Demo"><i class='bx bx-link-external'></i></a>`;
          }
          cardHTML += `</div>`;
        }

        cardHTML += `
          </div>
          <div class="card-glow ${badgeColorClass}-glow"></div>
        `;

        projectCard.innerHTML = cardHTML;
        bentoGrid.appendChild(projectCard);
      });
    }

    console.log("✅ Projects data loaded successfully");
  } catch (error) {
    console.error("❌ Error loading projects data:", error);
  }
}

// Load Education Section
async function loadEducationData() {
  try {
    const response = await fetch("data/education.json");
    const data = await response.json();

    const educationGrid = document.querySelector(".education-grid");
    if (educationGrid && data.education) {
      educationGrid.innerHTML = "";

      data.education.forEach((edu, index) => {
        const eduCard = document.createElement("div");
        eduCard.className = `edu-card glass-card fade-on-scroll ${
          edu.featured ? "featured" : ""
        }`;
        eduCard.setAttribute("data-aos", "zoom-in");
        eduCard.setAttribute("data-aos-delay", ((index + 1) * 100).toString());

        let cardHTML = `
          <div class="edu-logo">
            <img src="${edu.logo}" alt="${edu.institution}" loading="lazy" decoding="async" />
          </div>
          <div class="edu-content">
            <h3>${edu.institution}</h3>
            <p class="edu-achievement">${edu.achievement}</p>
            <p class="edu-description">${edu.description}</p>
        `;

        if (edu.badge) {
          cardHTML += `<span class="badge-highlight">${edu.badge}</span>`;
        }

        cardHTML += `</div>`;

        eduCard.innerHTML = cardHTML;
        educationGrid.appendChild(eduCard);
      });
    }

    console.log("✅ Education data loaded successfully");
  } catch (error) {
    console.error("❌ Error loading education data:", error);
  }
}

// Load Featured Events Section
async function loadEventsData() {
  try {
    const response = await fetch("data/events.json");
    const data = await response.json();

    const eventsContainer = document.getElementById("eventsContainer");
    if (eventsContainer && data.events) {
      eventsContainer.innerHTML = "";

      data.events.forEach((event, index) => {
        const eventBlock = document.createElement("div");
        eventBlock.className = "event-block fade-on-scroll";
        eventBlock.setAttribute("data-aos", "fade-up");
        eventBlock.setAttribute("data-aos-delay", (index * 100).toString());

        let eventHTML = `
          <div class="event-header">
            <div class="event-info">
              <h3>${event.title}</h3>
              <div class="event-meta">
                <span class="event-org"><i class='bx bx-buildings'></i> ${event.organization}</span>
                <span class="event-date"><i class='bx bx-calendar'></i> ${event.date}</span>
                <span class="event-role"><i class='bx bx-user-check'></i> ${event.role}</span>
              </div>
              <p class="event-desc">${event.description}</p>
            </div>
          </div>
          <div class="event-gallery">
        `;

        event.images.forEach((img, imgIndex) => {
          eventHTML += `
            <div class="event-img-wrapper" data-aos="zoom-in" data-aos-delay="${
              (imgIndex + 1) * 100
            }">
              <img 
                src="${img.url}" 
                alt="${img.alt}" 
                title="${img.title}"
                class="event-img"
                loading="lazy"
                decoding="async"
                onerror="this.onerror=null;this.src='pic/vkc.webp'"
              />
              <div class="event-img-overlay">
                <span>${img.title}</span>
              </div>
            </div>
          `;
        });

        eventHTML += `
          </div>
        `;

        eventBlock.innerHTML = eventHTML;
        eventsContainer.appendChild(eventBlock);
      });
    }

    console.log("✅ Events data loaded successfully");
  } catch (error) {
    console.error("❌ Error loading events data:", error);
  }
}

// ===================================
// LOAD SPORTS DATA
// ===================================
async function loadSportsData() {
  try {
    const response = await fetch("data/sports.json");
    const data = await response.json();

    const sportsContainer = document.getElementById("sportsContainer");
    if (!sportsContainer || !data.sports) {
      console.warn("⚠️ Sports container or data not found");
      return;
    }

    sportsContainer.innerHTML = "";

    data.sports.forEach((sport, index) => {
      const sportBlock = document.createElement("div");
      sportBlock.className = "sport-block glass-card";
      sportBlock.setAttribute("data-aos", "fade-up");
      sportBlock.setAttribute("data-aos-delay", (index + 1) * 100);

      let sportHTML = `
        <div class="sport-header">
          <div class="sport-info">
            <div class="sport-title-row">
              <h3>${sport.title}</h3>
              <span class="sport-level">${sport.level}</span>
            </div>
            <div class="sport-meta">
              <span class="sport-category"><i class='bx bx-trophy'></i> ${sport.category}</span>
            </div>
            <p class="sport-desc">${sport.description}</p>
          </div>
        </div>
        <div class="sport-gallery">
      `;

      sport.images.forEach((img, imgIndex) => {
        sportHTML += `
          <div class="sport-img-wrapper" data-aos="zoom-in" data-aos-delay="${
            (imgIndex + 1) * 100
          }">
            <img 
              src="${img.url}" 
              alt="${img.alt}" 
              title="${img.title}"
              class="sport-img"
              loading="lazy"
              decoding="async"
              onerror="this.onerror=null;this.src='pic/vkc.webp'"
            />
            <div class="sport-img-overlay">
              <span>${img.title}</span>
            </div>
          </div>
        `;
      });

      sportHTML += `
        </div>
      `;

      sportBlock.innerHTML = sportHTML;
      sportsContainer.appendChild(sportBlock);
    });

    console.log("✅ Sports data loaded successfully");
  } catch (error) {
    console.error("❌ Error loading sports data:", error);
  }
}

// Initialize all dynamic content
async function initializeDynamicContent() {
  console.log("🚀 Loading dynamic content from JSON...");

  await Promise.allSettled([
    loadHeroCarousel(),
    loadPortfolioData(),
    loadProjectsData(),
    loadEducationData(),
    loadEventsData(),
    loadSportsData(),
  ]);

  // Reinitialize AOS and dynamic element listeners after content is loaded
  if (typeof AOS !== "undefined") {
    AOS.refresh();
  }
  if (typeof window.refreshDynamicElements === "function") {
    window.refreshDynamicElements();
  }

  console.log("✅ All dynamic content loaded!");
}

// Load when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeDynamicContent);
} else {
  initializeDynamicContent();
}

// Export for manual reload if needed
window.reloadHeroCarousel = loadHeroCarousel;
window.reloadPortfolio = loadPortfolioData;
window.reloadProjects = loadProjectsData;
window.reloadEducation = loadEducationData;
window.reloadEvents = loadEventsData;
window.reloadSports = loadSportsData;
window.reloadAllContent = initializeDynamicContent;
