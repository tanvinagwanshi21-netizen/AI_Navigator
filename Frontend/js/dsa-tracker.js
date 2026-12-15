// ===========================================
// DSA TRACKER - DATA AND STORAGE
// ===========================================

const dsaForm = document.getElementById("dsaForm");
const problemTableBody = document.getElementById("problemTableBody");

const STORAGE_KEY = "careerNavigatorDSAProblems";
const GOAL_KEY = "careerNavigatorDSAGoal";

let problems = [];

try {
    problems = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

    if (!Array.isArray(problems)) {
        problems = [];
    }
} catch (error) {
    problems = [];
}

const goalInput = document.getElementById("goalInput");

goalInput.value = localStorage.getItem(GOAL_KEY) || "100";

// ===========================================
// DATE DEFAULT
// ===========================================

document.getElementById("problemDate").value =
    new Date().toISOString().slice(0, 10);

// ===========================================
// SAVE
// ===========================================

function saveProblems() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(problems));
}

// ===========================================
// ADD PROBLEM
// ===========================================

dsaForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("problemName").value.trim();
    const topic = document.getElementById("problemTopic").value;
    const difficulty = document.getElementById("problemDifficulty").value;
    const platform = document.getElementById("problemPlatform").value;
    const date = document.getElementById("problemDate").value;
    const link = document.getElementById("problemLink").value.trim();

    if (!name || !topic || !difficulty) {
        showMessage("Please fill in the required fields.", "danger");
        return;
    }

    if (link) {
        try {
            const parsedLink = new URL(link);

            if (!["http:", "https:"].includes(parsedLink.protocol)) {
                showMessage("Please enter a valid HTTP or HTTPS link.", "danger");
                return;
            }
        } catch (error) {
            showMessage("Please enter a valid problem link.", "danger");
            return;
        }
    }

    const problem = {
        id: Date.now().toString() + Math.random().toString(36).slice(2),
        name: name,
        topic: topic,
        difficulty: difficulty,
        platform: platform,
        date: date,
        link: link
    };

    problems.unshift(problem);

    saveProblems();
    renderTracker();

    dsaForm.reset();

    document.getElementById("problemDate").value =
        new Date().toISOString().slice(0, 10);

    showMessage("Problem added successfully!", "success");
});

// ===========================================
// MESSAGES
// ===========================================

function showMessage(message, type) {

    const messageBox = document.getElementById("dsaMessage");

    messageBox.textContent = message;
    messageBox.className = "mt-3 alert alert-" + type;

    setTimeout(function() {
        messageBox.textContent = "";
        messageBox.className = "mt-3";
    }, 3000);
}

// ===========================================
// DELETE PROBLEM
// ===========================================

function deleteProblem(id) {

    if (!confirm("Are you sure you want to delete this problem?")) {
        return;
    }

    problems = problems.filter(function(problem) {
        return problem.id !== id;
    });

    saveProblems();
    renderTracker();
}

// ===========================================
// FILTERS
// ===========================================

document.getElementById("difficultyFilter").addEventListener("change", renderTable);
document.getElementById("topicFilter").addEventListener("change", renderTable);

// ===========================================
// GOAL
// ===========================================

goalInput.addEventListener("change", function() {

    let goal = parseInt(goalInput.value, 10);

    if (!Number.isFinite(goal) || goal < 1) {
        goal = 1;
    }

    goalInput.value = goal;

    localStorage.setItem(GOAL_KEY, goal);

    renderStats();
});

// ===========================================
// RENDER ALL
// ===========================================

function renderTracker() {
    renderStats();
    renderTopicProgress();
    updateTopicFilter();
    renderTable();
}

// ===========================================
// STATS
// ===========================================

function renderStats() {

    const total = problems.length;

    const easy = problems.filter(function(problem) {
        return problem.difficulty === "Easy";
    }).length;

    const medium = problems.filter(function(problem) {
        return problem.difficulty === "Medium";
    }).length;

    const hard = problems.filter(function(problem) {
        return problem.difficulty === "Hard";
    }).length;

    document.getElementById("totalSolved").textContent = total;
    document.getElementById("easyCount").textContent = easy;
    document.getElementById("mediumCount").textContent = medium;
    document.getElementById("hardCount").textContent = hard;

    const goal = Math.max(parseInt(goalInput.value, 10) || 1, 1);

    const percentage = Math.min(Math.round((total / goal) * 100), 100);

    document.getElementById("progressText").textContent =
        total + " of " + goal + " problems";

    document.getElementById("progressPercentage").textContent =
        percentage + "%";

    const progressBar = document.getElementById("progressBar");

    progressBar.style.width = percentage + "%";
    progressBar.setAttribute("aria-valuenow", percentage);
}

// ===========================================
// TOPIC PROGRESS
// ===========================================

