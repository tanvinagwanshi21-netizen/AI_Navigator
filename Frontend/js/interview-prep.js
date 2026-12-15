
/* ==========================================
   INTERVIEW PREPARATION
========================================== */

const STORAGE_KEY = "careerNavigatorInterviewQuestions";

const defaultQuestions = [
    {
        id: 1,
        question: "What is the difference between an array and a linked list?",
        category: "DSA",
        difficulty: "Easy",
        prepared: false,
        notes: ""
    },
    {
        id: 2,
        question: "Explain the working of a stack and its applications.",
        category: "DSA",
        difficulty: "Easy",
        prepared: false,
        notes: ""
    },
    {
        id: 3,
        question: "What is a queue? Explain FIFO with an example.",
        category: "DSA",
        difficulty: "Easy",
        prepared: false,
        notes: ""
    },
    {
        id: 4,
        question: "What is the difference between a binary tree and a binary search tree?",
        category: "DSA",
        difficulty: "Medium",
        prepared: false,
        notes: ""
    },
    {
        id: 5,
        question: "Explain time complexity and space complexity.",
        category: "DSA",
        difficulty: "Easy",
        prepared: false,
        notes: ""
    },
    {
        id: 6,
        question: "What is recursion? Explain with an example.",
        category: "DSA",
        difficulty: "Medium",
        prepared: false,
        notes: ""
    },
    {
        id: 7,
        question: "What is a class and an object in Java?",
        category: "Java",
        difficulty: "Easy",
        prepared: false,
        notes: ""
    },
    {
        id: 8,
        question: "Explain the four pillars of object-oriented programming.",
        category: "Java",
        difficulty: "Medium",
        prepared: false,
        notes: ""
    },
    {
        id: 9,
        question: "What is the difference between method overloading and overriding?",
        category: "Java",
        difficulty: "Medium",
        prepared: false,
        notes: ""
    },
    {
        id: 10,
        question: "What is exception handling in Java?",
        category: "Java",
        difficulty: "Easy",
        prepared: false,
        notes: ""
    },
    {
        id: 11,
        question: "What is the difference between a list, tuple, set and dictionary in Python?",
        category: "Python",
        difficulty: "Medium",
        prepared: false,
        notes: ""
    },
    {
        id: 12,
        question: "What are functions in Python and why are they used?",
        category: "Python",
        difficulty: "Easy",
        prepared: false,
        notes: ""
    },
    {
        id: 13,
        question: "What is the difference between == and is in Python?",
        category: "Python",
        difficulty: "Medium",
        prepared: false,
        notes: ""
    },
    {
        id: 14,
        question: "What is a primary key and a foreign key?",
        category: "DBMS",
        difficulty: "Easy",
        prepared: false,
        notes: ""
    },
    {
        id: 15,
        question: "Explain normalization and its advantages.",
        category: "DBMS",
        difficulty: "Medium",
        prepared: false,
        notes: ""
    },
    {
        id: 16,
        question: "What are ACID properties in database transactions?",
        category: "DBMS",
        difficulty: "Medium",
        prepared: false,
        notes: ""
    },
    {
        id: 17,
        question: "What is the difference between DELETE, DROP and TRUNCATE?",
        category: "DBMS",
        difficulty: "Medium",
        prepared: false,
        notes: ""
    },
    {
        id: 18,
        question: "What is the difference between a process and a thread?",
        category: "Operating Systems",
        difficulty: "Medium",
        prepared: false,
        notes: ""
    },
    {
        id: 19,
        question: "What is deadlock? Explain its necessary conditions.",
        category: "Operating Systems",
        difficulty: "Medium",
        prepared: false,
        notes: ""
    },
    {
        id: 20,
        question: "What is virtual memory?",
        category: "Operating Systems",
        difficulty: "Medium",
        prepared: false,
        notes: ""
    },
    {
        id: 21,
        question: "Explain the OSI model and its seven layers.",
        category: "Computer Networks",
        difficulty: "Medium",
        prepared: false,
        notes: ""
    },
    {
        id: 22,
        question: "What is the difference between TCP and UDP?",
        category: "Computer Networks",
        difficulty: "Medium",
        prepared: false,
        notes: ""
    },
    {
        id: 23,
        question: "What is the difference between HTML, CSS and JavaScript?",
        category: "Web Development",
        difficulty: "Easy",
        prepared: false,
        notes: ""
    },
    {
        id: 24,
        question: "What is the difference between frontend and backend development?",
        category: "Web Development",
        difficulty: "Easy",
        prepared: false,
        notes: ""
    },
    {
        id: 25,
        question: "What is an API and how does it work?",
        category: "Web Development",
        difficulty: "Medium",
        prepared: false,
        notes: ""
    },
    {
        id: 26,
        question: "Tell me about yourself.",
        category: "HR",
        difficulty: "Easy",
        prepared: false,
        notes: ""
    },
    {
        id: 27,
        question: "What are your strengths and weaknesses?",
        category: "HR",
        difficulty: "Easy",
        prepared: false,
        notes: ""
    },
    {
        id: 28,
        question: "Why should we hire you?",
        category: "HR",
        difficulty: "Medium",
        prepared: false,
        notes: ""
    },
    {
        id: 29,
        question: "Where do you see yourself in five years?",
        category: "HR",
        difficulty: "Medium",
        prepared: false,
        notes: ""
    },
    {
        id: 30,
        question: "Describe a challenge you faced and how you solved it.",
        category: "HR",
        difficulty: "Medium",
        prepared: false,
        notes: ""
    }
];


