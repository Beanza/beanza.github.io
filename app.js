// Keep this copy synchronized with data.json so the site also works from file://.
const EMBEDDED_DATA = {
  "updated": "2026-12-11",
  "profile": {
    "name": "窦建秋",
    "role": "机械工程硕士在读",
    "affiliation": "北京服装学院",
    "portrait": "https://avatars.githubusercontent.com/u/53388018?v=4&s=440",
    "bio": [
      "我的研究兴趣是服装版型生成与计算机视觉。我关注如何从服装图像和设计图中推断二维裁片与缝合关系，以及怎样利用三维服装仿真检验生成的纸样。",
      "近期实践包括纸样表示分析、生成方法复现和局部修版。"
    ],
    "interests": ["服装版型生成", "计算机视觉", "服装仿真"],
    "email": "",
    "links": {
      "github": "https://github.com/Beanza",
      "scholar": "",
      "cv": "",
      "archive": "https://beanza.github.io/projects.html"
    },
    "news": [
      {
        "date": "2026.12",
        "text": "《衣庄：西草市》开放网页版试玩。",
        "url": "https://beanza.github.io/yizhuang-game/"
      }
    ]
  },
  "publications": [],
  "projects": [
    {
      "name": "《衣庄：西草市》",
      "description": "以 1917 年冬的北京前门西草市为背景的互动叙事游戏，包含裁衣、试身与舞台演出。",
      "tags": ["JavaScript", "网页交互", "服装文化"],
      "repoUrl": "https://github.com/Beanza/yizhuang-game",
      "demoUrl": "https://beanza.github.io/yizhuang-game/"
    }
  ],
  "experience": [
    {
      "period": "2026.09 – 至今",
      "title": "机械工程硕士在读",
      "organization": "北京服装学院",
      "details": "研究兴趣包括服装版型生成、计算机视觉和服装仿真。"
    },
    {
      "period": "2026.07 起",
      "title": "智能虚拟试衣镜项目 · 服装版型模块",
      "organization": "",
      "details": "负责服装版型模块的算法设计、模型微调与测试，并参与系统联调。"
    },
    {
      "period": "2018.09 – 2022.06",
      "title": "计算机科学与技术本科",
      "organization": "邯郸学院",
      "details": ""
    }
  ]
};

const byId = id => document.getElementById(id);
const entries = value => Array.isArray(value) ? value : [];
const lines = value => typeof value === "string" ? [value] : entries(value);
const themeKey = "academic-homepage-theme";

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
    if (["http:", "https:"].includes(url.protocol)) return url.href;
    if (allowMail && url.protocol === "mailto:") return url.href;
    const isRelative = !/^(?:[a-z][a-z\d+.-]*:|[\\/])/i.test(value.trim());
    if (location.protocol === "file:" && isRelative && url.protocol === "file:") {
      return url.href;
    }
  } catch {
    return null;
  }
  return null;
}

function link(label, url, className) {
  const href = safeUrl(url, true);
  if (!href) return null;
  const anchor = element("a", className, label);
  anchor.href = href;
  return anchor;
}

function appendLinks(parent, pairs) {
  const row = element("div", "entry-links");
  for (const [label, url] of pairs) {
    const anchor = link(label, url);
    if (anchor) row.append(anchor);
  }
  if (row.childElementCount) parent.append(row);
}

function appendTags(parent, tags) {
  const list = element("ul", "entry-tags");
  for (const tag of entries(tags)) list.append(element("li", "tag", tag));
  if (list.childElementCount) parent.append(list);
}

function appendImage(parent, className, src, alt = "") {
  const url = safeUrl(src);
  if (!url) return;
  const wrapper = element("div", className);
  const image = element("img");
  image.alt = alt;
  image.loading = "lazy";
  image.addEventListener("error", () => wrapper.remove(), { once: true });
  image.src = url;
  wrapper.append(image);
  parent.append(wrapper);
}

function applyTheme() {
  const toggle = byId("theme-toggle");
  const preference = window.matchMedia("(prefers-color-scheme: dark)");
  let choice;
  try {
    choice = localStorage.getItem(themeKey);
  } catch {
    choice = null;
  }
  if (choice !== "dark" && choice !== "light") choice = null;
  function update() {
    const dark = (choice ?? (preference.matches ? "dark" : "light")) === "dark";
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    toggle.setAttribute("aria-pressed", String(dark));
    const label = dark ? "Switch to light mode" : "Switch to dark mode";
    toggle.setAttribute("aria-label", label);
    toggle.title = label;
    (toggle.querySelector("[data-theme-label]") || toggle).textContent = dark ? "Light" : "Dark";
  }
  toggle.addEventListener("click", () => {
    choice = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(themeKey, choice);
    } catch {
      // The current page can still change theme if browser storage is unavailable.
    }
    update();
  });
  preference.addEventListener("change", () => {
    if (!choice) update();
  });
  update();
}

