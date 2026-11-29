// Find the elements I need
const sidebar = document.querySelector(".sidebar");
const toggleButton = document.querySelector(".sidebar-toggle");

//What happens when the button is clicked
function toggleSidebar() {
    sidebar.classList.toggle("pinned");
    
    const isPinned = sidebar.classList.contains("pinned");
    const label = toggleButton.querySelector(".nav-label");
    
    if (isPinned) {
         label.textContent = "Collapse sidebar";
    } else {
        label.textContent = "Keep sidebar open";

    }

    toggleButton.setAttribute("aria-pressed", isPinned);
} 

//Listen for clicks on the button 
toggleButton.addEventListener("click", toggleSidebar);

// ===== Mobile menu =====
const menuButton = document.querySelector(".menu-button");
const backdrop = document.querySelector(".nav-backdrop");

function setMenu(open) {
  document.body.classList.toggle("nav-open", open);
  menuButton.setAttribute("aria-expanded", open);

  if (open) {
    menuButton.setAttribute("aria-label", "Close menu");
  } else {
    menuButton.setAttribute("aria-label", "Open menu");
  }
}

function handleMenuClick() {
  const isOpen = document.body.classList.contains("nav-open");
  setMenu(!isOpen);
}

function closeMenu() {
  setMenu(false);
}

function handleKeydown(event) {
  if (event.key === "Escape") {
    closeMenu();
  }
}

menuButton.addEventListener("click", handleMenuClick);
backdrop.addEventListener("click", closeMenu);
document.addEventListener("keydown", handleKeydown);