function renderTopicProgress() {

    const topicContainer = document.getElementById("topicProgressList");

    const topicCounts = {};

    problems.forEach(function(problem) {

        if (!topicCounts[problem.topic]) {
            topicCounts[problem.topic] = 0;
        }

        topicCounts[problem.topic]++;
    });

    const topics = Object.keys(topicCounts).sort();

    if (topics.length === 0) {
        topicContainer.innerHTML = `
            <div class="dsa-empty-topic">
                Add problems to see your topic progress.
            </div>
        `;
        return;
    }

    topicContainer.innerHTML = "";

    topics.forEach(function(topic) {

        const count = topicCounts[topic];

        // Each topic is displayed relative to the total problems goal.
        const goal = Math.max(parseInt(goalInput.value, 10) || 1, 1);

        const width = Math.min((count / goal) * 100, 100);

        const item = document.createElement("div");

        item.className = "dsa-topic-item";

        item.innerHTML = `
            <div class="dsa-topic-item-header">
                <span>${escapeHTML(topic)}</span>
                <span>${count} solved</span>
            </div>

            <div class="dsa-topic-track">
                <div class="dsa-topic-fill" style="width:${width}%"></div>
            </div>
        `;

        topicContainer.appendChild(item);
    });
}

// ===========================================
// FILTER TOPIC DROPDOWN
// ===========================================

function updateTopicFilter() {

    const topicFilter = document.getElementById("topicFilter");

    const currentValue = topicFilter.value;

    const topics = [...new Set(problems.map(function(problem) {
        return problem.topic;
    }))].sort();

    topicFilter.innerHTML = `<option value="All">All topics</option>`;

    topics.forEach(function(topic) {

        const option = document.createElement("option");

        option.value = topic;
        option.textContent = topic;

        topicFilter.appendChild(option);
    });

    if (topics.includes(currentValue)) {
        topicFilter.value = currentValue;
    }
}

// ===========================================
// TABLE
// ===========================================

function renderTable() {

    const difficultyFilter = document.getElementById("difficultyFilter").value;
    const topicFilter = document.getElementById("topicFilter").value;

    const filteredProblems = problems.filter(function(problem) {

        const difficultyMatches =
            difficultyFilter === "All" ||
            problem.difficulty === difficultyFilter;

        const topicMatches =
            topicFilter === "All" ||
            problem.topic === topicFilter;

        return difficultyMatches && topicMatches;
    });

    problemTableBody.innerHTML = "";

    const emptyState = document.getElementById("tableEmptyState");

    if (filteredProblems.length === 0) {

        emptyState.style.display = "block";

        if (problems.length > 0) {
            emptyState.querySelector("h5").textContent = "No matching problems";
            emptyState.querySelector("p").textContent =
                "Try changing the filters to see your other problems.";
        } else {
            emptyState.querySelector("h5").textContent =
                "No problems recorded yet";

            emptyState.querySelector("p").textContent =
                "Add your first solved problem using the form above.";
        }

        return;
    }

    emptyState.style.display = "none";

    filteredProblems.forEach(function(problem) {

        const row = document.createElement("tr");

        const difficultyClass = problem.difficulty.toLowerCase();

        const linkHTML = problem.link
            ? `<a class="dsa-problem-link" href="${escapeHTML(problem.link)}" target="_blank" rel="noopener noreferrer">Open <i class="bi bi-box-arrow-up-right"></i></a>`
            : `<span class="text-muted">—</span>`;

        row.innerHTML = `
            <td>${escapeHTML(problem.name)}</td>
            <td>${escapeHTML(problem.topic)}</td>

            <td>
                <span class="dsa-difficulty-badge ${difficultyClass}">
                    ${escapeHTML(problem.difficulty)}
                </span>
            </td>

            <td>${escapeHTML(problem.platform)}</td>

            <td>${escapeHTML(problem.date || "—")}</td>

            <td>${linkHTML}</td>

            <td>
                <button class="dsa-delete-button" title="Delete problem">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        `;

        row.querySelector(".dsa-delete-button").addEventListener("click", function() {
            deleteProblem(problem.id);
        });

        problemTableBody.appendChild(row);
    });
}

// ===========================================
// HTML ESCAPING
// ===========================================

function escapeHTML(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

// ===========================================
// USER NAME
// ===========================================

try {
    const storedUser = JSON.parse(localStorage.getItem("user") || "{}");

    if (storedUser && (storedUser.name || storedUser.full_name)) {
        document.getElementById("userName").textContent =
            storedUser.name || storedUser.full_name;
    }
} catch (error) {
    console.log("User information unavailable.");
}

// ===========================================
// SIDEBAR
// ===========================================

document.getElementById("sidebarToggle").addEventListener("click", function() {
    document.getElementById("sidebar").classList.toggle("open");
});

// ===========================================
// LOGOUT
// ===========================================

document.getElementById("logoutButton").addEventListener("click", function(event) {

    event.preventDefault();

    localStorage.removeItem("access_token");
    localStorage.removeItem("user");

    window.location.href = "login.html";
});

// ===========================================
// INITIAL LOAD
// ===========================================

renderTracker();