async function loadData() {
  try {
    const response = await fetch("./data.json");
    if (!response.ok) throw new Error("Could not fetch data.json");
    const data = await response.json();
    if (!data.profile?.name || !Array.isArray(data.publications)) {
      throw new Error("Invalid homepage data");
    }
    return data;
  } catch {
    return EMBEDDED_DATA;
  }
}

function renderProfile(profile, data) {
  for (const id of ["site-name", "profile-name", "footer-name"]) {
    byId(id).textContent = profile.name;
  }
  document.title = `${profile.name} · Academic Homepage`;
  const role = byId("profile-role");
  role.textContent = [profile.role, profile.affiliation].filter(Boolean).join(" · ");
  role.hidden = !role.textContent;
  const portrait = byId("portrait");
  const portraitUrl = safeUrl(profile.portrait);
  if (portraitUrl) {
    portrait.addEventListener("error", () => { portrait.hidden = true; }, { once: true });
    portrait.alt = profile.portraitAlt || `Profile image of ${profile.name}`;
    portrait.src = portraitUrl;
    portrait.hidden = false;
  }

  const bio = byId("bio");
  for (const paragraph of lines(profile.bio)) bio.append(element("p", "", paragraph));
  const interests = byId("interests");
  for (const interest of entries(profile.interests)) {
    interests.append(element("li", "", interest));
  }
  interests.hidden = !interests.childElementCount;
  byId("interests-heading").hidden = interests.hidden;

  const socials = byId("social-links");
  const socialUrls = profile.links || {};
  const email = profile.email?.trim();
  const channels = [
    ["Email", email && `mailto:${email}`],
    ["GitHub", socialUrls.github],
    ["Google Scholar", socialUrls.scholar],
    ["CV", socialUrls.cv]
  ];
  for (const [name, url] of channels) {
    const anchor = link(name, url, "social-link");
    if (anchor) {
      const item = element("li");
      item.append(anchor);
      socials.append(item);
    }
  }
  socials.hidden = !socials.childElementCount;

  const archive = byId("projects-archive");
  const archiveUrl = safeUrl(socialUrls.archive);
  if (archiveUrl) {
    archive.href = archiveUrl;
    archive.hidden = false;
  }

  const lastUpdated = byId("last-updated");
  const date = data.updated;
  if (date) {
    lastUpdated.textContent = `Updated ${date}`;
    lastUpdated.hidden = false;
    if (/^\d{4}/.test(date)) byId("footer-year").textContent = date.slice(0, 4);
  }
}

function renderNews(items) {
  const news = byId("news");
  for (const item of entries(items)) {
    const row = element("li", "news-entry");
    if (item.date) {
      const date = element("time", "news-date", item.date);
      const month = item.date.replaceAll(".", "-");
      if (/^\d{4}(?:-\d{2}){1,2}$/.test(month)) date.dateTime = month;
      row.append(date);
    }
    const body = link(item.text, item.url) || element("span", "", item.text);
    row.append(body);
    news.append(row);
  }
  news.hidden = !news.childElementCount;
  byId("news-heading").hidden = news.hidden;
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const previousFocus = document.activeElement;
    const field = element("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.cssText = "position:fixed;top:0;left:0;opacity:0;pointer-events:none";
    document.body.append(field);
    field.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch {
      // The expandable BibTeX remains available for manual copying.
    } finally {
      field.remove();
      previousFocus?.focus();
    }
    return copied;
  }
}

function bibtexPanel(citation) {
  const disclosure = element("details", "bibtex");
  const pre = element("pre");
  pre.append(element("code", "", citation));
  const button = element("button", "bibtex-copy", "Copy");
  button.type = "button";
  const status = element("span", "copy-status");
  status.setAttribute("role", "status");
  let timer;
  button.addEventListener("click", async () => {
    clearTimeout(timer);
    const copied = await copyText(citation);
    button.textContent = copied ? "Copied!" : "Copy";
    status.textContent = copied ? "Copied!" : "Select the text to copy it manually.";
    timer = setTimeout(() => {
      button.textContent = "Copy";
      status.textContent = "";
    }, 2000);
  });
  disclosure.append(element("summary", "", "BibTeX"), pre, button, status);
  return disclosure;
}

function authorKey(name) {
  return String(name).normalize("NFKC").toLocaleLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
}

