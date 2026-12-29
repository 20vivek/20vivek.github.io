/* ============================================================
   Modern Developer Portfolio — script.js
   Vanilla JavaScript. No frameworks.

   EASY CONTENT MANAGEMENT
   -----------------------
   Edit the CONFIG object below to update your portfolio.
   - Add/edit skills, projects, education, experience, certifications
   - Update links (resume, social, GitHub, LeetCode)
   - Add project screenshots to /assets/projects/ and update image paths
   ============================================================ */

/* ------------------------------------------------------------------
   1. CONTENT CONFIGURATION
   ------------------------------------------------------------------ */

const CONFIG = {
  site: {
    name: "Vivek Sahu",
    headline: "Full Stack Developer",
    intro:
      "Full Stack Developer with 1+ year of experience building web applications and RESTful APIs with PHP, Laravel and MySQL, and frontend interfaces with HTML, CSS, JavaScript and React. Delivered loan modules, customer forms and authentication workflows for an NBFC platform.",
    resumeUrl:
      "https://drive.google.com/file/d/1g9afGvFhgtytgMoKcVJMddZegcWO1R6g/view?usp=drive_link"
  },

  social: {
    email: "2.0viveksahu@gmail.com",
    phone: "+91-7389147085",
    github: "https://github.com/20vivek",
    linkedin: "https://www.linkedin.com/in/vivek-k-sahu",
    leetcode: "https://leetcode.com/u/vivek_k_sahu/"
  },

  /* ------------------------------------------------------------------
     SKILLS — Updated with technologies extracted from GitHub projects
     (YMeds, Krikbuzz Live, Laravel CRUD, Travel Website, Blog, Dashboard).
     ------------------------------------------------------------------ */
  skills: {
    "Programming Languages": [
      "PHP",
      "JavaScript",
      "TypeScript",
      "Kotlin",
      "Python",
      "C",
      "C++",
      "SQL"
    ],
    "Frontend Development": [
      "React.js",
      "Vite",
      "HTML5",
      "CSS3",
      "Responsive Web Design",
      "PWA & Service Workers",
      "Web Speech API",
      "Accessibility (ARIA)"
    ],
    "Backend & Real-Time": [
      "Laravel",
      "Node.js",
      "Express.js",
      "WebSockets (ws)",
      "RESTful APIs",
      "MVC Architecture",
      "Eloquent ORM",
      "Auth & Rate Limiting"
    ],
    "Mobile & Android": [
      "Android",
      "Jetpack Compose",
      "Material 3",
      "Navigation 3",
      "CameraX",
      "WorkManager",
      "LAN Sync (TCP / NsdManager)",
      "R8 & ABI Splits"
    ],
    "Databases & Caching": [
      "MySQL",
      "SQLite",
      "Room",
      "PostgreSQL (Neon)",
      "Redis (Upstash / ioredis)",
      "MongoDB",
      "Query Optimization"
    ],
    "AI & Integrations": [
      "LLM APIs (Gemini / Groq / OpenRouter)",
      "Grounded Q&A & Guardrails",
      "AI Content Moderation",
      "On-Device ML Kit OCR",
      "RAG (LangChain)"
    ],
    "Tools & Deployment": [
      "Git",
      "GitHub",
      "Docker",
      "Vercel",
      "Gradle",
      "VS Code",
      "Linux",
      "Automated Testing"
    ],
    "Core Concepts": [
      "Data Structures & Algorithms",
      "OOP",
      "Operating Systems",
      "Computer Networks",
      "RDBMS",
      "Offline-First Architecture",
      "Real-Time Event Replay",
      "Agile"
    ]
  },

  /* ------------------------------------------------------------------
     PROJECTS — Featured YMeds dual-screenshot card + web/dashboard work.
     ------------------------------------------------------------------ */
  projects: [
    {
      title: "YMeds — Offline Pharmacy Inventory",
      featured: true,
      category: "mobile",
      badge: "Android · Offline-First",
      dualImages: [
        {
          src: "assets/projects/ymeds-home.jpg",
          alt: "YMeds Android home dashboard showing stock value, sales & profit, and expiry alert buckets",
          label: "Home"
        },
        {
          src: "assets/projects/ymeds-more.jpg",
          alt: "YMeds Android more menu showing reports, refunds, expiry returns, PO orders, staff audit, compliance logs, and Wi-Fi sync",
          label: "More"
        }
      ],
      highlights: [
        "27/27 GST bill OCR rows extracted",
        "78 MB → 15 MB arm64 APK via R8",
        "Zero cloud · PIN-protected LAN sync"
      ],
      description:
        "Built a 100% free, offline-first Android pharmacy inventory and billing app for Yamini Medical Store. Features Room SQLite storage (v4 schema), bundled ML Kit OCR bill scanning with an editable verification table, FEFO loose-tablet dispensing, daily WorkManager expiry alerts, Debit Note PDF exports, WhatsApp order links, Schedule H1/X compliance logs, and local Wi-Fi multi-phone sync.",
      tech: [
        "Kotlin",
        "Jetpack Compose",
        "Material 3",
        "Room",
        "ML Kit OCR",
        "CameraX",
        "WorkManager",
        "TCP / NsdManager",
        "R8"
      ],
      github: "https://github.com/20vivek/YMeds",
      live: null
    },
    {
      title: "Krikbuzz Live",
      category: "web realtime ai",
      badge: "Real-Time · AI",
      image: "assets/projects/krikbuzz-live.jpg",
      alt: "Krikbuzz Live real-time cricket match centre screenshot showing live score, innings summary, next-over prediction, and fan chat",
      description:
        "Real-time cricket match centre with instant ball-by-ball WebSocket updates (~4–5 ms fan-out across 50+ clients), race-free ordered reconnect replay, next-over predictions with live leaderboard, rate-limited & moderated fan chat, non-blocking AI commentary, and grounded 'Ask the Match' Q&A with a numeric anti-hallucination verifier. Includes PWA offline scorecard caching and Web Speech voice Q&A.",
      tech: [
        "React 19",
        "TypeScript",
        "Vite",
        "Node.js",
        "Express",
        "WebSockets",
        "SQLite",
        "Redis",
        "Vercel"
      ],
      github: "https://github.com/20vivek/krikbuzz-live",
      live: "https://krikbuzz-live-20viveksahu-4817.vercel.app/"
    },
    {
      title: "Daywatch",
      category: "dashboard",
      badge: "Dashboard · Analytics",
      image: "assets/projects/daywatch.jpg",
      alt: "Daywatch morning operations dashboard tracking error rate, avg p95 latency, total cost, and daily trend across 8 services",
      description:
        "Service operations and monitoring dashboard tracking error rates, average p95 latency, request volume, and spend across 8 services. Features service and date-range filters, an anomaly alert banner, KPI sparklines, a multi-metric daily trend chart (Error rate, Latency, Cost, Requests), and a Data quality view.",
      tech: ["Dashboard UI", "Data Visualization", "Analytics", "Filtering"],
      github: null,
      live: null
    },
    {
      title: "Laravel CRUD Application",
      category: "web",
      image: "assets/projects/laravel-crud.jpg",
      alt: "Laravel CRUD Application screenshot",
      description:
        "Built a Laravel application with full Create, Read, Update and Delete operations, structured with MVC (routes, controllers, views). Managed the MySQL database with Laravel migrations and Eloquent ORM; included a SQL backup for quick setup.",
      tech: ["PHP", "Laravel", "MySQL", "MVC"],
      github: "https://github.com/20vivek/Laravel-CRUD",
      live: null
    },
    {
      title: "Travel Booking Website",
      category: "web",
      image: "assets/projects/travel-website.jpg",
      alt: "Travel Booking Website screenshot",
      description:
        "Built a full stack web application where users can plan and book tours to destinations of their choice, using PHP and MySQL for the backend and external API integrations for destination data. Developed a fully responsive interface with Flexbox, CSS Grid and media queries, plus CSS animations for a more engaging user experience.",
      tech: ["PHP", "MySQL", "JavaScript", "REST APIs"],
      github: null,
      live: "https://20vivek.github.io/travel-website/"
    },
    {
      title: "Personal Blog Website",
      category: "web",
      image: "assets/projects/blog-website.jpg",
      alt: "Personal Blog Website screenshot",
      description:
        "Developed and deployed a responsive blog using HTML5, CSS3 and JavaScript, with DOM manipulation, interactive navigation and cross-browser compatibility.",
      tech: ["HTML5", "CSS3", "JavaScript"],
      github: null,
      live: "https://20vivek.github.io/blog-website/"
    },
    {
      title: "Admin Dashboard",
      category: "dashboard",
      image: "assets/projects/admin-dashboard.jpg",
      alt: "Admin Dashboard screenshot",
      description:
        "Responsive analytics and management dashboard featuring interactive data cards, sidebar navigation, and clean UI components built with vanilla HTML, CSS, and JavaScript.",
      tech: ["HTML", "CSS", "JavaScript"],
      github: null,
      live: "https://20vivek.github.io/Admin-Dashbord/"
    }
  ],

  /* ------------------------------------------------------------------
     EXPERIENCE
     ------------------------------------------------------------------ */
  experience: [
    {
      title: "Associate Backend Developer",
      company: "Thinkers Paradize",
      location: "Raipur, Chhattisgarh, India",
      date: "Feb 2025 – Mar 2026",
      tech: ["PHP", "Laravel", "MySQL", "HTML", "CSS", "JavaScript", "Git"],
      responsibilities: [
        "Developed and maintained an NBFC/finance company website with loan modules, customer application forms and authentication workflows using PHP, Laravel, MySQL, HTML, CSS and JavaScript.",
        "Built RESTful APIs and backend business logic, and integrated frontend pages with Laravel services and MySQL data.",
        "Optimized MySQL queries and database access to improve page and API response times.",
        "Debugged production issues and refactored code for maintainability, performance and security across loan and customer modules.",
        "Collaborated with cross-functional teams in Agile sprints, using Git for version control and code collaboration."
      ]
    },
    {
      title: "Freelance Developer",
      company: "Self-Employed",
      location: "India",
      date: "Mar 2024 – Jan 2025",
      tech: [
        "Kotlin",
        "Jetpack Compose",
        "Material 3",
        "Room",
        "ML Kit OCR",
        "R8",
        "ABI Splits"
      ],
      responsibilities: [
        "Designed and developed YMeds, an offline-first Android pharmacy inventory app, using Kotlin, Jetpack Compose and Room.",
        "Developed an on-device ML Kit OCR bill scanner with duplicate detection and multi-bill parsing, extracting 27/27 rows across 5 real GST invoices.",
        "Optimized Material 3 release builds with R8 shrinking and ABI splits, cutting APK size from 78 MB to 15 MB (arm64-v8a)."
      ]
    },
    {
      title: "Computer Science Tutor (Self-Employed)",
      company: "Private Tutor",
      location: "India",
      date: "Aug 2022 – Dec 2023",
      tech: ["C", "C++", "OOP", "Mathematics", "Computer Science Fundamentals"],
      responsibilities: [
        "Taught mathematics, core Computer Science subjects and C/C++ programming fundamentals, including OOP concepts, to junior students.",
        "Mentored students in problem-solving techniques and core computer science concepts."
      ]
    }
  ],

  /* ------------------------------------------------------------------
     EDUCATION
     ------------------------------------------------------------------ */
  education: [
    {
      degree: "B.Tech in Computer Science and Engineering",
      institution: "Shri Shankaracharya Technical Campus",
      location: "Bhilai, Chhattisgarh, India",
      date: "Aug 2018 – Aug 2022",
      cgpa: "6.73"
    }
  ],

  /* ------------------------------------------------------------------
     CERTIFICATIONS
     ------------------------------------------------------------------ */
  certifications: [
    {
      name: "PCAP: Programming Essentials in Python",
      issuer: "Cisco Networking Academy® in collaboration with OpenEDG Python Institute",
      date: "6 Jan 2023",
      credentialId: "",
      url: "https://drive.google.com/file/d/1j8KUOe4Uc35TVIbI0DdF0uiBYWxlFwcc/view?usp=drive_link"
    },
    {
      name: "Introduction to Cybersecurity",
      issuer: "Cisco",
      date: "3 Jan 2023",
      credentialId: "",
      url: "https://drive.google.com/file/d/1rou_8FBvv3Ygwn9GD0deOcc2acYA2arK/view?usp=drive_link"
    },
    {
      name: "Getting Started with Artificial Intelligence",
      issuer: "IBM SkillsBuild",
      date: "16 Jul 2025",
      credentialId: "",
      url: "https://drive.google.com/file/d/1UJn9oxWkAKDKNWsT_oT1T5OLoS7OBlWx/view?usp=drive_link"
    },
    {
      name: "LAB: RAG with Langchain",
      issuer: "IBM SkillsBuild",
      date: "16 Jul 2025",
      credentialId: "",
      url: "https://drive.google.com/file/d/1B3uHk0EKNOFaHfwM75sqUzk9a3sszGQ3/view?usp=drive_link"
    },
    {
      name: "Journey to Cloud: Envisioning Your Solution",
      issuer: "IBM SkillsBuild",
      date: "17 Jul 2025",
      credentialId: "",
      url: "https://drive.google.com/file/d/1GdE6b4gUIe4e5MxMi8vyva4KM3CZ6qvR/view?usp=drive_link"
    }
  ]
};

