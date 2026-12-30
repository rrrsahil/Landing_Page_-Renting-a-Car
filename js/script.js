document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menu-toggle");
  const navBar = document.getElementById("nav-bar");
  const navLinks = document.querySelectorAll(".nav-link");
  const carSelect = document.getElementById("car-select");
  const emailInput = document.getElementById("email");
  const contactForm = document.getElementById("form");
  const formStatus = document.getElementById("form-status");
  const bookButtons = document.querySelectorAll(".book-car-btn");

  if (menuToggle && navBar) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navBar.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navBar.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  bookButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedCar = button.getAttribute("data-car");
      if (carSelect && selectedCar) {
        carSelect.value = selectedCar;
      }
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
      if (emailInput) {
        emailInput.focus({ preventScroll: true });
      }
    });
  });

  if (contactForm && emailInput && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = emailInput.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(email)) {
        formStatus.textContent = "Please enter a valid email address.";
        emailInput.focus();
        return;
      }

      const chosenCar =
        carSelect && carSelect.value
          ? ` for ${carSelect.value}`
          : "";
      formStatus.textContent = `Thank you! We received your inquiry${chosenCar} and will reach out to ${email} shortly.`;
      contactForm.reset();
    });
  }

  // Scroll-reveal animations with staggered delays
  const revealTargets = document.querySelectorAll(
    ".tile, .bars, .about-text, .about-media, .video-wrapper"
  );
  revealTargets.forEach((el, idx) => {
    el.classList.add("reveal");
    el.style.transitionDelay = `${(idx % 3) * 80}ms`;
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealTargets.forEach((el) => observer.observe(el));

    // Active navigation highlight on scroll
    const sections = document.querySelectorAll("main section[id]");
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              const isMatch =
                link.getAttribute("href") === `#${id}` &&
                !link.classList.contains("nav-cta");
              link.classList.toggle("active", isMatch);
            });
          }
        });
      },
      { threshold: 0.35 }
    );

    sections.forEach((sec) => navObserver.observe(sec));
  } else {
    revealTargets.forEach((el) => el.classList.add("visible"));
  }
});
