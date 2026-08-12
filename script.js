// Update year in footer
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Mobile menu functionality
const menuBtn = document.getElementById("menuBtn");
const mainNav = document.getElementById("mainNav");

if (menuBtn && mainNav) {
  menuBtn.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  // Close menu when a link is clicked
  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// Intersection Observer for reveal animations
const revealItems = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  }
);

revealItems.forEach((item, index) => {
  const delay = item.dataset.delay || String(index * 40);
  item.style.transitionDelay = `${delay}ms`;
  observer.observe(item);
});

// Smooth scroll with offset for fixed header
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (href === "#") return;

    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const headerHeight = document.querySelector(".site-header").offsetHeight;
      const targetPosition = target.offsetTop - headerHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: "smooth"
      });
    }
  });
});

// Close mobile menu when clicking outside
document.addEventListener("click", (e) => {
  if (mainNav && menuBtn && mainNav.classList.contains("open")) {
    if (!mainNav.contains(e.target) && !menuBtn.contains(e.target)) {
      mainNav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  }
});

// ========================
// PROJECT MODAL
// ========================
// ========================
// PROJECT MODAL
// ========================

// Project data
const projectsData = [
  {
    title: "Sankar Electronics E-commerce",

    description:
      "A comprehensive e-commerce platform for electrical products and components. The platform features a complete product catalog with advanced filtering, secure shopping cart, integrated payment processing, and order management system. Built with modern technologies for optimal performance, responsiveness across devices, and excellent user experience. The site includes product reviews, wishlist functionality, and real-time inventory tracking.",

    image: "assets/images/project-retail.jpg",

    tech: [
      "React",
      "Next.js",
      "Stripe API",
      "MongoDB"
    ],

    role:
      "Full-stack Developer - Architected and implemented the entire platform from UI/UX design to backend integration, handling payments and inventory management.",

    // IMPORTANT: Plain URL only
    liveLink:
      "https://sankar-electronics-ecommerce.vercel.app/"
  },

  {
    title: "Food Ordering Website",

    description:
      "A comprehensive food ordering platform that connects restaurants with hungry customers. Features include dynamic menu browsing with categories, advanced search and filtering, real-time order tracking, multiple payment options, and restaurant ratings. The platform is optimized for speed and mobile usability, with a clean interface that makes ordering food intuitive and enjoyable. Includes admin dashboard for restaurant partners to manage orders and inventory.",

    image: "assets/images/project-restaurant.jpg",

    tech: [
      "React",
      "Node.js",
      "Express",
      "Payment Integration"
    ],

    role:
      "Full-stack Developer - Designed and built the complete platform including frontend UI, backend APIs, payment processing, and order management system.",

    // IMPORTANT: Plain URL only
    liveLink:
      "https://food-ordering-website-rose-eight.vercel.app/"
  },

  {
    title: "Ethnickart E-commerce",

    description:
      "An elegant marketplace dedicated to ethnic and traditional products from around the world. This platform showcases handcrafted items, cultural artifacts, and traditional clothing with detailed product photography and rich descriptions. Features include secure checkout, customer reviews and ratings, multiple payment options, and inventory management. The site celebrates cultural diversity while providing a seamless shopping experience for both buyers and sellers.",

    image: "assets/images/project-mobile.jpg",

    tech: [
      "React",
      "Firebase",
      "Stripe",
      "Responsive Design"
    ],

    role:
      "Full-stack Developer & Designer - Created the complete marketplace platform including product catalog, payment integration, and user-friendly interface for cultural commerce.",

    // No live website yet
    liveLink: null
  }
];


// ========================
// MODAL ELEMENTS
// ========================

const projectModal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalTech = document.getElementById("modalTech");
const modalRole = document.getElementById("modalRole");
const liveLink = document.getElementById("modalLiveLink");


// ========================
// OPEN PROJECT MODAL
// ========================

function openProjectModal(projectIndex) {

  // Check project index
  if (
    projectIndex < 0 ||
    projectIndex >= projectsData.length
  ) {
    return;
  }

  const project = projectsData[projectIndex];

  // Image
  if (modalImage) {
    modalImage.src = project.image;
    modalImage.alt = project.title;
  }

  // Title
  if (modalTitle) {
    modalTitle.textContent = project.title;
  }

  // Description
  if (modalDescription) {
    modalDescription.textContent =
      project.description;
  }

  // Role
  if (modalRole) {
    modalRole.textContent = project.role;
  }


  // ========================
  // TECHNOLOGY TAGS
  // ========================

  if (modalTech) {

    modalTech.innerHTML = "";

    project.tech.forEach((tech) => {

      const tag = document.createElement("span");

      tag.className = "modal-tech-tag";

      tag.textContent = tech;

      modalTech.appendChild(tag);

    });
  }


  // ========================
  // LIVE PROJECT BUTTON
  // ========================

  if (liveLink) {

    if (
      project.liveLink &&
      project.liveLink.startsWith("http")
    ) {

      // Set real URL
      liveLink.href = project.liveLink;

      // Open in a new tab
      liveLink.target = "_blank";

      // Security
      liveLink.rel = "noopener noreferrer";

      // Show button
      liveLink.style.display = "inline-flex";

      // Make sure the link works
      liveLink.onclick = function (e) {

        e.stopPropagation();

        window.open(
          project.liveLink,
          "_blank",
          "noopener,noreferrer"
        );

      };

    } else {

      // Hide button if no website exists
      liveLink.style.display = "none";

      liveLink.removeAttribute("href");

    }
  }


  // Show modal
  if (projectModal) {

    projectModal.classList.add("active");

    document.body.style.overflow = "hidden";

  }
}


// ========================
// CLOSE PROJECT MODAL
// ========================

function closeProjectModal() {

  if (projectModal) {

    projectModal.classList.remove("active");

    document.body.style.overflow = "auto";

  }
}


// ========================
// VIEW PROJECT BUTTONS
// ========================

document
  .querySelectorAll(".view-project-btn")
  .forEach((btn) => {

    btn.addEventListener("click", function (e) {

      e.preventDefault();

      const projectIndex =
        parseInt(
          this.getAttribute("data-project"),
          10
        );

      openProjectModal(projectIndex);

    });

  });


// ========================
// CLOSE BUTTON
// ========================

if (modalClose) {

  modalClose.addEventListener(
    "click",
    closeProjectModal
  );

}


// ========================
// CLICK OUTSIDE MODAL
// ========================

if (projectModal) {

  projectModal.addEventListener(
    "click",
    function (e) {

      if (e.target === projectModal) {

        closeProjectModal();

      }

    }
  );

}


// ========================
// ESCAPE KEY
// ========================

document.addEventListener(
  "keydown",
  function (e) {

    if (
      e.key === "Escape" &&
      projectModal &&
      projectModal.classList.contains("active")
    ) {

      closeProjectModal();

    }

  }
);

// ========================
// CONTACT FORM
// ========================

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Get form values
    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const type = document.getElementById("contactType").value;
    const message = document.getElementById("contactMessage").value.trim();

    // Validate
    if (!name || !email || !type || !message) {
      formStatus.textContent = "Please fill in all fields.";
      formStatus.className = "form-status error";
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      formStatus.textContent = "Please enter a valid email address.";
      formStatus.className = "form-status error";
      return;
    }

    // Find submit button
    const submitButton = contactForm.querySelector(
      'button[type="submit"]'
    );

    // Show sending status
    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    formStatus.textContent = "Sending your inquiry...";
    formStatus.className = "form-status";

    // Send form through EmailJS
    emailjs.sendForm(
      "service_5f4u9hh",
      "template_s46yk4q",
      contactForm
    )
    .then(() => {

      formStatus.textContent =
        "✓ Your project inquiry has been sent successfully! I'll get back to you soon.";

      formStatus.className = "form-status success";

      // Reset form
      contactForm.reset();

      // Restore button
      submitButton.disabled = false;
      submitButton.textContent = "Send Project Inquiry";

      // Clear message after 8 seconds
      setTimeout(() => {
        formStatus.textContent = "";
        formStatus.className = "form-status";
      }, 8000);

    })
    .catch((error) => {

      console.error("EmailJS Error:", error);

      formStatus.textContent =
        "✕ Something went wrong. Please try again or contact me directly by email.";

      formStatus.className = "form-status error";

      submitButton.disabled = false;
      submitButton.textContent = "Send Project Inquiry";
    });
  });
}

