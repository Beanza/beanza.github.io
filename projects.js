"use strict";

function prepareCatalog() {
  const filters = document.querySelector("#project-filters");
  const search = document.querySelector("#project-search");
  const category = document.querySelector("#project-category");
  const catalog = document.querySelector("#project-catalog");
  const result = document.querySelector("#project-result");

  if (!Array.isArray(window.PROJECTS)) {
    result.textContent = "项目目录暂时无法载入。";
    return;
  }

  const normalize = (value) => String(value ?? "").normalize("NFKC").toLocaleLowerCase();
  const entries = window.PROJECTS.filter((project) => project?.title && project?.summary);
  const categories = Array.from(category.options).map((option) => option.value).filter(Boolean);
  const groups = categories.map((name) => {
    const group = document.createElement("section");
    group.className = "project-category";
    group.append(projectElement("h3", "project-category-title", name));
    const list = document.createElement("ul");
    list.className = "project-items";
    const projects = entries.filter((project) => project.category === name).map((project) => {
      const row = renderProject(project);
      list.append(row);
      const searchable = normalize([project.title, project.category, project.summary,
        project.course, project.status, project.year].filter(Boolean).join(" "));
      return { row, searchable };
    });
    group.append(list);
    catalog.append(group);
    return { name, group, projects };
  });

  function updateFilters() {
    const terms = normalize(search.value).trim().split(/\s+/u).filter(Boolean);
    const selectedCategory = category.value;
    let visibleCount = 0;

    for (const { name, group, projects } of groups) {
      let matches = 0;
      for (const { row, searchable } of projects) {
        const visible = (!selectedCategory || selectedCategory === name)
          && terms.every((term) => searchable.includes(term));
        row.hidden = !visible;
        matches += Number(visible);
      }
      group.hidden = matches === 0;
      visibleCount += matches;
    }

    result.textContent = visibleCount ? `${visibleCount} 项` : "没有符合条件的项目。";
  }

  filters.addEventListener("submit", (event) => event.preventDefault());
  search.addEventListener("input", updateFilters);
  category.addEventListener("change", updateFilters);
  filters.hidden = false;
  updateFilters();
}

function projectElement(tag, className, label) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.textContent = label;
  return element;
}

function projectReference(value) {
  if (typeof value !== "string") return null;
  const reference = value.trim();
  if (/^https:\/\//i.test(reference)) return reference;
  if (!reference || /^(?:[a-z][\w+.-]*:|[\\/]{2})/i.test(reference)) return null;
  return reference;
}

function renderProject(project) {
  const row = document.createElement("li");
  row.className = "project-item";
  row.append(projectElement("h4", "", project.title));

  const meta = [project.course, project.year, project.status].filter(Boolean).join(" · ");
  if (meta) row.append(projectElement("p", "project-meta", meta));
  row.append(projectElement("p", "", project.summary));

  const source = projectReference(project.image);
  if (source) {
    const image = document.createElement("img");
    image.className = "project-preview";
    image.src = source;
    image.alt = "";
    image.loading = "lazy";
    row.append(image);
  }

  const links = document.createElement("p");
  links.className = "project-links";
  for (const link of project.links ?? []) {
    const href = projectReference(link.url);
    if (!href || !link.label) continue;
    const anchor = projectElement("a", "", link.label);
    anchor.href = href;
    links.append(anchor);
  }
  if (links.childElementCount) row.append(links);
  return row;
}

function prepareDraftingCanvas() {
  const canvas = document.querySelector(".project-drafting");
  const context = canvas.getContext("2d");
  if (!context) return;

  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const particles = [
    [0.06, 0.47], [0.13, 0.25], [0.19, 0.70], [0.25, 0.50], [0.29, 0.27],
    [0.33, 0.77], [0.42, 0.16], [0.44, 0.56], [0.50, 0.84], [0.57, 0.40],
    [0.63, 0.62], [0.69, 0.21], [0.74, 0.46], [0.79, 0.66], [0.82, 0.34],
    [0.88, 0.77], [0.93, 0.16], [0.97, 0.48],
  ];
  let width = 0;
  let height = 0;
  let frameId = 0;
  let inView = false;

  function draw(time) {
    context.clearRect(0, 0, width, height);
    const motifWidth = Math.min(630, width * (width < 450 ? 0.46 : 0.54));
    const left = width - motifWidth - width * 0.065;
    const x = (fraction) => left + fraction * motifWidth;
    const y = (fraction) => (fraction * 0.74 + 0.02) * height;

    context.lineWidth = 1;
    context.strokeStyle = "rgba(35, 12, 2, .30)";
    context.beginPath();
    context.moveTo(x(0.17), y(0.83));
    context.quadraticCurveTo(x(0.23), y(0.63), x(0.23), y(0.42));
    context.quadraticCurveTo(x(0.34), y(0.39), x(0.36), y(0.20));
    context.lineTo(x(0.45), y(0.14));
    context.quadraticCurveTo(x(0.47), y(0.33), x(0.56), y(0.32));
    context.lineTo(x(0.62), y(0.85));
    context.closePath();
    context.moveTo(x(0.64), y(0.74));
    context.quadraticCurveTo(x(0.64), y(0.41), x(0.74), y(0.23));
    context.quadraticCurveTo(x(0.85), y(0.19), x(0.93), y(0.45));
    context.lineTo(x(0.86), y(0.80));
    context.closePath();
    context.stroke();

    context.strokeStyle = "rgba(35, 12, 2, .23)";
    context.setLineDash([3, 5]);
    context.beginPath();
    context.moveTo(x(0.08), y(0.57));
    context.lineTo(x(0.95), y(0.57));
    context.moveTo(x(0.45), y(0.20));
    context.lineTo(x(0.45), y(0.87));
    context.moveTo(x(0.79), y(0.29));
    context.lineTo(x(0.79), y(0.85));
    context.stroke();
    context.setLineDash([]);

    for (const [index, [horizontal, vertical]] of particles.entries()) {
      const phase = time * 0.0011 + index * 1.37;
      const drift = time === 0 ? 0 : 7;
      const tone = index % 3 === 0 ? "255, 186, 133" : "255, 236, 221";
      const opacity = 0.57 + Math.sin(phase) * 0.21;
      context.fillStyle = `rgba(${tone}, ${opacity})`;
      context.beginPath();
      context.arc(x(horizontal) + Math.sin(phase) * drift,
        y(vertical) + Math.cos(phase) * drift, index % 4 === 0 ? 2.3 : 1.4,
        0, Math.PI * 2);
      context.fill();
    }
  }

  function animate(time) {
    draw(time);
    frameId = requestAnimationFrame(animate);
  }

  function syncAnimation() {
    if (frameId) cancelAnimationFrame(frameId);
    frameId = 0;
    if (!inView || document.hidden || !width || !height) return;
    if (motion.matches) draw(0);
    else frameId = requestAnimationFrame(animate);
  }

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context.setTransform(scale, 0, 0, scale, 0, 0);
    draw(0);
    syncAnimation();
  }

  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(canvas);
  else window.addEventListener("resize", resize);

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncAnimation();
    });
    observer.observe(canvas);
  } else {
    inView = true;
  }

  motion.addEventListener("change", syncAnimation);
  document.addEventListener("visibilitychange", syncAnimation);
  resize();
}

prepareCatalog();
prepareDraftingCanvas();
