document.addEventListener("DOMContentLoaded", () => {
  const readingBar = document.getElementById("readingBar");
  const menuTrigger = document.getElementById("menuTrigger");
  const sideRail = document.getElementById("sideRail");
  const yearNow = document.getElementById("yearNow");
  const tabBtns = document.querySelectorAll(".tab-btn");
  const skillEntries = document.querySelectorAll(".skill-entry");
  const contactForm = document.getElementById("contactForm");
  const formNote = document.getElementById("formNote");

  // Footer copyright year
  if (yearNow) {
    yearNow.textContent = new Date().getFullYear();
  }

  // Top reading progress indicator
  const updateReadingBar = () => {
    if (!readingBar) return;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    readingBar.style.width = `${progress}%`;
  };

  window.addEventListener("scroll", updateReadingBar, { passive: true });
  updateReadingBar();

  // Mobile navigation rail toggle
  if (menuTrigger && sideRail) {
    menuTrigger.addEventListener("click", (event) => {
      event.stopPropagation();
      const isOpen = sideRail.classList.toggle("open");
      menuTrigger.setAttribute("aria-expanded", String(isOpen));
      menuTrigger.textContent = isOpen ? "Close" : "Menu";
    });

    sideRail.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        sideRail.classList.remove("open");
        menuTrigger.setAttribute("aria-expanded", "false");
        menuTrigger.textContent = "Menu";
      });
    });

    document.addEventListener("click", (event) => {
      if (
        sideRail.classList.contains("open") &&
        !sideRail.contains(event.target) &&
        !menuTrigger.contains(event.target)
      ) {
        sideRail.classList.remove("open");
        menuTrigger.setAttribute("aria-expanded", "false");
        menuTrigger.textContent = "Menu";
      }
    });
  }

  // Highlight active section link in left rail while scrolling
  const sections = document.querySelectorAll("main section[id]");
  const railLinks = document.querySelectorAll(".rail-nav a[href^='#']");

  if (sections.length && railLinks.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = entry.target.getAttribute("id");
            railLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
            });
          }
        });
      },
      { rootMargin: "-25% 0px -60% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
  }

  // Interactive skill category filter
  if (tabBtns.length && skillEntries.length) {
    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        tabBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.getAttribute("data-filter") || "all";
        skillEntries.forEach((entry) => {
          const categories = (entry.getAttribute("data-cat") || "").trim().split(/\s+/);
          const shouldShow = filter === "all" || categories.includes(filter);
          entry.classList.toggle("hidden", !shouldShow);
        });
      });
    });
  }

  // Contact form mailto draft handler
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const nameInput = document.getElementById("senderName");
      const emailInput = document.getElementById("senderEmail");
      const msgInput = document.getElementById("senderMsg");

      const name = nameInput ? nameInput.value.trim() : "";
      const email = emailInput ? emailInput.value.trim() : "";
      const message = msgInput ? msgInput.value.trim() : "";

      if (!name || !email || !message) {
        if (formNote) {
          formNote.textContent = "Please fill in all fields before submitting.";
        }
        return;
      }

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:muhammadarshad45@gmail.com?subject=${subject}&body=${body}`;

      if (formNote) {
        formNote.textContent = "Opening your email client with your draft message...";
      }

      contactForm.reset();
    });
  }
});