/* ==========================================
   LOAD AND SAVE
========================================== */

function loadQuestions() {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved === null) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultQuestions));
        return [...defaultQuestions];
    }

    try {
        const parsed = JSON.parse(saved);

        if (!Array.isArray(parsed)) {
            throw new Error("Invalid question data");
        }

        return parsed;

    } catch (error) {
        console.error("Unable to load interview questions:", error);
        return [...defaultQuestions];
    }
}

let questions = loadQuestions();
let activeQuestionId = null;

function saveQuestions() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(questions));
}


/* ==========================================
   ELEMENTS
========================================== */

const questionContainer = document.getElementById("questionContainer");
const emptyQuestionState = document.getElementById("emptyQuestionState");

const categoryFilter = document.getElementById("categoryFilter");
const difficultyFilter = document.getElementById("difficultyFilter");
const statusFilter = document.getElementById("statusFilter");
const questionSearch = document.getElementById("questionSearch");

const questionModal = new bootstrap.Modal(
    document.getElementById("questionModal")
);

const addQuestionModal = new bootstrap.Modal(
    document.getElementById("addQuestionModal")
);


/* ==========================================
   HTML ESCAPING
========================================== */

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function(character) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}


/* ==========================================
   RENDER QUESTIONS
========================================== */

function renderQuestions() {

    const category = categoryFilter.value;
    const difficulty = difficultyFilter.value;
    const status = statusFilter.value;
    const search = questionSearch.value.toLowerCase().trim();

    const filteredQuestions = questions.filter(function(q) {

        const matchesCategory =
            category === "All" || q.category === category;

        const matchesDifficulty =
            difficulty === "All" || q.difficulty === difficulty;

        const matchesStatus =
            status === "All" ||
            (status === "Prepared" && q.prepared) ||
            (status === "Pending" && !q.prepared);

        const matchesSearch =
            q.question.toLowerCase().includes(search) ||
            q.category.toLowerCase().includes(search);

        return matchesCategory &&
               matchesDifficulty &&
               matchesStatus &&
               matchesSearch;
    });

    questionContainer.innerHTML = "";

    filteredQuestions.forEach(function(q) {

        const card = document.createElement("div");

        card.className =
            "interview-question-card " +
            (q.prepared ? "prepared-card" : "");

        card.innerHTML = `
            <div class="interview-card-top">

                <span class="interview-category-tag">
                    ${escapeHTML(q.category)}
                </span>

                <span class="interview-status-tag
                    ${q.prepared ? "prepared" : "pending"}">

                    ${q.prepared ? "Prepared" : "Pending"}
                </span>

            </div>

            <div class="interview-question-text">
                ${escapeHTML(q.question)}
            </div>

            <div class="interview-card-bottom">

                <span class="interview-difficulty
                    ${escapeHTML(q.difficulty.toLowerCase())}">

                    <i class="bi bi-circle-fill"></i>
                    ${escapeHTML(q.difficulty)}
                </span>

                <button class="btn interview-practice-btn"
                        data-question-id="${q.id}">

                    <i class="bi bi-pencil-square"></i>
                    ${q.prepared ? "Review Answer" : "Practice"}
                </button>

            </div>
        `;

        questionContainer.appendChild(card);
    });

    document.getElementById("questionCountLabel").textContent =
        `Showing ${filteredQuestions.length} of ${questions.length} questions`;

    emptyQuestionState.classList.toggle(
        "d-none",
        filteredQuestions.length !== 0
    );

    updateStats();
}


