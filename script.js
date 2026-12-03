
// ======================================
// 1. LIGHT AND DARK THEME TOGGLE
// ======================================

const themeToggle = document.getElementById("themeToggle");

// Apply the saved theme when the page loads
let savedTheme = localStorage.getItem("theme") || "dark";

document.documentElement.setAttribute("data-theme", savedTheme);

// Update theme button icon
function updateThemeIcon() {

    if (savedTheme === "dark") {
        themeToggle.textContent = "☀️";
    } else {
        themeToggle.textContent = "🌙";
    }

}

// Initial theme icon
updateThemeIcon();


// Switch theme when button is clicked
themeToggle.addEventListener("click", function () {

    if (savedTheme === "dark") {
        savedTheme = "light";
    } else {
        savedTheme = "dark";
    }

    // Apply selected theme
    document.documentElement.setAttribute(
        "data-theme",
        savedTheme
    );

    // Save theme in localStorage
    localStorage.setItem("theme", savedTheme);

    // Update button icon
    updateThemeIcon();

});
