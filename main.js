"use strict";

const byId = (id) => document.getElementById(id);
const entries = (value) => Array.isArray(value) ? value : [];
const normalize = (value) => String(value ?? "").normalize("NFKC").toLocaleLowerCase().trim();

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function safeUrl(value, allowMail = false) {
  if (typeof value !== "string" || !value.trim()) return null;
  try {
    const url = new URL(value, document.baseURI);
    if (url.protocol === "http:" || url.protocol === "https:") return url.href;
    if (allowMail && url.protocol === "mailto:") return url.href;
    const relative = !/^(?:[a-z][a-z\d+.-]*:|[\\/])/i.test(value.trim());
    if (location.protocol === "file:" && relative && url.protocol === "file:") return url.href;
  } catch {
    return null;
  }
  return null;
}

function link(label, value, className) {
  const href = safeUrl(value, true);
  if (!href || !label) return null;
  const anchor = element("a", className, label);
  anchor.href = href;
  return anchor;
}

function imageSource(value) {
  if (typeof value === "string" && /^data:image\/(?:png|jpeg|webp);base64,[\w+/=]+$/i.test(value)) return value;
  return safeUrl(value);
}

function setText(id, value) {
  const node = byId(id);
  if (node) node.textContent = value ?? "";
}

function renderProfile(profile, data) {
  const name = profile.name || "";
  setText("site-name", name);
  setText("footer-name", name);
  setText("profile-name", [name, profile.chineseName !== name && profile.chineseName].filter(Boolean).join(" · "));
  if (name) document.title = name + " · Academic Homepage";
  const affiliation = byId("profile-affiliation");
  setText("profile-role", affiliation ? profile.role : [profile.role, profile.affiliation].filter(Boolean).join(" · "));
  if (affiliation) {
    affiliation.append(link(profile.affiliation, profile.affiliationUrl) || document.createTextNode(profile.affiliation || ""));
    affiliation.hidden = !profile.affiliation;
  }

  const portrait = byId("portrait");
  const portraitUrl = imageSource(profile.avatar);
  const initials = name.split(/\s+/u).slice(0, 2).map((part) => Array.from(part)[0] || "").join("").toUpperCase();
  const fallback = element("span", "portrait-placeholder", initials || "—");
  fallback.setAttribute("role", "img");
  fallback.setAttribute("aria-label", "Portrait unavailable");
  if (portraitUrl) {
    const image = element("img");
    image.alt = profile.avatarAlt || "Portrait of " + name;
    image.addEventListener("error", () => portrait.replaceChildren(fallback), { once: true });
    image.src = portraitUrl;
    portrait.replaceChildren(image);
  } else {
    portrait.replaceChildren(fallback);
  }

  for (const paragraph of entries(profile.bio)) byId("bio").append(element("p", "", paragraph));
  const interests = byId("research-interests");
  for (const term of entries(profile.interests)) interests.append(element("li", "interest-tag", term));
  interests.hidden = !interests.childElementCount;
  const interestsHeading = byId("research-heading");
  if (interestsHeading) interestsHeading.hidden = interests.hidden;

  const links = byId("profile-links");
  const email = typeof profile.email === "string" ? profile.email.trim() : "";
  const channels = [...entries(profile.links)];
  if (email && !channels.some((channel) => /^mailto:/i.test(channel.url || ""))) {
    channels.unshift({ label: "Email", url: "mailto:" + email });
  }
  for (const { label, url } of channels) {
    const anchor = link(label, url, "profile-link");
    if (!anchor) continue;
    if (links.matches("ul, ol")) {
      const row = element("li");
      row.append(anchor);
      links.append(row);
    } else {
      links.append(anchor);
    }
  }
  links.hidden = !links.childElementCount;

  const archive = byId("archive-link");
  const archiveUrl = safeUrl(data.archiveUrl);
  if (archive && archiveUrl) archive.href = archiveUrl;
  if (archive) archive.hidden = !archiveUrl;
  setText("last-updated", data.updated ? "Last updated " + data.updated : "");
  setText("footer-year", /^\d{4}/.test(data.updated || "") ? data.updated.slice(0, 4) : new Date().getFullYear());
}

