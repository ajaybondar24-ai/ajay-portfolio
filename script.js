(() => {
  const config = window.PORTFOLIO_CONFIG || {};
  const nav = document.querySelector(".site-nav");
  const menu = document.querySelector(".menu-toggle");

  // Mobile navigation
  menu?.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") !== "true";
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("open", open);
  });
  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menu?.setAttribute("aria-expanded", "false");
    menu?.setAttribute("aria-label", "Open menu");
  }));

  // Scroll reveal, with a graceful fallback
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -5% 0px" });
    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add("visible"));
  }

  // Active navigation section
  const sectionLinks = [...document.querySelectorAll('.site-nav a[href^="#"]')];
  const sections = sectionLinks.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          sectionLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`));
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(section => sectionObserver.observe(section));
  }

  // Configurable contact channels
  const clean = value => typeof value === "string" ? value.trim() : "";
  const isUrl = value => /^https?:\/\//i.test(value);
  const channels = [
    ["Email", clean(config.email) ? `mailto:${clean(config.email)}` : ""],
    ["WhatsApp", clean(config.whatsapp) ? `https://wa.me/${clean(config.whatsapp).replace(/\D/g, "")}` : ""],
    ["Instagram", clean(config.instagram) ? (isUrl(config.instagram) ? config.instagram : `https://instagram.com/${config.instagram.replace(/^@/, "")}`) : ""],
    ["LinkedIn", clean(config.linkedin) ? (isUrl(config.linkedin) ? config.linkedin : `https://linkedin.com/in/${config.linkedin.replace(/^\/?(in\/)?/, "")}`) : ""]
  ];
  const linksBox = document.getElementById("contact-links");
  if (linksBox) {
    linksBox.replaceChildren();
    channels.forEach(([label, href]) => {
      if (href) {
        const a = document.createElement("a");
        a.textContent = label; a.href = href;
        if (!href.startsWith("mailto:")) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
        linksBox.append(a);
      } else {
        const span = document.createElement("span");
        span.className = "unavailable"; span.textContent = label;
        span.title = `Add your ${label} details in site-config.js`;
        linksBox.append(span);
      }
    });
  }

  // Project gallery: only real projects added to site-config.js are rendered.
  const projectList = document.getElementById("project-list");
  const projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
  if (projectList && projects.length) {
    projectList.className = "project-list project-list-populated";
    projectList.replaceChildren();
    projects.forEach((project, index) => {
      const card = document.createElement("article");
      card.className = "project-card reveal";
      const media = document.createElement("div"); media.className = "project-media";
      if (project.image) {
        const img = document.createElement("img"); img.src = project.image; img.alt = project.imageAlt || project.title || "Project preview"; media.append(img);
      } else {
        const fallback = document.createElement("span"); fallback.textContent = "PROJECT / " + String(index + 1).padStart(2, "0"); media.append(fallback);
      }
      const title = document.createElement("h3"); title.textContent = project.title || "Untitled project";
      const desc = document.createElement("p"); desc.textContent = project.description || "";
      const tags = document.createElement("p"); tags.className = "project-tags"; tags.textContent = Array.isArray(project.tags) ? project.tags.join(" · ") : "";
      card.append(media, title, desc, tags);
      if (project.url) { const a = document.createElement("a"); a.className = "project-link"; a.href = project.url; a.target = "_blank"; a.rel = "noopener noreferrer"; a.textContent = "View project ↗"; card.append(a); }
      projectList.append(card);
    });
    projectList.querySelectorAll(".reveal").forEach(el => requestAnimationFrame(() => el.classList.add("visible")));
  }

  // Inquiry form. It only sends if a real endpoint or email is configured.
  const form = document.getElementById("project-form");
  const status = document.getElementById("form-status");
  form?.addEventListener("submit", async event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    if (!clean(data.name) || !clean(data.email) || !clean(data.service) || !clean(data.message)) return;
    const endpoint = clean(config.formEndpoint);
    const email = clean(config.email);
    if (!endpoint && !email) {
      status.textContent = "The form isn't connected yet. Add your email or a form endpoint in site-config.js to turn it on.";
      return;
    }
    if (endpoint) {
      status.textContent = "Sending…";
      try {
        const response = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(data) });
        if (!response.ok) throw new Error("Submission failed");
        form.reset(); status.textContent = "Thanks. Your message has been sent.";
      } catch (error) {
        status.textContent = "Something went wrong. Please try again, or use one of the contact options.";
      }
    } else {
      const subject = encodeURIComponent(`Project inquiry from ${data.name}`);
      const body = encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\nService: ${data.service}\n\n${data.message}`);
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      status.textContent = "Your email app should open with the message ready to send.";
    }
  });
})();
