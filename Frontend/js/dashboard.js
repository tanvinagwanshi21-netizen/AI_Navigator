
/* ==========================================
   DASHBOARD JAVASCRIPT
========================================== */

// Read user information saved during login
const savedUser = localStorage.getItem("user");

let userName = "Student";

if (savedUser) {
    try {
        const userData = JSON.parse(savedUser);

        if (userData.name) {
            userName = userData.name;
        }

    } catch (error) {
        console.error("Could not read user information.");
    }
}

// Display the user's name
document.getElementById("userName").textContent = userName;

document.getElementById("welcomeName").textContent = userName;


// ==========================================
// SIDEBAR TOGGLE
// ==========================================

const sidebar = document.getElementById("sidebar");

const sidebarToggle = document.getElementById("sidebarToggle");

sidebarToggle.addEventListener("click", function () {

    sidebar.classList.toggle("show");

});


// ==========================================
// LOGOUT
// ==========================================

const logoutButton = document.getElementById("logoutButton");

logoutButton.addEventListener("click", function () {

    // Remove authentication information
    localStorage.removeItem("access_token");
    localStorage.removeItem("user");

    // Redirect to login page
    window.location.href = "login.html";

});


// ==========================================
// TODAY'S TASKS
// ==========================================

const taskCheckboxes = document.querySelectorAll(
    ".focus-task input[type='checkbox']"
);

// Load saved task status
taskCheckboxes.forEach(function (checkbox) {

    const savedStatus = localStorage.getItem(checkbox.id);

    if (savedStatus === "completed") {
        checkbox.checked = true;
    }

    // Save task status whenever changed
    checkbox.addEventListener("change", function () {

        if (checkbox.checked) {

            localStorage.setItem(checkbox.id, "completed");

        } else {

            localStorage.removeItem(checkbox.id);

        }

    });

});