function renderNews(items) {
  const list = byId("news-list");
  const button = byId("news-toggle");
  let expanded = false;
  const rows = entries(items).slice().sort((first, second) => String(second.date || "").localeCompare(String(first.date || "")));

  function render() {
    list.replaceChildren();
    if (!rows.length) list.append(element("li", "news-item", "No news listed yet."));
    for (const item of rows.slice(0, expanded ? rows.length : 5)) {
      const row = element("li", "news-item");
      if (item.date) {
        const date = element("time", "news-date", item.date);
        const iso = String(item.date).replaceAll(".", "-");
        if (/^\d{4}(?:-\d{2}){1,2}$/.test(iso)) date.dateTime = iso;
        row.append(date);
      }
      const body = element("span", "news-content");
      body.append(link(item.content, item.url) || document.createTextNode(item.content || ""));
      row.append(body);
      list.append(row);
    }
    button.hidden = rows.length <= 5;
    button.textContent = expanded ? "Show less" : "Show more";
    button.setAttribute("aria-expanded", String(expanded));
  }
  button.addEventListener("click", () => {
    expanded = !expanded;
    render();
  });
  render();
}

// 文件模式下，浏览器可能不开放 Clipboard API，使用临时选区复制。
async function copyCitation(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const trigger = document.activeElement;
    const field = element("textarea");
    field.value = text;
    field.readOnly = true;
    field.style.cssText = "position:fixed;inset:0 auto auto 0;opacity:0;pointer-events:none";
    document.body.append(field);
    field.select();
    try {
      return document.execCommand("copy");
    } catch {
      return false;
    } finally {
      field.remove();
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
    }
  }
}

function citation(bibtex) {
  const details = element("details", "publication-citation");
  const summary = element("summary", "publication-link", "BibTeX");
  const body = element("div", "publication-bibtex");
  const copy = element("button", "bibtex-copy", "Copy");
  const code = element("pre");
  const feedback = element("span", "bibtex-feedback");
  let timer;
  copy.type = "button";
  feedback.setAttribute("role", "status");
  code.tabIndex = 0;
  code.append(element("code", "", bibtex));
  copy.addEventListener("click", async () => {
    clearTimeout(timer);
    const copied = await copyCitation(bibtex);
    copy.textContent = copied ? "Copied!" : "Copy";
    feedback.textContent = copied ? "" : "Copy unavailable. Select the citation text to copy it.";
    if (copied) timer = setTimeout(() => { copy.textContent = "Copy"; }, 2000);
  });
  body.append(copy, code, feedback);
  details.append(summary, body);
  return details;
}

function publicationRow(item) {
  const row = element("li", "publication-row");
  const media = element("div", "publication-media");
  const imageUrl = imageSource(item.teaser);
  const placeholder = () => element("div", "publication-placeholder", "Figure unavailable");
  if (imageUrl) {
    const image = element("img");
    image.alt = item.teaserAlt || "Illustration for " + item.title;
    image.loading = "lazy";
    image.addEventListener("error", () => media.replaceChildren(placeholder()), { once: true });
    image.src = imageUrl;
    media.append(image);
  } else {
    media.append(placeholder());
  }

  const content = element("div", "publication-content");
  content.append(element("h3", "publication-title", item.title));
  const authors = entries(item.authors);
  if (authors.length) {
    const authorLine = element("p", "publication-authors");
    authors.forEach((author, index) => {
      if (index) authorLine.append(document.createTextNode(", "));
      const name = typeof author === "string" ? author : author.name;
      authorLine.append(author.self ? element("strong", "publication-author-self", name) : document.createTextNode(name));
    });
    content.append(authorLine);
  }
  const meta = [item.type === "project" ? "Project" : "", item.venue, item.year].filter(Boolean).join(" · ");
  if (meta) content.append(element("p", "publication-meta", meta));
  if (item.summary) content.append(element("p", "publication-summary", item.summary));

  const resources = element("div", "publication-links");
  for (const [field, label] of [["paper", "Paper"], ["project", "Project"], ["code", "Code"], ["video", "Video"]]) {
    const anchor = link(label, item.links?.[field], "publication-link");
    if (anchor) resources.append(anchor);
  }
  if (item.bibtex) resources.append(citation(item.bibtex));
  if (resources.childElementCount) content.append(resources);
  row.append(media, content);
  return row;
}

