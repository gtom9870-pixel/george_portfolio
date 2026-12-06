document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic Year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. Standalone Page Router + Minimalist Top "Return to Home" Back Arrow
  const pageSections = document.querySelectorAll(".page-section");
  const navMenuLinks = document.querySelectorAll("#navLinks a[href^='#']");
  const allInternalLinks = document.querySelectorAll("a[href^='#']");
  const backBar = document.getElementById("backBar");

  function navigateToPage(rawHash, updateHistory = true) {
    const cleanId = (rawHash || "#home").replace("#", "") || "home";
    const targetSection = document.getElementById(cleanId) || document.getElementById("home");
    if (!targetSection) return;

    const activeId = targetSection.id;

    // Show only the selected page section
    pageSections.forEach((sec) => sec.classList.remove("active"));
    targetSection.classList.add("active");

    // Show "← Return to Home" bar only on sub-pages (hide on Home)
    if (backBar) {
      backBar.hidden = activeId === "home";
    }

    // Highlight active link in top navbar
    navMenuLinks.forEach((link) => {
      const isMatch = link.getAttribute("href") === `#${activeId}`;
      link.classList.toggle("active", isMatch);
    });

    // Update URL hash so browser Back/Forward buttons work naturally
    if (updateHistory && window.location.hash !== `#${activeId}`) {
      history.pushState(null, "", `#${activeId}`);
    }

    // Reset scroll position to top like a fresh page load
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // Intercept all internal # links (navbar, buttons, and "← Return to Home")
  allInternalLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (href && href.length > 1) {
        e.preventDefault();
        navigateToPage(href, true);
      }
    });
  });

  window.addEventListener("popstate", () => {
    navigateToPage(window.location.hash || "#home", false);
  });

  // Load initial page
  navigateToPage(window.location.hash || "#home", false);

  // 3. Bottom "Back to top ↑" smooth scroll
  const backToTopBtn = document.getElementById("backToTopBtn");
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 4. Theme Toggle with Persistence
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("gs-portfolio-theme");
  if (themeToggle) {
    if (savedTheme === "light") {
      document.documentElement.setAttribute("data-theme", "light");
      themeToggle.textContent = "☾";
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      themeToggle.textContent = "☀";
    }

    themeToggle.addEventListener("click", () => {
      const isDark = document.documentElement.getAttribute("data-theme") !== "light";
      if (isDark) {
        document.documentElement.setAttribute("data-theme", "light");
        localStorage.setItem("gs-portfolio-theme", "light");
        themeToggle.textContent = "☾";
      } else {
        document.documentElement.setAttribute("data-theme", "dark");
        localStorage.setItem("gs-portfolio-theme", "dark");
        themeToggle.textContent = "☀";
      }
    });
  }

  // 5. Mobile Navigation Drawer
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const expanded = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(expanded));
    });

    navLinks.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 6. Cursor Spotlight Hover Tracking
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  });

  // 7. Project Filtering
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  let activeCategory = "all";

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.filter;

      projectCards.forEach((card) => {
        const show = activeCategory === "all" || card.dataset.category === activeCategory;
        card.classList.toggle("hidden", !show);
      });
    });
  });

  // 8. Project Architecture Details Modal
  const projectDetails = {
    studyroom: {
      category: "Android Mobile Application & Cloud Backend",
      title: "STUDYROOM Academic Collaboration App",
      flow: "Android Client (Java/XML) → Firebase Auth → Cloud Firestore / Storage + FCM Push",
      description:
        "A real-time mobile collaboration hub built in Android Studio for peer study groups, resource sharing, and campus announcements.",
      points: [
        "Invite-code room onboarding allowing students to create or join dedicated subject study rooms securely.",
        "Real-time group messaging and notice board updates powered by Cloud Firestore snapshot listeners and FCM notifications.",
        "Firebase Authentication paired with Firebase Storage for uploading and distributing lecture notes and PDFs."
      ]
    },
    cbchub: {
      category: "EdTech Web Platform & Role-Based Access Control",
      title: "CBC HUB School Management System",
      flow: "Responsive UI (HTML/CSS/JS) → PHP 8 RBAC Session Guard → Normalized MySQL Schema",
      description:
        "A Competency-Based Curriculum (CBC) institutional management system tailored for multi-stakeholder academic tracking.",
      points: [
        "Five isolated role-based dashboards for System Administrators, Heads of Institution, Teachers, Learners, and external Assessors.",
        "Normalized MySQL database schema tracking competency strands, learner assessments, and institutional records.",
        "Secure authentication flows and parameterized PDO queries preventing SQL injection and unauthorized cross-role access."
      ]
    },
    masenostay: {
      category: "Full-Stack Web & Relational Database",
      title: "MasenoStay Student Accommodation Platform",
      flow: "Client (HTML/CSS/JS) → PHP 8 Auth/RBAC Guard → MySQL InnoDB (Row-Level Locking)",
      description:
        "A centralized housing marketplace connecting Maseno University students with verified landlords, eliminating manual hostel hunting.",
      points: [
        "Supertype/subtype relational schema separating shared users from student and landlord verification profiles.",
        "Multi-photo room gallery support covering bedrooms, kitchens, sitting rooms, and washrooms with live vacancy updates.",
        "Session hardening (HttpOnly/SameSite cookies), CSRF token verification, and PDO prepared statements."
      ]
    },
    dbms: {
      category: "Enterprise Database & Desktop Application",
      title: "Relational Inventory & Billing Management Suite",
      flow: "VB.NET Desktop Client → Parameterized Data Access Layer → 3NF SQL Server / MySQL",
      description:
        "Structured business inventory and invoicing system designed around strict referential integrity and transactional reliability.",
      points: [
        "Normalized to Third Normal Form (3NF) with foreign key cascades and composite indexing.",
        "Atomic stock deduction and invoice generation wrapped inside database transactions.",
        "Role-based desktop views separating cashier operations from administrative audit reports."
      ]
    },
    network: {
      category: "Enterprise Networking & Security",
      title: "Segmented Multi-Campus VLAN & OSPF Topology",
      flow: "Access Layer (VLANs 10/20/30) → 802.1Q Trunks → Core L3 Switch / OSPF + Extended ACLs",
      description:
        "Simulated institutional campus network isolating student labs, faculty offices, and administrative servers.",
      points: [
        "Configured 802.1Q VLAN trunking, Router-on-a-Stick / SVI inter-VLAN routing, and centralized DHCP relay.",
        "Implemented multi-area OSPF dynamic routing with redundant links for automatic failover.",
        "Applied Extended Access Control Lists (ACLs) to block unauthorized cross-subnet traffic."
      ]
    },
    portfolio: {
      category: "Frontend Engineering & UI/UX",
      title: "Executive Portfolio & Multi-View Showcase",
      flow: "Semantic HTML5 → Custom CSS Token System → Modular Vanilla ES6+ View Router",
      description:
        "High-performance personal career profile engineered with zero external frameworks for instant static hosting.",
      points: [
        "Harmonized brand palette using CSS custom properties with persistent dark and light themes.",
        "Client-side view router with clean sub-page navigation and Return to Home header links.",
        "Accessible keyboard navigation, ARIA attributes, and responsive mobile drawer."
      ]
    }
  };

  const projectModal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");

  if (projectModal) {
    document.querySelectorAll(".link-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const data = projectDetails[btn.dataset.project];
        if (!data) return;

        document.getElementById("modalCategory").textContent = data.category;
        document.getElementById("modalTitle").textContent = data.title;
        document.getElementById("modalDescription").textContent = data.description;
        const archEl = document.getElementById("modalArchFlow");
        if (archEl) archEl.textContent = data.flow;
        document.getElementById("modalPoints").innerHTML = data.points.map((p) => `<li>${p}</li>`).join("");
        projectModal.hidden = false;
      });
    });

    if (modalClose) modalClose.addEventListener("click", () => (projectModal.hidden = true));
    projectModal.addEventListener("click", (e) => {
      if (e.target === projectModal) projectModal.hidden = true;
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") projectModal.hidden = true;
    });
  }

  // 9. Contact Form Feedback
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const email = document.getElementById("senderEmail").value.trim();
      const message = document.getElementById("message").value.trim();

      if (!name || !email.includes("@") || message.length < 10) {
        formFeedback.style.color = "#e11d48";
        formFeedback.textContent = "Please provide your name, a valid email address, and a message of at least 10 characters.";
        return;
      }

      formFeedback.style.color = "#19BFFF";
      formFeedback.textContent = `Thank you, ${name}! Your message is ready to send.`;
      contactForm.reset();
    });
  }
});