const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)");
const IS_TOUCH = () => "ontouchstart" in window || navigator.maxTouchPoints > 0;

/* ------------------------------------------------------------------
   2. RENDER FUNCTIONS
   ------------------------------------------------------------------ */

function escapeHtml(text) {
  if (!text) return "";
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function renderSkills() {
  const grid = document.getElementById("skillsGrid");
  if (!grid) return;

  grid.innerHTML = Object.entries(CONFIG.skills)
    .map(
      ([category, items], idx) => `
      <article class="skill-category reveal spotlight-card" style="--stagger: ${Math.min(idx * 55, 330)}ms;">
        <h3>${escapeHtml(category)}</h3>
        <div class="skill-tags">
          ${items.map((skill) => `<span class="skill-tag">${escapeHtml(skill)}</span>`).join("")}
        </div>
      </article>
    `
    )
    .join("");
}

function renderProjectMedia(proj) {
  if (Array.isArray(proj.dualImages) && proj.dualImages.length >= 2) {
    const [primary, secondary] = proj.dualImages;
    return `
      <div class="project-image project-image--dual" data-dual-stage>
        <div class="dual-stage-glow" aria-hidden="true"></div>
        <figure class="phone-frame phone-frame--primary" data-phone="primary">
          <img src="${escapeHtml(primary.src)}" alt="${escapeHtml(primary.alt)}" decoding="async" />
          <figcaption class="phone-caption">${escapeHtml(primary.label)}</figcaption>
        </figure>
        <figure class="phone-frame phone-frame--secondary" data-phone="secondary">
          <img src="${escapeHtml(secondary.src)}" alt="${escapeHtml(secondary.alt)}" decoding="async" />
          <figcaption class="phone-caption">${escapeHtml(secondary.label)}</figcaption>
        </figure>
      </div>
    `;
  }

  return `
    <div class="project-image">
      <img src="${escapeHtml(proj.image)}" alt="${escapeHtml(proj.alt)}" decoding="async" />
      <div class="project-placeholder-img" style="display:none;">
        ${escapeHtml(proj.title)}<br>Screenshot placeholder
      </div>
    </div>
  `;
}

function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;

  grid.innerHTML = CONFIG.projects
    .map((proj, index) => {
      const hasGithub = !!proj.github;
      const hasLive = !!proj.live;
      const isFeatured = !!proj.featured;
      const filterTokens = `${proj.category || ""} ${proj.tech.join(" ").toLowerCase()}`;
      const badgeHtml = proj.badge
        ? `<span class="project-badge">${escapeHtml(proj.badge)}</span>`
        : "";
      const highlightsHtml = Array.isArray(proj.highlights) && proj.highlights.length
        ? `<ul class="project-highlights">${proj.highlights
            .map((h) => `<li>${escapeHtml(h)}</li>`)
            .join("")}</ul>`
        : "";

      return `
        <article
          class="project-card reveal spotlight-card${isFeatured ? " project-card--featured" : ""}"
          data-category="${escapeHtml(filterTokens)}"
          data-index="${index}"
          style="--stagger: ${Math.min(index * 60, 300)}ms;"
        >
          ${renderProjectMedia(proj)}
          <div class="project-body">
            <div class="project-meta-row">
              <h3>${escapeHtml(proj.title)}</h3>
              ${badgeHtml}
            </div>
            <p>${escapeHtml(proj.description)}</p>
            ${highlightsHtml}
            <div class="project-tech">
              ${proj.tech.map((t) => `<span>${escapeHtml(t)}</span>`).join("")}
            </div>
            <div class="project-links">
              ${
                hasGithub
                  ? `<a href="${escapeHtml(proj.github)}" target="_blank" rel="noopener">GitHub</a>`
                  : `<span class="project-link-disabled" aria-disabled="true">GitHub</span>`
              }
              ${
                hasLive
                  ? `<a href="${escapeHtml(proj.live)}" class="primary-link" target="_blank" rel="noopener">Live Demo</a>`
                  : `<span class="project-link-disabled" aria-disabled="true">Live Demo</span>`
              }
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  // Handle missing images gracefully
  document.querySelectorAll(".project-image img").forEach((img) => {
    img.addEventListener("error", function () {
      const placeholder = this.parentElement.querySelector(".project-placeholder-img");
      if (placeholder) {
        this.style.display = "none";
        placeholder.style.display = "flex";
      }
    });
  });
}

function renderExperience() {
  const timeline = document.getElementById("timeline");
  const empty = document.getElementById("experienceEmpty");

  if (!CONFIG.experience || CONFIG.experience.length === 0) {
    if (timeline) timeline.style.display = "none";
    if (empty) empty.style.display = "block";
    return;
  }

  if (empty) empty.style.display = "none";

  const itemsHtml = CONFIG.experience
    .map(
      (job, idx) => `
      <div class="timeline-item reveal" style="--stagger: ${idx * 110}ms;">
        <div class="timeline-content spotlight-card">
          <span class="timeline-date">${escapeHtml(job.date)}</span>
          <h3>${escapeHtml(job.title)}</h3>
          <div class="timeline-company">${escapeHtml(job.company)}</div>
          <div class="timeline-location">${escapeHtml(job.location)}</div>
          <div class="timeline-tech">${escapeHtml(job.tech.join(" · "))}</div>
          <ul class="timeline-responsibilities">
            ${job.responsibilities.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}
          </ul>
        </div>
      </div>
    `
    )
    .join("");

  // Preserve scroll-drawn spine progress bar
  const progress = timeline.querySelector(".timeline-progress");
  timeline.innerHTML = "";
  if (progress) {
    timeline.appendChild(progress);
  } else {
    const newProgress = document.createElement("div");
    newProgress.className = "timeline-progress";
    newProgress.id = "timelineProgress";
    newProgress.setAttribute("aria-hidden", "true");
    timeline.appendChild(newProgress);
  }
  timeline.insertAdjacentHTML("beforeend", itemsHtml);
}

function renderEducation() {
  const grid = document.getElementById("educationGrid");
  const empty = document.getElementById("educationEmpty");

  if (!CONFIG.education || CONFIG.education.length === 0) {
    if (grid) grid.style.display = "none";
    if (empty) empty.style.display = "block";
    return;
  }

  if (empty) empty.style.display = "none";

  grid.innerHTML = CONFIG.education
    .map((edu) => {
      const metaParts = [];
      if (edu.date) metaParts.push(`<span>${escapeHtml(edu.date)}</span>`);
      if (edu.cgpa) metaParts.push(`<span>CGPA: ${escapeHtml(edu.cgpa)}</span>`);

      return `
        <article class="education-card reveal spotlight-card">
          <h3>${escapeHtml(edu.degree)}</h3>
          <div class="institution">${escapeHtml(edu.institution)}</div>
          <div class="degree-meta">
            ${edu.location ? `<span>${escapeHtml(edu.location)}</span>` : ""}
            ${metaParts.join("")}
          </div>
        </article>
      `;
    })
    .join("");
}

function renderCertifications() {
  const grid = document.getElementById("certsGrid");
  if (!grid) return;

  grid.innerHTML = CONFIG.certifications
    .map((cert, idx) => {
      const meta = [];
      meta.push(`<span><strong>Issuer:</strong> ${escapeHtml(cert.issuer)}</span>`);
      if (cert.date) meta.push(`<span><strong>Date:</strong> ${escapeHtml(cert.date)}</span>`);
      if (cert.credentialId) {
        meta.push(`<span><strong>Credential ID:</strong> ${escapeHtml(cert.credentialId)}</span>`);
      }

      return `
        <article class="cert-card reveal spotlight-card" style="--stagger: ${Math.min(idx * 55, 280)}ms;">
          <h3>${escapeHtml(cert.name)}</h3>
          <div class="cert-meta">
            ${meta.join("")}
          </div>
          <a href="${escapeHtml(cert.url)}" class="btn btn-primary" target="_blank" rel="noopener">View Certificate</a>
        </article>
      `;
    })
    .join("");
}

/* ------------------------------------------------------------------
   3. TYPEWRITER EFFECT (hero)
   ------------------------------------------------------------------ */

function initTypewriter() {
  const el = document.getElementById("typewriter");
  if (!el) return;

  const phrases = [
    "Building web apps with PHP, Laravel & React.",
    "Shipping real-time WebSockets with Node.js & Redis.",
    "Crafting offline-first Android apps in Kotlin & Compose."
  ];

  if (REDUCED_MOTION.matches) {
    el.textContent = phrases[0];
    return;
  }

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function tick() {
    const current = phrases[phraseIndex];

    if (!isDeleting) {
      el.textContent = current.slice(0, charIndex + 1);
      charIndex++;
      if (charIndex === current.length) {
        isDeleting = true;
        setTimeout(tick, 2200);
        return;
      }
      setTimeout(tick, 38);
    } else {
      el.textContent = current.slice(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(tick, 420);
        return;
      }
      setTimeout(tick, 20);
    }
  }

  tick();
}

/* ------------------------------------------------------------------
   4. CINEMATIC SCROLL CHOREOGRAPHY
   ------------------------------------------------------------------ */

function initScrollEffects() {
  const progressBar = document.getElementById("scrollProgress");
  const hero = document.getElementById("hero");
  const heroContent = document.getElementById("heroContent");
  const heroVisual = document.getElementById("heroVisual");
  const terminalCard = document.getElementById("terminalCard");
  const orbs = Array.from(document.querySelectorAll("[data-parallax]"));
  const timeline = document.getElementById("timeline");
  const timelineProgress = document.getElementById("timelineProgress");
  const timelineItems = Array.from(document.querySelectorAll(".timeline-item"));
  const dualStage = document.querySelector("[data-dual-stage]");
  const primaryPhone = dualStage?.querySelector('[data-phone="primary"]');
  const secondaryPhone = dualStage?.querySelector('[data-phone="secondary"]');

  let ticking = false;

  function update() {
    ticking = false;
    const scrollY = window.scrollY;
    const vh = window.innerHeight;
    const docHeight = Math.max(document.documentElement.scrollHeight - vh, 1);
    const ratio = Math.min(Math.max(scrollY / docHeight, 0), 1);

    // 1. Top scroll progress beam (fallback alongside CSS scroll-timeline)
    if (progressBar) {
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    if (REDUCED_MOTION.matches) return;

    // 2. Ambient parallax orbs
    orbs.forEach((orb) => {
      const speed = parseFloat(orb.dataset.parallax || "0.05");
      orb.style.transform = `translate3d(0, ${(scrollY * speed).toFixed(1)}px, 0)`;
    });

    // 3. Hero cinematic depth parallax while in view
    if (hero && scrollY < hero.offsetHeight + 120) {
      const p = Math.min(Math.max(scrollY / Math.max(hero.offsetHeight, 1), 0), 1);
      if (heroContent) {
        const y = p * 54;
        const opacity = 1 - p * 0.72;
        const scale = 1 - p * 0.04;
        heroContent.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        heroContent.style.opacity = opacity.toFixed(3);
      }
      if (heroVisual) {
        const y = p * 28;
        heroVisual.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
      }
      if (terminalCard) {
        const rotX = p * 6;
        const rotY = p * -5;
        terminalCard.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      }
    }

    // 4. Scroll-drawn Experience timeline spine & active milestone nodes
    if (timeline && timelineProgress) {
      const rect = timeline.getBoundingClientRect();
      const triggerY = vh * 0.68;
      const drawn = Math.min(Math.max((triggerY - rect.top) / Math.max(rect.height, 1), 0), 1);
      timelineProgress.style.transform = `scaleY(${drawn.toFixed(4)})`;

      timelineItems.forEach((item) => {
        const itemRect = item.getBoundingClientRect();
        item.classList.toggle("node-active", itemRect.top < triggerY + 24);
      });
    }

    // 5. Dual YMeds phone counter-parallax glide
    if (dualStage && primaryPhone && secondaryPhone) {
      const rect = dualStage.getBoundingClientRect();
      if (rect.bottom > -80 && rect.top < vh + 80) {
        const progress = (rect.top + rect.height / 2 - vh / 2) / vh; // -0.5 to 0.5 around center
        const clamped = Math.max(-0.55, Math.min(0.55, progress));
        dualStage.style.setProperty("--phone-drift-a", `${(clamped * -10).toFixed(1)}px`);
        dualStage.style.setProperty("--phone-drift-b", `${(clamped * 11).toFixed(1)}px`);
      }
    }
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  update();
}

/* ------------------------------------------------------------------
   5. INTERACTIONS
   ------------------------------------------------------------------ */

function positionNavIndicator(activeLink) {
  const indicator = document.getElementById("navIndicator");
  const navLinks = document.getElementById("navLinks");
  if (!indicator || !navLinks || !activeLink || window.innerWidth <= 900) {
    if (indicator) indicator.style.opacity = "0";
    return;
  }

  const listRect = navLinks.getBoundingClientRect();
  const linkRect = activeLink.getBoundingClientRect();
  indicator.style.width = `${linkRect.width}px`;
  indicator.style.transform = `translateX(${linkRect.left - listRect.left}px)`;
  indicator.style.opacity = "1";
}

function initNavbar() {
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("navLinks");
  const sections = document.querySelectorAll("section[id]");

  function updateActiveNav() {
    if (window.scrollY > 24) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    let current = "hero";
    const scrollPos = window.scrollY + 140;
    sections.forEach((section) => {
      if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
        current = section.getAttribute("id");
      }
    });

    let activeLink = null;
    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${current}`;
      link.classList.toggle("active", isActive);
      if (isActive) activeLink = link;
    });
    positionNavIndicator(activeLink);
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  window.addEventListener("resize", updateActiveNav, { passive: true });
  requestAnimationFrame(updateActiveNav);

  // Mobile menu toggle
  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.classList.toggle("is-open", open);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.classList.remove("is-open");
      });
    });
  }
}

