
/* ==========================================
   PROFILE & SETTINGS
========================================== */

const PROFILE_KEY = "careerNavigatorProfile";
const CAREER_KEY = "careerNavigatorCareerPreferences";
const SETTINGS_KEY = "careerNavigatorSettings";

const profileForm = document.getElementById("profileForm");
const careerForm = document.getElementById("careerForm");

const profileMessage = document.getElementById("profileMessage");
const careerMessage = document.getElementById("careerMessage");
const settingsMessage = document.getElementById("settingsMessage");


/* ==========================================
   LOAD STORAGE DATA
========================================== */

function getStorageData(key) {

    try {
        return JSON.parse(localStorage.getItem(key) || "{}");
    } catch (error) {
        console.error("Storage loading error:", error);
        return {};
    }
}

let profileData = getStorageData(PROFILE_KEY);
let careerData = getStorageData(CAREER_KEY);
let settingsData = getStorageData(SETTINGS_KEY);
let userData = getStorageData("user");


/* ==========================================
   DISPLAY MESSAGES
========================================== */

function showMessage(element, message, type) {

    element.textContent = message;
    element.className = "profile-message " + type;

    setTimeout(function() {
        element.textContent = "";
        element.className = "profile-message";
    }, 3500);
}


/* ==========================================
   LOAD PERSONAL INFORMATION
========================================== */

function loadProfile() {

    document.getElementById("fullName").value =
        profileData.fullName ||
        userData.name ||
        userData.full_name ||
        userData.username ||
        "";

    document.getElementById("email").value =
        profileData.email ||
        userData.email ||
        "";

    document.getElementById("education").value =
        profileData.education || "";

    document.getElementById("college").value =
        profileData.college || "";

    document.getElementById("location").value =
        profileData.location || "";

    document.getElementById("linkedin").value =
        profileData.linkedin || "";

    document.getElementById("bio").value =
        profileData.bio || "";

    updateProfileOverview();
}


/* ==========================================
   PROFILE OVERVIEW
========================================== */

function updateProfileOverview() {

    const name =
        document.getElementById("fullName").value.trim() ||
        "Student";

    const email =
        document.getElementById("email").value.trim() ||
        "No email added";

    document.getElementById("overviewName").textContent = name;

    document.getElementById("overviewEmail").textContent = email;

    document.getElementById("topbarUserName").textContent = name;

    const firstLetter = name.charAt(0).toUpperCase();

    document.getElementById("profileAvatar").textContent =
        firstLetter;
}


/* ==========================================
   SAVE PERSONAL INFORMATION
========================================== */

profileForm.addEventListener("submit", function(event) {

    event.preventDefault();

    profileData = {

        fullName: document.getElementById("fullName").value.trim(),

        email: document.getElementById("email").value.trim(),

        education: document.getElementById("education").value.trim(),

        college: document.getElementById("college").value.trim(),

        location: document.getElementById("location").value.trim(),

        linkedin: document.getElementById("linkedin").value.trim(),

        bio: document.getElementById("bio").value.trim()
    };

    localStorage.setItem(
        PROFILE_KEY,
        JSON.stringify(profileData)
    );

    updateProfileOverview();

    showMessage(
        profileMessage,
        "Personal information saved successfully!",
        "success"
    );
});


/* ==========================================
   LOAD CAREER PREFERENCES
========================================== */

function loadCareerPreferences() {

    document.getElementById("targetRole").value =
        careerData.targetRole || "";

    document.getElementById("experienceLevel").value =
        careerData.experienceLevel || "Fresher";

    document.getElementById("preferredDomain").value =
        careerData.preferredDomain || "";

    document.getElementById("preferredCompany").value =
        careerData.preferredCompany || "";

    document.getElementById("careerSkills").value =
        careerData.careerSkills || "";
}


/* ==========================================
   SAVE CAREER PREFERENCES
========================================== */

careerForm.addEventListener("submit", function(event) {

    event.preventDefault();

    careerData = {

        targetRole: document.getElementById("targetRole").value.trim(),

        experienceLevel:
            document.getElementById("experienceLevel").value,

        preferredDomain:
            document.getElementById("preferredDomain").value,

        preferredCompany:
            document.getElementById("preferredCompany").value.trim(),

        careerSkills:
            document.getElementById("careerSkills").value.trim()
    };

    localStorage.setItem(
        CAREER_KEY,
        JSON.stringify(careerData)
    );

    showMessage(
        careerMessage,
        "Career preferences saved successfully!",
        "success"
    );
});


/* ==========================================
   LOAD SETTINGS
========================================== */

function loadSettings() {

    document.getElementById("reminderPreference").value =
        settingsData.reminderPreference || "Disabled";

    document.getElementById("learningStyle").value =
        settingsData.learningStyle || "Mixed";
}


/* ==========================================
   SAVE SETTINGS
========================================== */

document.getElementById("saveSettingsButton")
    .addEventListener("click", function() {

        settingsData = {

            reminderPreference:
                document.getElementById("reminderPreference").value,

            learningStyle:
                document.getElementById("learningStyle").value
        };

        localStorage.setItem(
            SETTINGS_KEY,
            JSON.stringify(settingsData)
        );

        showMessage(
            settingsMessage,
            "Settings saved successfully!",
            "success"
        );
    });


/* ==========================================
   SIDEBAR
========================================== */

document.getElementById("sidebarToggle")
    .addEventListener("click", function() {

        document.getElementById("sidebar").classList.toggle("show");
    });


/* ==========================================
   LOGOUT
========================================== */

document.getElementById("logoutButton")
    .addEventListener("click", function() {

        if (confirm("Are you sure you want to logout?")) {

            localStorage.removeItem("access_token");
            localStorage.removeItem("user");

            window.location.href = "login.html";
        }
    });


/* ==========================================
   INITIALIZE
========================================== */

loadProfile();
loadCareerPreferences();
loadSettings();
