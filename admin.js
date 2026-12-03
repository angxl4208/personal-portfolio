
// ======================================
// 1. ADMIN LOGIN ELEMENTS
// ======================================

const adminForm = document.getElementById("adminForm");

const adminLogin = document.getElementById("adminLogin");

const adminPassword = document.getElementById("adminPassword");

const togglePassword = document.getElementById("togglePassword");

const loginStatus = document.getElementById("loginStatus");

const responsesSection = document.getElementById("responsesSection");

const responsesTable = document.getElementById("responsesTable");

const noResponses = document.getElementById("noResponses");

const logoutBtn = document.getElementById("logoutBtn");


// Demo credentials for local testing only
const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "admin123";


// ======================================
// 2. SHOW / HIDE PASSWORD
// ======================================

togglePassword.addEventListener("click", function () {

    if (adminPassword.type === "password") {

        adminPassword.type = "text";

        togglePassword.textContent = "Hide";

    } else {

        adminPassword.type = "password";

        togglePassword.textContent = "Show";

    }

});


// ======================================
// 3. ADMIN LOGIN
// ======================================

adminForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const username = document.getElementById("adminUsername").value.trim();

    const password = adminPassword.value;


    // Check username and password
    if (
        username === ADMIN_USERNAME &&
        password === ADMIN_PASSWORD
    ) {

        // Hide login section
        adminLogin.hidden = true;

        // Show responses dashboard
        responsesSection.hidden = false;

        // Clear login status
        loginStatus.textContent = "";

        // Display responses
        displayResponses();

        // Clear login form
        adminForm.reset();

        togglePassword.textContent = "Show";

    } else {

        loginStatus.textContent = "Invalid username or password.";

        loginStatus.style.color = "red";

    }

});


// ======================================
// 4. RETRIEVE RESPONSES
// ======================================

function displayResponses() {

    // Clear previous table contents
    responsesTable.innerHTML = "";

    // Get responses from localStorage
    const responses = JSON.parse(
        localStorage.getItem("responses")
    ) || [];


    // Check whether responses are available
    if (responses.length === 0) {

        noResponses.style.display = "block";

        return;

    }

    noResponses.style.display = "none";


    // Display each response
    responses.forEach(function (response) {

        const row = document.createElement("tr");

        const values = [
            response.name,
            response.email,
            response.subject,
            response.message,
            response.timestamp
        ];

        values.forEach(function (value) {

            const cell = document.createElement("td");

            // Use textContent to prevent HTML injection
            cell.textContent = value || "";

            row.appendChild(cell);

        });

        responsesTable.appendChild(row);

    });

}


// ======================================
// 5. ADMIN LOGOUT
// ======================================

logoutBtn.addEventListener("click", function () {

    // Hide dashboard
    responsesSection.hidden = true;

    // Show login form
    adminLogin.hidden = false;

    // Clear login form
    adminForm.reset();

    // Reset password visibility
    adminPassword.type = "password";

    togglePassword.textContent = "Show";

    // Clear login status
    loginStatus.textContent = "";

});
