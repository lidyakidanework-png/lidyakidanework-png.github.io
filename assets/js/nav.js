// ===== Icon drawings (the inside of each <svg>) =====
const ICONS = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  projects: '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
  cybersecurity: '<path d="M12 3 4.5 6v6c0 4.6 3.2 7.9 7.5 9 4.3-1.1 7.5-4.4 7.5-9V6z"/><path d="m9 12 2 2 4-4"/>',
  grc: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1"/><path d="M9 10h6M9 14h6M9 18h3"/>',
  ai: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 16v4M17 18h4"/>',
  about: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  resume: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
  contact: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  panel: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
};

// ===== Your navigation, as data. Each inner list is a group between dividers. =====
const NAV_GROUPS = [
  [
    { id: "home", label: "Home", href: "index.html", icon: "home" },
    { id: "projects", label: "Projects", href: "projects.html", icon: "projects" },
  ],
  [
    { id: "cybersecurity", label: "Cybersecurity", href: "cybersecurity.html", icon: "cybersecurity" },
    { id: "grc", label: "GRC &amp; Risk", href: "grc-risk.html", icon: "grc" },
    { id: "ai", label: "AI &amp; Innovation", href: "ai-innovation.html", icon: "ai" },
  ],
  [
    { id: "about", label: "About Me", href: "about.html", icon: "about" },
    { id: "resume", label: "Resume", href: "resume.html", icon: "resume" },
    { id: "contact", label: "Contact", href: "contact.html", icon: "contact" },
  ],
];

// Wraps icon drawings in a full <svg> tag
function svgIcon(name) {
  return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;
}

// Builds the HTML for one link
function buildLink(item, root, currentPage) {
  const isActive = item.id === currentPage;
  const activeClass = isActive ? " active" : "";
  const ariaCurrent = isActive ? ' aria-current="page"' : "";

  return `
    <li>
      <a class="nav-link${activeClass}" href="${root}${item.href}"${ariaCurrent}>
        ${svgIcon(item.icon)}
        <span class="nav-label">${item.label}</span>
      </a>
    </li>`;
}

// Builds the mobile bar, backdrop, and sidebar
function buildNav() {
  const root = document.body.dataset.root || "";
  const currentPage = document.body.dataset.page;

  const groupsHtml = NAV_GROUPS.map(function (group) {
    return group
      .map(function (item) {
        return buildLink(item, root, currentPage);
      })
      .join("");
  }).join('<li class="nav-divider" aria-hidden="true"></li>');

  return `
    <header class="mobile-bar">
      <a class="sidebar-brand" href="${root}index.html">
        <span class="brand-mark">LK</span>
        <span class="mobile-name">Lidya Kidane</span>
      </a>
      <button class="menu-button" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu">
        ${svgIcon("menu")}
      </button>
    </header>
    <div class="nav-backdrop"></div>
    <nav class="sidebar" id="site-nav" aria-label="Main navigation">
      <a class="sidebar-brand" href="${root}index.html">
        <span class="brand-mark">LK</span>
        <span class="nav-label">Digital Frontier</span>
      </a>
      <ul class="nav-list">${groupsHtml}</ul>
      <button class="nav-link sidebar-toggle" type="button" aria-pressed="false">
        ${svgIcon("panel")}
        <span class="nav-label">Keep sidebar open</span>
      </button>
    </nav>`;
}

// Insert it at the very start of <body>
document.body.insertAdjacentHTML("afterbegin", buildNav());