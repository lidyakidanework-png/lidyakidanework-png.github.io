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