function initPublications(items) {
  const publications = entries(items);
  const list = byId("publication-list");
  const filters = byId("publication-filters");
  const tagList = byId("publication-tags");
  const search = byId("publication-search");
  const yearField = byId("publication-year");
  const status = byId("publication-status");
  const initialSelection = publications.some((item) => item.selected) ? "selected" : "all";
  let selection = initialSelection;
  let topic = "";
  // 复用成果节点，切换筛选条件后仍保留各条引用的展开状态。
  const rowsByItem = new Map(publications.map((item) => [item, publicationRow(item)]));

  if (!publications.length) {
    filters.hidden = true;
    list.append(element("li", "publication-empty", "No publications listed yet."));
    return;
  }
  filters.hidden = false;
  function chip(label, value, group) {
    const button = element("button", "filter-chip", label);
    button.type = "button";
    button.dataset[group] = value;
    return button;
  }
  // 精选、年份、主题和关键字使用同一份条目，可叠加筛选。
  let selectionButtons = Array.from(filters.querySelectorAll("button[data-selection]"));
  if (!selectionButtons.length) {
    const group = element("div", "publication-selection filter-chips");
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", "Publication selection");
    group.append(chip("Selected", "selected", "selection"), chip("All", "all", "selection"));
    filters.prepend(group);
    selectionButtons = Array.from(group.querySelectorAll("button"));
  }
  const topics = Array.from(new Set(publications.flatMap((item) => entries(item.tags)))).sort((first, second) => first.localeCompare(second));
  const tagButtons = topics.map((tag) => chip(tag, tag, "topic"));
  tagList.replaceChildren(...tagButtons);
  tagList.hidden = !tagButtons.length;

  if (yearField) {
    const years = Array.from(new Set(publications.map((item) => item.year).filter(Boolean))).sort((a, b) => Number(b) - Number(a));
    for (const year of years) {
      const option = element("option", "", year);
      option.value = String(year);
      yearField.append(option);
    }
    const yearWrapper = yearField.closest(".filter-field");
    if (yearWrapper) yearWrapper.hidden = !years.length;
    yearField.addEventListener("change", render);
  }

  function render() {
    const terms = normalize(search.value).split(/\s+/u).filter(Boolean);
    const year = yearField?.value || "";
    const results = publications.filter((item) => {
      const authors = entries(item.authors).map((author) => typeof author === "string" ? author : author.name);
      const searchable = normalize([item.title, item.venue, item.year, item.summary, ...authors, ...entries(item.tags)].filter(Boolean).join(" "));
      return (selection === "all" || item.selected) && (!topic || entries(item.tags).includes(topic))
        && (!year || String(item.year) === year) && terms.every((term) => searchable.includes(term));
    });
    for (const button of selectionButtons) button.setAttribute("aria-pressed", String(button.dataset.selection === selection));
    for (const button of tagButtons) button.setAttribute("aria-pressed", String(button.dataset.topic === topic));
    const projectsOnly = results.length > 0 && results.every((item) => item.type === "project");
    const recordType = projectsOnly ? "project" : "result";
    status.textContent = results.length + " " + recordType + (results.length === 1 ? "" : "s");
    list.replaceChildren(...results.map((item) => rowsByItem.get(item)));
    if (!results.length) {
      const empty = element("li", "publication-empty");
      const reset = element("button", "filter-chip", "Reset filters");
      reset.type = "button";
      reset.addEventListener("click", () => {
        selection = "all";
        topic = "";
        search.value = "";
        if (yearField) yearField.value = "";
        render();
        search.focus();
      });
      empty.append(element("p", "", "No results match these filters."), reset);
      list.append(empty);
    }
  }

  for (const button of selectionButtons) button.addEventListener("click", () => { selection = button.dataset.selection; render(); });
  for (const button of tagButtons) button.addEventListener("click", () => { topic = topic === button.dataset.topic ? "" : button.dataset.topic; render(); });
  filters.addEventListener("submit", (event) => event.preventDefault());
  search.addEventListener("input", render);
  render();
}

