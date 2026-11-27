

const DATA_URL = "data/portfolio.json"; // relative path, works on GitHub Pages

const statusBox = document.getElementById("status");
const content = document.getElementById("content");

// ---------- Small helper to create elements safely ----------
// text is added with textContent, so data from the JSON can never inject HTML
function make(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

// ---------- Loading and error states ----------
function showLoading() {
  statusBox.textContent = "Loading portfolio...";
  statusBox.className = "status";
  statusBox.hidden = false;
  content.hidden = true;
}

function showError(message) {
  statusBox.textContent = "";
  statusBox.className = "status error";
  statusBox.setAttribute("role", "alert");

  statusBox.appendChild(make("p", "", message));

  const retry = make("button", "btn primary", "Try again");
  retry.type = "button";
  retry.addEventListener("click", loadPortfolio);
  statusBox.appendChild(retry);
}

// ---------- 1. Fetch and parse the JSON ----------
async function loadPortfolio() {
  showLoading();
  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) {
      throw new Error("Server answered with status " + response.status);
    }
    const data = await response.json();

    renderPage(data);

    statusBox.hidden = true;
    content.hidden = false;
    setupInteractions(data);
  } catch (error) {
    console.error("Could not load portfolio data:", error);
    showError("Sorry, the portfolio data could not be loaded. Please check your connection and try again.");
  }
}

// ---------- 2. Render every section from the data ----------
function renderPage(data) {
  renderHero(data.personalInfo);
  renderAbout(data.about);
  renderSkills(data.skills);
  renderProjects(data.projects);
  renderEducation(data.education);
  renderContact(data.personalInfo, data.socialLinks);
  renderFooter(data.personalInfo, data.footer);
}

function renderHero(info) {
  document.title = info.fullName + " | Portfolio";
  document.getElementById("logo").textContent = info.displayName;
  document.getElementById("heroRole").textContent = info.role;
  document.getElementById("heroName").textContent = info.fullName;
  document.getElementById("heroTagline").textContent = info.tagline;

  const cta = document.getElementById("heroCta");
  cta.textContent = info.ctaText;
  cta.href = info.ctaLink;

  const image = document.getElementById("heroImage");
  image.src = info.profileImage;
  image.alt = info.profileImageAlt;
}

function renderAbout(about) {
  const list = document.getElementById("aboutList");
  list.innerHTML = "";

  const intro = make("article", "card");
  intro.appendChild(make("h3", "", "Who I am"));
  intro.appendChild(make("p", "", about.intro));
  intro.appendChild(make("p", "", about.background));

  const interests = make("article", "card");
  interests.appendChild(make("h3", "", "Interests"));
  const interestList = make("ul", "plain-list");
  about.interests.forEach(function (interest) {
    interestList.appendChild(make("li", "", interest));
  });
  interests.appendChild(interestList);

  const goals = make("article", "card");
  goals.appendChild(make("h3", "", "Goals"));
  goals.appendChild(make("p", "", about.goals));

  list.append(intro, interests, goals);
}

function renderSkills(skills) {
  const list = document.getElementById("skillList");
  list.innerHTML = "";

  skills.forEach(function (group) {
    const card = make("article", "card");
    card.appendChild(make("h3", "", group.category));

    const items = make("ul", "chips");
    group.items.forEach(function (item) {
      items.appendChild(make("li", "", item));
    });
    card.appendChild(items);

    list.appendChild(card);
  });
}

function renderProjects(projects) {
  const list = document.getElementById("projectList");
  list.innerHTML = "";

  projects.forEach(function (project) {
    const card = make("article", "project");
    // the filter reads this attribute (technologies joined with "|")
    card.dataset.tech = project.technologies.join("|");

    const image = make("img", "project-image");
    image.src = project.image;
    image.alt = project.imageAlt || "Screenshot of " + project.title;
    image.loading = "lazy";
    image.width = 900;
    image.height = 506;
    card.appendChild(image);

    const body = make("div", "project-body");
    body.appendChild(make("h3", "", project.title));
    body.appendChild(make("p", "", project.description));

    const tags = make("ul", "chips");
    project.technologies.forEach(function (tech) {
      tags.appendChild(make("li", "", tech));
    });
    body.appendChild(tags);

    const link = make("a", "project-link", "View project");
    link.href = project.link;
    link.target = "_blank";
    link.rel = "noopener";
    body.appendChild(link);

    card.appendChild(body);
    list.appendChild(card);
  });
}

