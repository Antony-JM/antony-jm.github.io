import { PROJECTS, CATEGORIES } from "./projects.js";
import { initNav, initReveal, initYear, reducedMotion, escapeHtml, coverImg, ICONS } from "./common.js";

// (init calls are at the bottom of the file, after all data is defined)

/* ---------------- Projects ---------------- */
function renderProjects() {
  const grid = document.getElementById("projects-grid");
  const filters = document.getElementById("filters");
  if (!grid) return;

  const ordered = [...PROJECTS].sort((a, b) => (a.order ?? a.id) - (b.order ?? b.id));
  const cats = CATEGORIES.filter((c) => c === "All" || ordered.some((p) => p.category === c));

  filters.innerHTML = cats
    .map((c) => {
      const n = c === "All" ? ordered.length : ordered.filter((p) => p.category === c).length;
      return `<button class="filter-btn${c === "All" ? " active" : ""}" data-cat="${escapeHtml(c)}" aria-pressed="${c === "All"}">${escapeHtml(c)}<span class="count">${n}</span></button>`;
    })
    .join("");

  grid.innerHTML = ordered
    .map(
      (p, i) => `
    <a class="project-card glass reveal${p.featured ? " featured" : ""} reveal-d${i % 3}" data-cat="${escapeHtml(p.category)}" data-featured="${p.featured ? "1" : ""}" href="project.html?slug=${encodeURIComponent(p.slug)}">
      <div class="project-cover">
        ${coverImg(p)}
        <span class="project-cat">${escapeHtml(p.category)}</span>
        ${p.featured ? '<span class="project-feat">Featured</span>' : ""}
      </div>
      <div class="project-body">
        <span class="project-tag">${escapeHtml(p.tag)}</span>
        <h3>${escapeHtml(p.title)}</h3>
        <p>${escapeHtml(p.description)}</p>
        <span class="project-link">Read case study ${ICONS.arrow}</span>
      </div>
    </a>`
    )
    .join("");

  filters.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    const cat = btn.dataset.cat;
    filters.querySelectorAll(".filter-btn").forEach((b) => {
      const on = b === btn;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    grid.querySelectorAll(".project-card").forEach((card) => {
      const show = cat === "All" || card.dataset.cat === cat;
      card.classList.toggle("hide", !show);
      if (show) card.classList.add("in");
      // featured layout only makes sense in the full grid
      card.classList.toggle("featured", cat === "All" && card.dataset.featured === "1");
    });
  });
}

/* ---------------- Gallery + lightbox ---------------- */
const PHOTOS = [
  { n: 1, cap: "City skyline under summer clouds" },
  { n: 2, cap: "River winding through a limestone gorge" },
  { n: 3, cap: "Matchday view of a football stadium" },
  { n: 4, cap: "Stained glass in a gothic church interior" },
  { n: 5, cap: "Fireworks lighting up a concert arena" },
  { n: 6, cap: "Under the glass roof of a covered market" },
  { n: 7, cap: "Flower-covered red-brick corner pub" },
  { n: 8, cap: "Warm wood and stone in a neighbourhood café" },
  { n: 9, cap: "Angel lights over a city street at night" },
  { n: 10, cap: "Sunburst over coastal cliffs" },
  { n: 11, cap: "Still estuary waters on a clear day" },
  { n: 12, cap: "Limestone peaks rising from golden sand" },
  { n: 13, cap: "Ferris wheel by the harbour" },
  { n: 14, cap: "Footprints in the sand by the pier" },
  { n: 15, cap: "Turquoise water at a Mediterranean beach" },
  { n: 16, cap: "Rocky headland meeting the sea" },
  { n: 17, cap: "Old-town street lined with stone tenements" },
  { n: 18, cap: "Yellow checker cab inside a retro diner" },
  { n: 19, cap: "Mountain lodge in golden-hour light" },
  { n: 20, cap: "Contrails above clifftops and open sea" },
];

