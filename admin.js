
const adminForm = document.getElementById("adminForm");
const adminLogin = document.getElementById("adminLogin");
const adminPassword = document.getElementById("adminPassword");
const togglePassword = document.getElementById("togglePassword");
const loginStatus = document.getElementById("loginStatus");
const responsesSection = document.getElementById("responsesSection");
const responsesTable = document.getElementById("responsesTable");
const noResponses = document.getElementById("noResponses");
const logoutBtn = document.getElementById("logoutBtn");

// Show / hide password
togglePassword.addEventListener("click", function () {
    if (adminPassword.type === "password") {
        adminPassword.type = "text";
        togglePassword.textContent = "Hide";
    } else {
        adminPassword.type = "password";
        togglePassword.textContent = "Show";
    }
});

// Admin login
adminForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const username = document.getElementById("adminUsername").value.trim();
    const password = adminPassword.value;

    loginStatus.textContent = "Checking login...";
    loginStatus.style.color = "inherit";

    try {
        const response = await fetch(SCRIPT_URL, {
            method: "POST",
            body: JSON.stringify({
                action: "login",
                username,
                password
            })
        });

        const result = await response.json();

        if (!result.success) {
            throw new Error(result.message || "Invalid login.");
        }

        // Store temporary login token in this browser session
        sessionStorage.setItem("adminToken", result.token);

        adminLogin.hidden = true;
        responsesSection.hidden = false;

        loginStatus.textContent = "";
        adminForm.reset();
        togglePassword.textContent = "Show";

        await displayResponses();

    } catch (error) {
        console.error("Admin login error:", error);
        loginStatus.textContent = error.message || "Login failed.";
        loginStatus.style.color = "red";
    }
});

// Retrieve responses from Google Sheets
async function displayResponses() {
    responsesTable.innerHTML = "";
    noResponses.textContent = "Loading messages...";
    noResponses.style.display = "block";

    try {
        const response = await fetch(SCRIPT_URL, {
            method: "POST",
            body: JSON.stringify({
                action: "getResponses",
                token: sessionStorage.getItem("adminToken")
            })
        });

        const result = await response.json();

        if (!result.success) {
            throw new Error(result.message || "Unable to retrieve messages.");
        }

        const responses = result.responses || [];

        if (responses.length === 0) {
            noResponses.textContent = "No messages received yet.";
            return;
        }

        noResponses.style.display = "none";

        responses.forEach(function (item) {
            const row = document.createElement("tr");

            const values = [
                item.name,
                item.email,
                item.subject,
                item.message,
                item.timestamp
            ];

            values.forEach(function (value) {
                const cell = document.createElement("td");
                cell.textContent = value || "";
                row.appendChild(cell);
            });

            responsesTable.appendChild(row);
        });

    } catch (error) {
        console.error("Response retrieval error:", error);
        noResponses.textContent = error.message ||
            "Unable to load messages.";
    }
}

// Admin logout
logoutBtn.addEventListener("click", function () {
    sessionStorage.removeItem("adminToken");

    responsesSection.hidden = true;
    adminLogin.hidden = false;

    adminForm.reset();
    adminPassword.type = "password";
    togglePassword.textContent = "Show";
    loginStatus.textContent = "";
});