function renderEducation(education) {
  const list = document.getElementById("educationList");
  list.innerHTML = "";

  education.forEach(function (record) {
    const card = make("article", "card");
    card.appendChild(make("h3", "", record.institution));
    card.appendChild(make("p", "edu-program", record.program));
    card.appendChild(make("p", "edu-dates", record.dates));
    card.appendChild(make("p", "", record.description));
    list.appendChild(card);
  });
}

function renderContact(info, socialLinks) {
  const mail = document.getElementById("mailLink");
  mail.textContent = info.email;
  mail.href = "mailto:" + info.email;

  const list = document.getElementById("socialList");
  list.innerHTML = "";
  socialLinks.forEach(function (social) {
    const item = document.createElement("li");
    const link = make("a", "", social.name);
    link.href = social.url;
    link.target = "_blank";
    link.rel = "noopener";
    item.appendChild(link);
    list.appendChild(item);
  });
}

function renderFooter(info, footer) {
  const year = new Date().getFullYear();
  document.getElementById("footer").textContent =
    "\u00A9 " + year + " " + info.fullName + ". " + footer.text;
}

// =====================================================
// 3. Interactive features
// =====================================================

// Feature 1: dark / light mode (remembers the choice)
// Runs once at page load, so it works even if the JSON fails.
const themeBtn = document.getElementById("themeBtn");

function setTheme(isDark) {
  document.body.classList.toggle("dark", isDark);
  themeBtn.textContent = isDark ? "Light mode" : "Dark mode";
  try { localStorage.setItem("dark", isDark); } catch (e) {}
}

let savedDark = false;
try { savedDark = localStorage.getItem("dark") === "true"; } catch (e) {}
setTheme(savedDark);

themeBtn.addEventListener("click", function () {
  setTheme(!document.body.classList.contains("dark"));
});

// Feature 2: mobile menu
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", function () {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});

nav.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// Feature 3: back-to-top button (appears after scrolling down)
const toTop = document.getElementById("toTop");

toTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Feature 4: highlight the nav link of the section you are reading
const navLinks = document.querySelectorAll(".nav a");

function onScroll() {
  toTop.classList.toggle("show", window.scrollY > 400);

  let current = "";
  navLinks.forEach(function (link) {
    const section = document.querySelector(link.getAttribute("href"));
    if (section && section.getBoundingClientRect().top <= 120) {
      current = link.getAttribute("href");
    }
  });
  navLinks.forEach(function (link) {
    link.classList.toggle("active", link.getAttribute("href") === current);
  });
}
window.addEventListener("scroll", onScroll);

// These two features need the data, so they are set up after rendering.
function setupInteractions(data) {
  setupProjectFilter(data.projects);
  setupCopyEmail();
  onScroll();
}

// Feature 5: project filter (buttons are made from the technologies in the JSON)
function setupProjectFilter(projects) {
  const filterBox = document.getElementById("projectFilters");
  const cards = document.querySelectorAll("#projectList .project");
  const emptyMessage = document.getElementById("projectEmpty");
  filterBox.innerHTML = "";

  // collect each technology once
  const technologies = [];
  projects.forEach(function (project) {
    project.technologies.forEach(function (tech) {
      if (technologies.indexOf(tech) === -1) technologies.push(tech);
    });
  });

  function applyFilter(selected) {
    let visible = 0;
    cards.forEach(function (card) {
      const matches = selected === "All" || card.dataset.tech.split("|").indexOf(selected) !== -1;
      card.hidden = !matches;
      if (matches) visible++;
    });
    emptyMessage.hidden = visible > 0;
    filterBox.querySelectorAll("button").forEach(function (button) {
      const isActive = button.textContent === selected;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", isActive);
    });
  }

  ["All"].concat(technologies).forEach(function (name) {
    const button = make("button", "filter-btn", name);
    button.type = "button";
    button.addEventListener("click", function () { applyFilter(name); });
    filterBox.appendChild(button);
  });

  applyFilter("All");
}

// Feature 6: copy email button
function setupCopyEmail() {
  const copyBtn = document.getElementById("copyBtn");
  copyBtn.addEventListener("click", async function () {
    const email = document.getElementById("mailLink").textContent.trim();
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = "Copied!";
    } catch (e) {
      copyBtn.textContent = "Copy failed";
    }
    setTimeout(function () { copyBtn.textContent = "Copy email"; }, 2000);
  });
}

// Start everything
loadPortfolio();