function renderGallery() {
  const g = document.getElementById("gallery");
  if (!g) return;
  g.innerHTML = PHOTOS.map(
    (p, i) => `
    <button class="gallery-item reveal" data-index="${i}" aria-label="View photo: ${escapeHtml(p.cap)}">
      <figure style="margin:0">
        <img src="assets/img/gallery/thumbs/${p.n}.jpg" alt="${escapeHtml(p.cap)}" loading="lazy" decoding="async" />
        <figcaption>${escapeHtml(p.cap)}</figcaption>
      </figure>
    </button>`
  ).join("");

  const lb = document.getElementById("lightbox");
  const img = document.getElementById("lb-img");
  const cap = document.getElementById("lb-caption");
  let idx = 0;
  let lastFocus = null;

  const show = (i) => {
    idx = (i + PHOTOS.length) % PHOTOS.length;
    const p = PHOTOS[idx];
    img.src = `assets/img/gallery/${p.n}.jpg`;
    img.alt = p.cap;
    cap.textContent = `${p.cap} · ${idx + 1} / ${PHOTOS.length}`;
    // preload neighbour
    new Image().src = `assets/img/gallery/${PHOTOS[(idx + 1) % PHOTOS.length].n}.jpg`;
  };
  const open = (i) => {
    lastFocus = document.activeElement;
    show(i);
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
    document.getElementById("lb-close").focus();
  };
  const close = () => {
    lb.classList.remove("open");
    document.body.style.overflow = "";
    lastFocus?.focus();
  };

  g.addEventListener("click", (e) => {
    const item = e.target.closest(".gallery-item");
    if (item) open(Number(item.dataset.index));
  });
  document.getElementById("lb-close").addEventListener("click", close);
  document.getElementById("lb-prev").addEventListener("click", () => show(idx - 1));
  document.getElementById("lb-next").addEventListener("click", () => show(idx + 1));
  lb.addEventListener("click", (e) => e.target === lb && close());
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(idx - 1);
    if (e.key === "ArrowRight") show(idx + 1);
  });
  let x0 = null;
  lb.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
    x0 = null;
  });
}