/* ==========================================
   UPDATE STATISTICS
========================================== */

function updateStats() {

    const total = questions.length;

    const prepared = questions.filter(function(q) {
        return q.prepared;
    }).length;

    const pending = total - prepared;

    const percentage = total === 0
        ? 0
        : Math.round((prepared / total) * 100);

    document.getElementById("totalQuestions").textContent = total;
    document.getElementById("preparedQuestions").textContent = prepared;
    document.getElementById("pendingQuestions").textContent = pending;

    document.getElementById("preparationPercentage").textContent =
        percentage + "%";

    document.getElementById("progressLabel").textContent =
        percentage + "%";

    document.getElementById("progressBar").style.width =
        percentage + "%";
}


/* ==========================================
   OPEN QUESTION MODAL
========================================== */

questionContainer.addEventListener("click", function(event) {

    const button = event.target.closest("[data-question-id]");

    if (!button) return;

    const id = Number(button.dataset.questionId);

    const q = questions.find(function(item) {
        return item.id === id;
    });

    if (!q) return;

    activeQuestionId = id;

    document.getElementById("questionModalTitle").textContent =
        "Practice Interview Question";

    document.getElementById("modalQuestionText").textContent =
        q.question;

    document.getElementById("modalCategory").textContent =
        q.category;

    document.getElementById("modalDifficulty").textContent =
        q.difficulty;

    document.getElementById("questionNotes").value =
        q.notes || "";

    document.getElementById("preparedCheckbox").checked =
        q.prepared;

    questionModal.show();
});


/* ==========================================
   SAVE QUESTION NOTES
========================================== */

document.getElementById("saveQuestionButton")
    .addEventListener("click", function() {

        const q = questions.find(function(item) {
            return item.id === activeQuestionId;
        });

        if (!q) return;

        q.notes = document.getElementById("questionNotes").value;

        q.prepared = document.getElementById("preparedCheckbox").checked;

        saveQuestions();

        renderQuestions();

        questionModal.hide();
    });


/* ==========================================
   ADD QUESTION
========================================== */

document.getElementById("addQuestionButton")
    .addEventListener("click", function() {

        document.getElementById("newQuestionForm").reset();

        addQuestionModal.show();
    });


document.getElementById("newQuestionForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const questionText = document.getElementById("newQuestionText")
            .value.trim();

        const category = document.getElementById("newQuestionCategory")
            .value;

        const difficulty = document.getElementById("newQuestionDifficulty")
            .value;

        if (!questionText) return;

        const newQuestion = {
            id: Date.now(),
            question: questionText,
            category: category,
            difficulty: difficulty,
            prepared: false,
            notes: ""
        };

        questions.unshift(newQuestion);

        saveQuestions();

        renderQuestions();

        addQuestionModal.hide();
    });


/* ==========================================
   FILTERS
========================================== */

categoryFilter.addEventListener("change", renderQuestions);

difficultyFilter.addEventListener("change", renderQuestions);

statusFilter.addEventListener("change", renderQuestions);

questionSearch.addEventListener("input", renderQuestions);


/* ==========================================
   USER NAME
========================================== */

try {
    const userData = JSON.parse(localStorage.getItem("user") || "{}");

    const name =
        userData.name ||
        userData.full_name ||
        userData.username ||
        "Student";

    document.getElementById("userName").textContent = name;

} catch (error) {
    document.getElementById("userName").textContent = "Student";
}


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

renderQuestions();
