(() => {
  document.documentElement.classList.add("js");

  const root = document.querySelector(".portfolio-root");
  const navBox = document.querySelector(".nav-box");
  const burger = document.querySelector(".burger");
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const yearEl = document.getElementById("current-year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* Scroll progress bar + sticky nav state + active section spy */
  const onScroll = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;

    if (root) {
      root.style.setProperty("--sp", progress.toFixed(4));
      root.classList.toggle("is-scrolled", scrollTop > 24);
    }

    let currentId = sections[0]?.id || "top";
    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= 160) {
        currentId = sec.id;
      }
    }

    navLinks.forEach((link) => {
      const target = link.getAttribute("href")?.replace("#", "");
      link.classList.toggle("is-cur", target === currentId);
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile Menu Drawer */
  const setMenuOpen = (open) => {
    if (!root || !burger) return;
    root.classList.toggle("nav-open", open);
    burger.setAttribute("aria-expanded", String(open));
  };

  if (burger && navBox) {
    burger.addEventListener("click", () => {
      const isOpen = burger.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isOpen);
    });

    navBox.addEventListener("click", (event) => {
      if (event.target instanceof HTMLAnchorElement) {
        setMenuOpen(false);
      }
    });
  }

  /* Project Category Filter Tabs */
  const tabButtons = Array.from(document.querySelectorAll(".tab-btn"));
  const projectItems = Array.from(document.querySelectorAll(".pitem"));

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";

      tabButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-on", active);
        b.setAttribute("aria-pressed", String(active));
      });

      projectItems.forEach((item) => {
        const category = item.dataset.category || "";
        const visible = filter === "all" || category === filter;
        item.classList.toggle("is-hidden", !visible);
      });
    });
  });

  /* Case Study Modal */
  const modal = document.getElementById("project-modal");
  const modalTriggers = Array.from(document.querySelectorAll("[data-project]"));
  const data = window.PORTFOLIO_DATA || { projects: {}, email: "nvtruong1401@gmail.com" };

  const openModal = (projectKey) => {
    const project = data.projects[projectKey];
    if (!modal || !project) return;

    modal.querySelector("[data-modal-cat]").textContent = project.category;
    modal.querySelector("[data-modal-title]").textContent = project.title;
    modal.querySelector("[data-modal-sub]").textContent = project.subtitle;
    modal.querySelector("[data-modal-role]").textContent = project.role;
    modal.querySelector("[data-modal-stack]").textContent = project.stack;
    modal.querySelector("[data-modal-context]").textContent = project.context;

    const listEl = modal.querySelector("[data-modal-highlights]");
    listEl.innerHTML = "";
    project.highlights.forEach((point) => {
      const li = document.createElement("li");
      li.textContent = point;
      listEl.appendChild(li);
    });

    const repoLink = modal.querySelector("[data-modal-repo]");
    repoLink.href = project.repoUrl;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  modalTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openModal(trigger.dataset.project);
    });
  });

  if (modal) {
    modal.querySelectorAll("[data-modal-close]").forEach((el) => {
      el.addEventListener("click", closeModal);
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
      setMenuOpen(false);
    }
  });

  /* Click-to-Copy Email */
  const copyMailBtn = document.getElementById("copy-email-btn");
  if (copyMailBtn) {
    const labelEl = copyMailBtn.querySelector("[data-copy-label]");
    const defaultLabel = labelEl ? labelEl.textContent : "Sao chép email";

    copyMailBtn.addEventListener("click", async () => {
      const email = data.email;
      try {
        await navigator.clipboard.writeText(email);
        if (labelEl) labelEl.textContent = "Đã sao chép!";
      } catch {
        window.location.href = `mailto:${email}`;
      }
      window.setTimeout(() => {
        if (labelEl) labelEl.textContent = defaultLabel;
      }, 2200);
    });
  }

  /* Print CV Section */
  const printCvBtn = document.getElementById("print-cv-btn");
  if (printCvBtn) {
    printCvBtn.addEventListener("click", () => window.print());
  }

  /* Notebook Contact Form (opens Gmail compose tab with pre-filled content) */
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(contactForm);
      const name = String(formData.get("name") || "").trim();
      const senderEmail = String(formData.get("email") || "").trim();
      const topic = String(formData.get("type") || "Trao đổi hợp tác").trim();
      const message = String(formData.get("msg") || "").trim();

      if (!name || !message) {
        formStatus.textContent = "Vui lòng điền tên và lời nhắn trước khi gửi.";
        return;
      }

      const subject = encodeURIComponent(`[Portfolio] ${topic} - ${name}`);
      const body = encodeURIComponent(
        `Người gửi: ${name}\nEmail: ${senderEmail || "(Không cung cấp)"}\nChủ đề: ${topic}\n\nNội dung:\n${message}`
      );

      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(data.email)}&su=${subject}&body=${body}`;
      const opened = window.open(gmailUrl, "_blank", "noopener,noreferrer");

      if (opened) {
        formStatus.textContent = "Đã mở tab Gmail với nội dung soạn sẵn!";
      } else {
        formStatus.textContent = "Trình duyệt vừa chặn tab mới — ";
        const fallbackLink = document.createElement("a");
        fallbackLink.href = gmailUrl;
        fallbackLink.target = "_blank";
        fallbackLink.rel = "noreferrer";
        fallbackLink.textContent = "bấm vào đây để mở Gmail ↗";
        formStatus.appendChild(fallbackLink);
      }
    });
  }

  /* Scroll Reveal Observer */
  const revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-in"));
  }
})();
