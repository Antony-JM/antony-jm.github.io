import { PROJECTS, getProjectBySlug } from "./projects.js";
import { initNav, initReveal, initYear, escapeHtml, leadSplit, ICONS } from "./common.js";

initNav();
initYear();

const main = document.getElementById("main");
const slug = new URLSearchParams(location.search).get("slug");
const project = slug ? getProjectBySlug(slug) : null;

if (!project) {
  document.title = "Project not found — Antony Martin";
  main.innerHTML = `
    <section class="not-found container">
      <h1>Project not found</h1>
      <p>That case study doesn't exist or may have moved.</p>
      <a class="btn btn-primary" href="index.html#projects">See all projects ${ICONS.arrow}</a>
    </section>`;
} else {
  render(project);
}
initReveal();

function render(p) {
  document.title = `${p.title} — Antony Martin`;
  document.querySelector('meta[name="description"]')?.setAttribute("content", p.description);
  document.querySelector('meta[property="og:title"]')?.setAttribute("content", p.title);

  const ordered = [...PROJECTS].sort((a, b) => (a.order ?? a.id) - (b.order ?? b.id));
  const i = ordered.findIndex((x) => x.slug === p.slug);
  const prev = ordered[(i - 1 + ordered.length) % ordered.length];
  const next = ordered[(i + 1) % ordered.length];

  let n = 0;
  const num = () => String(++n).padStart(2, "0");
  const has = (v) => (Array.isArray(v) ? v.length > 0 : Boolean(v));

  const sections = [];
  if (has(p.overview)) sections.push(`
    <section class="reveal"><h2><span class="num">${num()}</span>Overview</h2><p>${escapeHtml(p.overview)}</p></section>`);
  if (has(p.problem)) sections.push(`
    <section class="reveal"><h2><span class="num">${num()}</span>The problem</h2><p>${escapeHtml(p.problem)}</p></section>`);
  if (has(p.approach)) sections.push(`
    <section class="reveal"><h2><span class="num">${num()}</span>Approach</h2>
      <div class="steps">${p.approach.map((s) => `<div class="step glass">${leadSplit(s)}</div>`).join("")}</div>
    </section>`);
  if (has(p.debugging)) sections.push(`
    <section class="reveal"><h2><span class="num">${num()}</span>Debugging story</h2>
      <div class="callout"><p>${escapeHtml(p.debugging)}</p></div>
    </section>`);
  if (has(p.designDecisions)) sections.push(`
    <section class="reveal"><h2><span class="num">${num()}</span>Design decisions</h2>
      <div class="decisions">${p.designDecisions.map((d) => `<div class="decision glass">${ICONS.spark}<div>${leadSplit(d)}</div></div>`).join("")}</div>
    </section>`);
  if (has(p.result)) sections.push(`
    <section class="reveal"><h2><span class="num">${num()}</span>Result</h2>
      <div class="result-banner">${ICONS.trend}<p>${escapeHtml(p.result)}</p></div>
    </section>`);

  main.innerHTML = `
    <section class="cs-hero">
      <div class="cs-hero-bg" style="background-image:url('${escapeHtml(p.image)}')"></div>
      <div class="container">
        <a class="back-link" href="index.html#projects">${ICONS.back} All projects</a>
        <div><span class="eyebrow">${escapeHtml(p.category)} · ${escapeHtml(p.tag)}</span></div>
        <h1>${escapeHtml(p.title)}</h1>
        <p class="lead">${escapeHtml(p.description)}</p>
        ${has(p.tools) ? `<div class="cs-meta"><span class="label">Tools</span>${p.tools.map((t) => `<span class="chip">${escapeHtml(t)}</span>`).join("")}</div>` : ""}
      </div>
    </section>

    <div class="container">
      <div class="cs-layout">
        <article class="cs-main">${sections.join("")}</article>
        <aside class="cs-aside">
          <div class="aside-card glass">
            <h3>At a glance</h3>
            <dl>
              <div><dt>Category</dt><dd>${escapeHtml(p.category)}</dd></div>
              <div><dt>Stack</dt><dd>${escapeHtml(p.tag)}</dd></div>
            </dl>
          </div>
          ${has(p.skills) ? `<div class="aside-card glass"><h3>Skills demonstrated</h3><div class="chips">${p.skills.map((s) => `<span class="chip">${escapeHtml(s)}</span>`).join("")}</div></div>` : ""}
          ${has(p.tools) ? `<div class="aside-card glass"><h3>Tools</h3><div class="chips">${p.tools.map((t) => `<span class="chip">${escapeHtml(t)}</span>`).join("")}</div></div>` : ""}
        </aside>
      </div>

      <nav class="cs-nav" aria-label="More projects">
        <a class="glass" href="project.html?slug=${encodeURIComponent(prev.slug)}"><div class="dir">← Previous</div><div class="t">${escapeHtml(prev.title)}</div></a>
        <a class="glass next" href="project.html?slug=${encodeURIComponent(next.slug)}"><div class="dir">Next →</div><div class="t">${escapeHtml(next.title)}</div></a>
      </nav>
    </div>`;
  window.scrollTo(0, 0);
}
