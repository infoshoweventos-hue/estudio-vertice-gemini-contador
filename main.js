// gemini-main.js

document.addEventListener("DOMContentLoaded", () => {
  // ========================================== //
  // NAVBAR MOBILE TOGGLE                       //
  // ========================================== //
  const navbarToggle = document.getElementById("navbar-toggle");
  const navbarMenu = document.getElementById("navbar-menu");
  const navLinks = document.querySelectorAll(".navbar-link, .navbar-btn");

  if (navbarToggle && navbarMenu) {
    navbarToggle.addEventListener("click", () => {
      const isExpanded = navbarToggle.getAttribute("aria-expanded") === "true";
      navbarToggle.setAttribute("aria-expanded", !isExpanded);
      navbarMenu.classList.toggle("is-active");

      const icon = navbarToggle.querySelector(".navbar-toggle-icon");
      if (icon) {
        if (navbarMenu.classList.contains("is-active")) {
          icon.classList.remove("fa-bars");
          icon.classList.add("fa-xmark");
        } else {
          icon.classList.remove("fa-xmark");
          icon.classList.add("fa-bars");
        }
      }
    });

    // Cerrar menú mobile al hacer click en cualquier link
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (navbarMenu.classList.contains("is-active")) {
          navbarMenu.classList.remove("is-active");
          navbarToggle.setAttribute("aria-expanded", "false");
          const icon = navbarToggle.querySelector(".navbar-toggle-icon");
          if (icon) {
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
          }
        }
      });
    });
  }

  // ========================================== //
  // SMOOTH SCROLL CON OFFSET DE HEADER         //
  // ========================================== //
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId === "#" || targetId === "") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 75;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition =
          elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    });
  });

  // ========================================== //
  // FORMULARIO DE CONTACTO (FORMSPREE AJAX)    //
  // ========================================== //
  const contactForm = document.getElementById("contacto-form");
  const statusMessage = document.getElementById("contacto-form-status");
  const submitBtn = document.getElementById("contacto-submit-btn");

  if (contactForm && statusMessage) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const originalBtnHtml = submitBtn
        ? submitBtn.innerHTML
        : "Enviar consulta";

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML =
          '<span>Enviando...</span> <i class="fa-solid fa-spinner fa-spin"></i>';
      }

      const formData = new FormData(contactForm);

      try {
        const response = await fetch(contactForm.action, {
          method: contactForm.method,
          body: formData,
          headers: {
            Accept: "application/json",
          },
        });

        if (response.ok) {
          statusMessage.textContent =
            "¡Gracias! Recibimos tu consulta con éxito. Te responderemos a la brevedad.";
          statusMessage.style.color = "#10b981";
          contactForm.reset();
        } else {
          const data = await response.json();
          if (Object.hasOwn(data, "errors")) {
            statusMessage.textContent = data["errors"]
              .map((error) => error["message"])
              .join(", ");
          } else {
            statusMessage.textContent =
              "Hubo un error al enviar el formulario. Por favor, intentá nuevamente.";
          }
          statusMessage.style.color = "#ef4444";
        }
      } catch (error) {
        statusMessage.textContent =
          "Ocurrió un problema de conexión. Por favor escribinos por WhatsApp.";
        statusMessage.style.color = "#ef4444";
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHtml;
        }
      }
    });
  }

  // ========================================== //
  // ANIMACIONES FADE-IN (INTERSECTION OBSERVER)//
  // ========================================== //
  const animatedElements = document.querySelectorAll(
    ".propuesta-item, .servicios-card, .testimonios-card, .stats-card, .nosotros-content, .contacto-form-wrapper",
  );

  animatedElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out";
  });

  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        obs.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animatedElements.forEach((el) => observer.observe(el));
});
