
class I18nManager {
  constructor() {
    this.currentLanguage = localStorage.getItem("language") || "es"
    this.translations = window.TRANSLATIONS || TRANSLATIONS
    this.init()
  }

  init() {
    this.setupLanguageToggle()
    this.updateContent()
    this.updateLanguageButton()
    this.updateProjectDetails()
  }

  setupLanguageToggle() {
    const languageToggle = document.getElementById("languageToggle")
    if (languageToggle) {
      languageToggle.addEventListener("click", () => {
        this.toggleLanguage()
      })
    }
  }

  toggleLanguage() {
    this.currentLanguage = this.currentLanguage === "es" ? "en" : "es"
    localStorage.setItem("language", this.currentLanguage)

    // Update document language
    document.documentElement.lang = this.currentLanguage

    this.updateContent()
    this.updateLanguageButton()
    this.updateProjectDetails()
  }

  updateContent() {
    // Update all elements with data-i18n attribute
    const elements = document.querySelectorAll("[data-i18n]")
    elements.forEach((element) => {
      const key = element.getAttribute("data-i18n")
      const translation = this.getNestedTranslation(key)
      if (translation) {
        element.textContent = translation
      }
    })

    // Update placeholders
    const placeholderElements = document.querySelectorAll("[data-i18n-placeholder]")
    placeholderElements.forEach((element) => {
      const key = element.getAttribute("data-i18n-placeholder")
      const translation = this.getNestedTranslation(key)
      if (translation) {
        element.placeholder = translation
      }
    })
  }

  updateLanguageButton() {
    const currentLangElement = document.getElementById("currentLang")
    if (currentLangElement) {
      currentLangElement.textContent = this.currentLanguage.toUpperCase()
    }
  }

  getNestedTranslation(key) {
    const currentTranslations = this.translations[this.currentLanguage]
    return key.split(".").reduce((obj, k) => obj && obj[k], currentTranslations)
  }

  // Get translation for JavaScript usage
  t(key) {
    return this.getNestedTranslation(key) || key
  }

  updateProjectDetails() {
    // Update the global projectDetails object used by modals
    const projects = this.translations[this.currentLanguage].projects

    window.projectDetails = {
      project1: {
        category: projects.project1.category,
        title: projects.project1.title,
        description: projects.project1.description,
        features: projects.project1.features,
        technologies: ["Golang", "PostgreSQL", "HTML", "CSS", "JWT", "Bootstrap"],
        links: [
          {
            label: projects.viewCode,
            url: "https://github.com/RodrigoGonzalez78/microservicios_task_managment",
            iconHtml: '<i class="fab fa-github"></i>',
          },
        ],
        images: [
          "assets/images/ecommerce/home.png",
          "assets/images/ecommerce/login.png",
          "assets/images/ecommerce/signup.png",
          "assets/images/ecommerce/products.png",
          "assets/images/ecommerce/carrito_vacio.png",
          "assets/images/ecommerce/carrito.png",
          "assets/images/ecommerce/compras.png",
          "assets/images/ecommerce/factura.png",
        ],
      },

      project4: {
        category: projects.project4.category,
        title: projects.project4.title,
        description: projects.project4.description,
        features: projects.project4.features,
        technologies: [
          "Golang",
          "PostgreSQL",
          "Swagger",
          "Docker",
          "SeaweedFS",
          "Mercado Pago",
          "Resend",
          "Firebase",
          "Room",
          "Retrofit",
          "Hilt",
          "DataStore",
          "Jetpack Compose",
          "JWT",
          "Google Maps",
          "Clean Architecture"
        ],
        links: [
          {
            label: projects.visitApi,
            url: "https://api.rodr1ck.pro/api/docs/",
            iconHtml: '<i data-lucide="external-link"></i>',
          },
          {
            label: projects.viewPlayStore,
            url: "https://play.google.com/store/apps/details?id=com.rocketstudio99.event_horizon",
            iconHtml: '<i class="fab fa-google-play"></i>',
          },
        ],
        images: [
          "assets/images/event_app/general.png",
          "assets/images/event_app/evento.png",
          "assets/images/event_app/ticket.png",
          "assets/images/event_app/panel adminn.png",
          "assets/images/event_app/arquitectura.png",
        ],
      },

      project6: {
        category: projects.project6.category,
        title: projects.project6.title,
        description: projects.project6.description,
        features: projects.project6.features,
        technologies: ["Android", "Kotlin", "Room", "Hilt", "MVVM", "Coroutines", "Clean Architecture", "Jetpack Compose"],
        links: [
          {
            label: projects.viewCode,
            url: "https://github.com/RodrigoGonzalez78/GestorDeGastos",
            iconHtml: '<i class="fab fa-github"></i>',
          },
          {
            label: projects.viewPlayStore,
            url: "https://play.google.com/store/apps/details?id=com.rocketstudio99.gestor_de_gastos&hl=es_AR",
            iconHtml: '<i class="fab fa-google-play"></i>',
          },
        ],
        images: [
          "assets/images/gestion.png",
          "assets/images/gestion2.png"
        ],
      },
    }
  }
}

// Initialize i18n system when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  window.i18n = new I18nManager()
})