function publicationCard(paper, profileNames) {
  const card = element("article", "publication-entry");
  appendImage(card, "publication-media", paper.thumbnail, paper.thumbnailAlt);
  const content = element("div", "publication-content");
  const title = element("h3", "", paper.title);
  if (paper.selected) title.append(" ", element("span", "badge selected", "Selected"));
  content.append(title);
  const authors = element("p", "pub-authors");
  for (const [index, author] of entries(paper.authors).entries()) {
    if (index) authors.append(", ");
    if (profileNames.has(authorKey(author))) authors.append(element("strong", "", author));
    else authors.append(author);
  }
  if (authors.textContent) content.append(authors);
  const venue = [paper.venue, paper.year].filter(Boolean).join(" · ");
  if (venue) content.append(element("p", "pub-meta", venue));
  appendTags(content, paper.tags);
  appendLinks(content, [["Paper", paper.paperUrl], ["Code", paper.codeUrl], ["Project", paper.projectUrl]]);
  if (paper.bibtex?.trim()) content.append(bibtexPanel(paper.bibtex));
  card.append(content);
  return card;
}

function renderPublications(data) {
  const publications = [...entries(data.publications)]
    .sort((left, right) => (Number(right.year) || 0) - (Number(left.year) || 0));
  const profileNames = new Set([data.profile.name, ...entries(data.profile.authorNames)].map(authorKey));
  const publicationList = byId("publication-list");
  const status = byId("publication-status");
  const search = byId("publication-search");
  const year = byId("publication-year");
  const tags = byId("publication-tags");
  const choices = [...new Set(publications.flatMap(paper => entries(paper.tags)))].sort();
  const years = [...new Set(publications.map(paper => paper.year).filter(Boolean).map(String))];
  year.replaceChildren(new Option("All years", ""), ...years.map(value => new Option(value, value)));
  let filter = "all";

  function update() {
    const keywords = search.value.toLocaleLowerCase().trim().split(/\s+/u).filter(Boolean);
    const matches = publications.filter(paper => {
      if (year.value && String(paper.year) !== year.value) return false;
      if (filter === "selected" && !paper.selected) return false;
      if (filter.startsWith("tag:") && !entries(paper.tags).includes(filter.slice(4))) return false;
      const searchText = [paper.title, ...entries(paper.authors), paper.venue,
        ...entries(paper.tags), paper.year].join(" ").toLocaleLowerCase();
      return keywords.every(keyword => searchText.includes(keyword));
    });
    publicationList.replaceChildren(...matches.map(paper => publicationCard(paper, profileNames)));
    if (!publications.length) status.textContent = "No publications are listed yet.";
    else if (!matches.length) status.textContent = "No publications match these filters.";
    else status.textContent = `Showing ${matches.length} of ${publications.length}`;
  }

  const filters = [["all", "All"], ["selected", "Selected"], ...choices.map(tag => [`tag:${tag}`, tag])];
  for (const [value, label] of filters) {
    const button = element("button", "filter-button", label);
    button.type = "button";
    button.setAttribute("aria-pressed", String(value === filter));
    button.addEventListener("click", () => {
      tags.querySelector("[aria-pressed=true]")?.setAttribute("aria-pressed", "false");
      button.setAttribute("aria-pressed", "true");
      filter = value;
      update();
    });
    tags.append(button);
  }
  search.addEventListener("input", update);
  year.addEventListener("change", update);
  update();
}

function renderProjects(projects) {
  const list = byId("project-list");
  for (const project of entries(projects)) {
    const row = element("article", "project-entry");
    appendImage(row, "project-media", project.thumbnail || project.image, project.imageAlt);
    const content = element("div", "project-content");
    content.append(element("h3", "", project.name));
    if (project.description) content.append(element("p", "", project.description));
    appendTags(content, project.tags);
    appendLinks(content, [["Demo", project.demoUrl], ["Code", project.repoUrl]]);
    row.append(content);
    list.append(row);
  }
}

function renderExperience(experience) {
  const list = byId("experience-list");
  for (const position of entries(experience)) {
    const row = element("article", "experience-entry");
    if (position.period) row.append(element("p", "experience-period", position.period));
    const content = element("div", "experience-content");
    content.append(element("h3", "", position.title));
    if (position.organization) content.append(element("p", "experience-org", position.organization));
    const details = element("ul", "experience-details");
    for (const detail of lines(position.details)) details.append(element("li", "", detail));
    if (details.childElementCount) content.append(details);
    row.append(content);
    list.append(row);
  }
}

async function init() {
  applyTheme();
  const data = await loadData();
  if (!data.profile) {
    const status = byId("site-status");
    status.textContent = "The homepage data could not be loaded.";
    status.hidden = false;
    return;
  }
  renderProfile(data.profile, data);
  renderNews(data.profile.news);
  renderPublications(data);
  renderProjects(data.projects);
  renderExperience(data.experience);
}

void init();