function initProjectFilters() {
  const buttons = Array.from(document.querySelectorAll(".filter-btn"));
  const grid = document.getElementById("projectsGrid");
  const cards = Array.from(document.querySelectorAll(".project-card"));
  if (!grid || !buttons.length) return;

  function applyFilter(filter) {
    grid.classList.toggle("is-filtered", filter !== "all");
    let visibleIndex = 0;

    cards.forEach((card) => {
      const categories = (card.getAttribute("data-category") || "").toLowerCase();
      const match = filter === "all" || categories.includes(filter);

      if (match) {
        card.hidden = false;
        card.classList.add("active");
        card.style.setProperty("--stagger", `${Math.min(visibleIndex * 50, 250)}ms`);
        card.classList.remove("filter-enter");
        void card.offsetWidth;
        card.classList.add("filter-enter");
        visibleIndex++;
      } else {
        card.hidden = true;
        card.classList.remove("filter-enter");
      }
    });
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      if (document.startViewTransition && !REDUCED_MOTION.matches) {
        document.startViewTransition(() => applyFilter(filter));
      } else {
        applyFilter(filter);
      }
    });
  });
}

function initRevealAnimations() {
  const targets = document.querySelectorAll(".reveal");
  if (!targets.length) return;

  if (!("IntersectionObserver" in window) || REDUCED_MOTION.matches) {
    targets.forEach((el) => el.classList.add("active"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -48px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

function initSpotlights() {
  if (IS_TOUCH() || REDUCED_MOTION.matches) return;

  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });
}

function initMagneticButtons() {
  if (IS_TOUCH() || REDUCED_MOTION.matches) return;

  document.querySelectorAll(".magnetic").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
      btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });

    btn.addEventListener("pointerleave", () => {
      btn.style.transform = "";
    });
  });
}

