

// Initialize particles.js for background effect
document.addEventListener("DOMContentLoaded", () => {
  if (window.particlesJS) {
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
          value: "#4ECDC4",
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
          random: true,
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
          color: "#4ECDC4",
          opacity: 0.2,
          width: 1,
        },
        move: {
          enable: true,
          speed: 1,
          direction: "none",
          random: true,
          straight: false,
          out_mode: "out",
          bounce: false,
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
              opacity: 0.8,
            },
          },
          push: {
            particles_nb: 4,
          },
        },
      },
      retina_detect: true,
    })
  }

  // Mobile menu toggle
  const hamburger = document.querySelector(".hamburger")
  const navLinks = document.querySelector(".nav-links")

  if (hamburger) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active")
      navLinks.classList.toggle("active")
    })
  }

  // Close mobile menu when a link is clicked
  const navItems = document.querySelectorAll(".nav-links a")
  navItems.forEach((item) => {
    item.addEventListener("click", () => {
      hamburger.classList.remove("active")
      navLinks.classList.remove("active")
    })
  })

  // Animate timeline items on scroll
  const timelineItems = document.querySelectorAll(".timeline-item")

  const animateOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.8

    timelineItems.forEach((item) => {
      const itemTop = item.getBoundingClientRect().top

      if (itemTop < triggerBottom) {
        item.classList.add("show")
      }
    })
  }

  window.addEventListener("scroll", animateOnScroll)
  animateOnScroll()

  // Project modal functionality
  const projectCards = document.querySelectorAll(".project-card")
  const modal = document.getElementById("project-modal")
  const modalBody = document.getElementById("modal-body")
  const closeModal = document.querySelector(".close-modal")
  let activeModalSwiper = null

  const hideProjectModal = () => {
    if (!modal || !modal.classList.contains("show")) return
    modal.classList.remove("show")
    setTimeout(() => {
      modal.style.display = "none"
      document.body.style.overflow = "auto"
      if (activeModalSwiper) {
        activeModalSwiper.destroy(true, true)
        activeModalSwiper = null
      }
    }, 300)
  }

  // Prevent clicking external links inside cards from opening the modal
  document.querySelectorAll(".project-card a").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.stopPropagation()
    })
  })

  // Open modal with project details
  projectCards.forEach((card) => {
    card.addEventListener("click", () => {
      const projectId = card.getAttribute("data-id")
      const project = window.projectDetails ? window.projectDetails[projectId] : null

      if (project) {
        const actionsHtml = project.links && project.links.length
          ? `<div class="modal-actions">
              ${project.links
                .map(
                  (link) => `
                <a href="${link.url}" class="project-btn" target="_blank" rel="noopener noreferrer">
                  ${link.iconHtml} <span>${link.label}</span>
                </a>
              `,
                )
                .join("")}
            </div>`
          : ""

        const content = `
          ${project.category ? `<span class="project-category">${project.category}</span>` : ""}
          <h2 class="modal-title">${project.title}</h2>
          <p class="modal-description">${project.description}</p>
          
          <div class="swiper">
            <div class="swiper-wrapper">
              ${project.images
                .map(
                  (img) => `
                <div class="swiper-slide">
                  <img src="${img}" alt="${project.title}">
                </div>
              `,
                )
                .join("")}
            </div>
            <div class="swiper-pagination"></div>
            <div class="swiper-button-prev"></div>
            <div class="swiper-button-next"></div>
          </div>
          
          <h3 class="modal-section-title">${window.i18n ? window.i18n.t("modal.features") : "Características"}</h3>
          <ul class="modal-features">
            ${project.features.map((feature) => `<li>${feature}</li>`).join("")}
          </ul>
          
          <h3 class="modal-section-title">${window.i18n ? window.i18n.t("modal.technologies") : "Tecnologías"}</h3>
          <div class="modal-techs">
            ${project.technologies.map((tech) => `<span class="tech-badge">${tech}</span>`).join("")}
          </div>
          ${actionsHtml}
        `

        modalBody.innerHTML = content
        modal.style.display = "block"
        document.body.style.overflow = "hidden"

        if (typeof lucide !== "undefined") {
          lucide.createIcons()
        }

        if (activeModalSwiper) {
          activeModalSwiper.destroy(true, true)
        }

        // Initialize Swiper for the new modal content
        activeModalSwiper = new Swiper("#project-modal .swiper", {
          slidesPerView: 1,
          spaceBetween: 30,
          loop: true,
          pagination: {
            el: "#project-modal .swiper-pagination",
            clickable: true,
          },
          navigation: {
            nextEl: "#project-modal .swiper-button-next",
            prevEl: "#project-modal .swiper-button-prev",
          },
        })

        setTimeout(() => {
          modal.classList.add("show")
        }, 10)
      }
    })
  })

  // Close modal
  if (closeModal) {
    closeModal.addEventListener("click", hideProjectModal)
  }

  // Close modal when clicking outside
  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      hideProjectModal()
    }
  })

  // Close modal with Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      hideProjectModal()
    }
  })

  // Smooth scroll for navigation
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()

      const targetId = this.getAttribute("href")
      const targetElement = document.querySelector(targetId)

      if (targetElement) {
        const headerHeight = document.querySelector(".header").offsetHeight
        const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerHeight

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        })
      }
    })
  })
})