/* ---------------- Active nav link ---------------- */
function initActiveNav() {
  const links = [...document.querySelectorAll(".nav-links a[href^='#']")];
  const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${en.target.id}` && !a.classList.contains("nav-cta")));
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => io.observe(s));
}

/* ---------------- Counters ---------------- */
function initCounters() {
  const els = document.querySelectorAll("[data-count]");
  const run = (el) => {
    const target = Number(el.dataset.count);
    if (reducedMotion) return (el.textContent = target);
    const t0 = performance.now();
    const dur = 1600;
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if (!("IntersectionObserver" in window)) return els.forEach(run);
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => en.isIntersecting && (run(en.target), io.unobserve(en.target))),
    { threshold: 0.6 }
  );
  els.forEach((el) => io.observe(el));
}

/* ---------------- Typed role ---------------- */
function initTyped() {
  const el = document.getElementById("typed");
  if (!el || reducedMotion) return;
  const roles = ["Digital Transformation Consultant", "Oracle Health Millennium Specialist", "Test Automation Engineer", "Business Analyst"];
  let r = 0, c = roles[0].length, deleting = true;
  const step = () => {
    const word = roles[r];
    c += deleting ? -1 : 1;
    el.textContent = word.slice(0, c);
    let delay = deleting ? 35 : 70;
    if (!deleting && c === word.length) { deleting = true; delay = 2200; }
    else if (deleting && c === 0) { deleting = false; r = (r + 1) % roles.length; delay = 350; }
    setTimeout(step, delay);
  };
  setTimeout(step, 2400);
}

/* ---------------- Hero network canvas ---------------- */
function initHeroCanvas() {
  const canvas = document.getElementById("hero-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let w, h, dpr, nodes = [], raf;
  const mouse = { x: -9999, y: -9999 };
  const COLORS = ["34,211,238", "139,92,246", "236,72,153"];

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(90, (w * h) / 16000));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.8 + 0.8, c: COLORS[Math.floor(Math.random() * COLORS.length)],
    }));
  };

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    const LINK = 140;
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      if (!reducedMotion) {
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;
        const mdx = a.x - mouse.x, mdy = a.y - mouse.y, md = Math.hypot(mdx, mdy);
        if (md < 120) { a.x += (mdx / md) * 0.8; a.y += (mdy / md) * 0.8; }
      }
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < LINK) {
          ctx.strokeStyle = `rgba(${a.c},${0.22 * (1 - d / LINK)})`;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      ctx.fillStyle = `rgba(${a.c},0.85)`;
      ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
    }
    if (!reducedMotion) raf = requestAnimationFrame(draw);
  };

  resize();
  draw();
  window.addEventListener("resize", () => { cancelAnimationFrame(raf); resize(); draw(); });
  canvas.parentElement.addEventListener("mousemove", (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
  });
  canvas.parentElement.addEventListener("mouseleave", () => { mouse.x = mouse.y = -9999; });
  // pause when hero is off-screen
  new IntersectionObserver(([en]) => {
    cancelAnimationFrame(raf);
    if (en.isIntersecting && !reducedMotion) raf = requestAnimationFrame(draw);
  }).observe(canvas);
}

/* ---------------- Animated avatar ---------------- */
function initAvatar() {
  const vis = document.getElementById("avatar");
  if (!vis) return;
  const tilt = vis.querySelector(".tilt");
  const hint = vis.querySelector(".avatar-hint-text");
  const touch = window.matchMedia("(hover: none)").matches;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  const setHint = () => {
    const real = vis.classList.contains("show-real");
    hint.textContent = real
      ? touch ? "Tap for the cartoon me" : "That's the real me!"
      : touch ? "Tap to meet the real me" : "Hover to meet the real me";
  };
  const setReal = (on) => {
    vis.classList.toggle("show-real", on);
    vis.setAttribute("aria-pressed", String(on));
    if (on) vis.classList.remove("pose-wave");
    setHint();
  };
  setHint();

  // hover (mouse) shows the real photo; tap / keyboard toggles it
  vis.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && setReal(true));
  vis.addEventListener("pointerleave", (e) => e.pointerType === "mouse" && setReal(false));
  vis.addEventListener("click", (e) => {
    if (e.pointerType === "mouse") return; // mouse is handled by hover
    setReal(!vis.classList.contains("show-real"));
  });
  vis.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setReal(!vis.classList.contains("show-real"));
    }
  });

  if (reducedMotion) return; // static cartoon; switching still works

  // intro: pop up waving, say hi, wave once more, settle into a gentle float.
  // Waits for both cartoon images to decode and for the hero reveal to finish,
  // so slow connections still see the whole sequence.
  const wave = (on) => !vis.classList.contains("show-real") && vis.classList.toggle("pose-wave", on);
  vis.classList.add("pre-intro");
  const revealed = () =>
    new Promise((res) => {
      if (vis.classList.contains("in")) return res();
      const mo = new MutationObserver(() => vis.classList.contains("in") && (mo.disconnect(), res()));
      mo.observe(vis, { attributes: true, attributeFilter: ["class"] });
    });
  const decoded = Promise.all(
    [".av-idle img", ".av-wave img"].map((s) => vis.querySelector(s).decode().catch(() => {}))
  );
  (async () => {
    await Promise.all([decoded, revealed()]);
    await wait(350);
    vis.classList.remove("pre-intro");
    vis.classList.add("intro", "pose-wave");
    await wait(500);
    vis.classList.add("saying-hi");
    await wait(450);
    vis.classList.replace("intro", "alive");
    await wait(450);
    wave(false);
    await wait(260);
    wave(true);
    await wait(750);
    wave(false);
    await wait(900);
    vis.classList.remove("saying-hi");
  })();

  // a quick wave every so often while visible and not being looked at
  let onScreen = true;
  new IntersectionObserver(([en]) => (onScreen = en.isIntersecting)).observe(vis);
  setInterval(async () => {
    if (!onScreen || document.hidden || vis.classList.contains("show-real")) return;
    wave(true);
    await wait(380);
    wave(false);
    await wait(220);
    wave(true);
    await wait(600);
    wave(false);
  }, 12000);

  // 3D tilt + parallax toward the mouse
  const hero = vis.closest(".hero") || document;
  const clamp = (v) => Math.max(-1, Math.min(1, v));
  hero.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const r = vis.getBoundingClientRect();
    const dx = clamp((e.clientX - (r.left + r.width / 2)) / r.width);
    const dy = clamp((e.clientY - (r.top + r.height / 2)) / r.height);
    tilt.style.setProperty("--ry", `${(dx * 12).toFixed(2)}deg`);
    tilt.style.setProperty("--rx", `${(-dy * 9).toFixed(2)}deg`);
    tilt.style.setProperty("--px", dx.toFixed(3));
    tilt.style.setProperty("--py", dy.toFixed(3));
  });
  hero.addEventListener("pointerleave", () => {
    ["--rx", "--ry", "--px", "--py"].forEach((p) => tilt.style.removeProperty(p));
  });
}

/* ---------------- Init ---------------- */
initAvatar();
initNav();
initYear();
renderProjects();
renderGallery();
initReveal();
initActiveNav();
initCounters();
initTyped();
initHeroCanvas();