function renderExperience(experience, honors) {
  const experienceList = byId("experience-list");
  for (const item of entries(experience)) {
    const row = element("li", "experience-item");
    const time = element("div", "experience-period", item.period);
    const body = element("div", "experience-content");
    if (item.role) body.append(element("h3", "", item.role));
    if (item.organization) body.append(element("p", "experience-organization", item.organization));
    if (item.description) body.append(element("p", "experience-description", item.description));
    row.append(time, body);
    experienceList.append(row);
  }
  const honorsList = byId("honors-list");
  for (const item of entries(honors)) {
    const row = element("li", "honor-item");
    const content = element("div");
    content.append(element("h3", "", item.title));
    if (item.issuer) content.append(element("p", "", item.issuer));
    const year = element("time", "", item.year);
    if (item.year) year.dateTime = String(item.year);
    row.append(year, content);
    honorsList.append(row);
  }
  honorsList.hidden = !honorsList.childElementCount;
  const honorsHeading = byId("honors-title");
  if (honorsHeading) honorsHeading.hidden = honorsList.hidden;
}

function setupNavigation() {
  const navLinks = Array.from(document.querySelectorAll("nav a[href^='#']"));
  const sections = navLinks.map((anchor) => ({ anchor, section: byId(anchor.hash.slice(1)) })).filter((item) => item.section);
  if (!sections.length) return;
  const header = document.querySelector(".site-header");
  let scheduled = false;
  function update() {
    scheduled = false;
    const threshold = (header?.getBoundingClientRect().bottom || 0) + 24;
    let current = sections[0];
    for (const item of sections) {
      if (item.section.getBoundingClientRect().top <= threshold) current = item;
    }
    const maxScroll = document.documentElement.scrollHeight - innerHeight;
    if (maxScroll > 0 && scrollY >= maxScroll - 2) current = sections[sections.length - 1];
    for (const item of sections) {
      if (item === current) item.anchor.setAttribute("aria-current", "location");
      else item.anchor.removeAttribute("aria-current");
    }
  }
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(update);
  }
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  update();
}

function setupTheme() {
  const toggle = byId("theme-toggle");
  if (!toggle) return;
  const key = "academic-homepage-theme";
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  let choice;
  try { choice = localStorage.getItem(key); } catch { choice = null; }
  if (choice !== "light" && choice !== "dark") choice = null;
  function update() {
    const dark = (choice || (systemTheme.matches ? "dark" : "light")) === "dark";
    document.documentElement.classList.toggle("dark", dark);
    toggle.setAttribute("aria-pressed", String(dark));
    toggle.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    const label = toggle.querySelector("[data-theme-label]");
    if (label) label.textContent = dark ? "Light" : "Dark";
  }
  toggle.addEventListener("click", () => {
    choice = document.documentElement.classList.contains("dark") ? "light" : "dark";
    try { localStorage.setItem(key, choice); } catch { /* 文件模式可能禁用存储。 */ }
    update();
  });
  systemTheme.addEventListener("change", () => { if (!choice) update(); });
  update();
}

// 公开网址始终显示真实资料。示例只在本地显式开启。
const localPage = location.protocol === "file:" || ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
const showDemo = localPage && new URLSearchParams(location.search).get("demo") === "1";
const data = showDemo ? window.ACADEMIC_DATA?.demo : window.ACADEMIC_DATA?.real;
setupTheme();
if (data?.profile) {
  document.documentElement.lang = showDemo ? "en" : "zh-CN";
  const demoNotice = byId("demo-notice");
  if (demoNotice) demoNotice.hidden = !showDemo;
  renderProfile(data.profile, data);
  renderNews(data.news);
  initPublications(data.publications);
  renderExperience(data.experience, data.honors);
  setupNavigation();
} else {
  setText("publication-status", "Academic data unavailable.");
}