function initCursor() {
  const cursor = document.getElementById("cursor");
  const glow = document.getElementById("cursorGlow");
  if (!cursor || !glow) return;

  if (IS_TOUCH() || REDUCED_MOTION.matches) {
    cursor.style.display = "none";
    glow.style.display = "none";
    return;
  }

  let targetX = -100;
  let targetY = -100;
  let glowX = -100;
  let glowY = -100;

  window.addEventListener(
    "pointermove",
    (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      cursor.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      cursor.style.opacity = "1";
      glow.style.opacity = "1";
    },
    { passive: true }
  );

  function follow() {
    glowX += (targetX - glowX) * 0.12;
    glowY += (targetY - glowY) * 0.12;
    glow.style.transform = `translate3d(${glowX.toFixed(1)}px, ${glowY.toFixed(1)}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(follow);
  }
  requestAnimationFrame(follow);

  document.querySelectorAll("a, button, .btn, .filter-btn, .phone-frame").forEach((el) => {
    el.addEventListener("pointerenter", () => cursor.classList.add("is-hover"));
    el.addEventListener("pointerleave", () => cursor.classList.remove("is-hover"));
  });
}

function initBackToTop() {
  const btn = document.getElementById("backToTop");
  if (!btn) return;

  window.addEventListener(
    "scroll",
    () => {
      btn.classList.toggle("visible", window.scrollY > 420);
    },
    { passive: true }
  );

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: REDUCED_MOTION.matches ? "auto" : "smooth" });
  });
}

function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const subject = `Portfolio Contact from ${name || "Visitor"}`;
    const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
    const mailtoLink = `mailto:${CONFIG.social.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
  });
}

function initYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* ------------------------------------------------------------------
   6. INITIALIZE
   ------------------------------------------------------------------ */

document.addEventListener("DOMContentLoaded", () => {
  renderSkills();
  renderProjects();
  renderExperience();
  renderEducation();
  renderCertifications();

  initNavbar();
  initProjectFilters();
  initRevealAnimations();
  initSpotlights();
  initMagneticButtons();
  initScrollEffects();
  initCursor();
  initBackToTop();
  initContactForm();
  initYear();
  initTypewriter();
});
