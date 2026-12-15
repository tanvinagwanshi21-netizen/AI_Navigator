
/* ==========================================
   AI CAREER ASSISTANT
========================================== */

const CHAT_KEY = "careerNavigatorChatHistory";

const chatMessages = document.getElementById("chatMessages");
const chatInput = document.getElementById("chatInput");
const chatForm = document.getElementById("chatForm");

let history = [];

try {
    history = JSON.parse(localStorage.getItem(CHAT_KEY) || "[]");

    if (!Array.isArray(history)) {
        history = [];
    }
} catch (error) {
    history = [];
}


/* ==========================================
   SAVE HISTORY
========================================== */

function saveHistory() {
    localStorage.setItem(CHAT_KEY, JSON.stringify(history));
}


/* ==========================================
   RENDER MESSAGES
========================================== */

function renderMessage(message, role) {

    const row = document.createElement("div");

    row.className = "assistant-message-row " +
        (role === "user" ? "user-row" : "");

    if (role === "assistant") {

        const avatar = document.createElement("div");

        avatar.className = "assistant-message-avatar";
        avatar.innerHTML = '<i class="bi bi-robot"></i>';

        row.appendChild(avatar);
    }

    const bubble = document.createElement("div");

    bubble.className = "assistant-message-bubble";

    // textContent prevents HTML injection
    bubble.textContent = message;

    row.appendChild(bubble);

    chatMessages.appendChild(row);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}


/* ==========================================
   RENDER HISTORY
========================================== */

function renderHistory() {

    chatMessages.innerHTML = "";

    if (history.length === 0) {
        renderMessage(
            "Hello! I'm your Career Navigator assistant. You can ask me about programming, DSA, career roadmaps, interviews, web development and learning strategies. What would you like to learn today?",
            "assistant"
        );

        return;
    }

    history.forEach(function(message) {
        renderMessage(message.text, message.role);
    });
}


/* ==========================================
   RULE-BASED RESPONSE ENGINE
========================================== */

function getResponse(message) {

    const text = message.toLowerCase();

    // DSA
    if (
        text.includes("dsa") ||
        text.includes("data structure") ||
        text.includes("algorithm")
    ) {
        return `Data Structures and Algorithms (DSA) help us organize data and solve problems efficiently.

Start learning in this order:

1. Arrays and Strings
2. Searching and Sorting
3. Linked Lists
4. Stacks and Queues
5. Recursion
6. Trees and Binary Search Trees
7. Graphs
8. Greedy Algorithms
9. Dynamic Programming

Practice one problem daily. First understand the logic, then write the code.

You can use LeetCode to practice.`;
    }

    // CAREER ROADMAP
    if (
        text.includes("roadmap") ||
        text.includes("career path") ||
        text.includes("software developer") ||
        text.includes("software engineer")
    ) {
        return `Here is a beginner-friendly Software Developer roadmap:

1. Programming fundamentals - Java or Python
2. DSA and problem-solving
3. HTML, CSS and JavaScript
4. Frontend development
5. Backend development - Flask, Node.js or another framework
6. SQL and database management
7. Git and GitHub
8. REST APIs
9. Software engineering concepts
10. Cloud computing - AWS, Azure or Google Cloud
11. Build real-world projects
12. Prepare for interviews and placements

Don't learn everything simultaneously. Complete one stage and build projects.`;
    }

    // INTERVIEW
    if (
        text.includes("interview") ||
        text.includes("hr question") ||
        text.includes("mock interview")
    ) {
        return `Let's prepare for interviews!

Important interview preparation areas:

• DSA and coding problems
• OOP concepts
• DBMS and SQL
• Operating Systems
• Computer Networks
• Web development
• Project explanation
• HR and behavioral questions

Practice explaining your answers aloud.

Here is a sample question:

"What is the difference between a process and a thread?"

Try answering it yourself before checking the answer.`;
    }

    // CODING
    if (
        text.includes("coding") ||
        text.includes("programming") ||
        text.includes("code")
    ) {
        return `To improve your coding skills:

1. Learn programming fundamentals.
2. Practice writing code without copying.
3. Solve beginner-level problems first.
4. Understand errors instead of ignoring them.
5. Write code every day.
6. Explain your logic in simple English.
7. Build small projects.
8. Review and improve your previous solutions.

A good daily practice session can be:

• 20 minutes learning
• 30 minutes solving problems
• 10 minutes reviewing mistakes

Consistency is more important than solving many problems in one day.`;
    }

    // PYTHON
    if (text.includes("python")) {
        return `Python learning roadmap:

1. Variables and data types
2. Operators
3. Conditional statements
4. Loops
5. Functions
6. Lists, tuples, sets and dictionaries
7. Strings
8. Exception handling
9. File handling
10. OOP
11. Libraries
12. Flask and API development

Practice by building an expense tracker, calculator and student management system.`;
    }

    // JAVA
    if (text.includes("java")) {
        return `Java interview preparation topics:

1. Data types and variables
2. Operators and control statements
3. Arrays and strings
4. Methods
5. Classes and objects
6. Constructors
7. Inheritance
8. Polymorphism
9. Encapsulation
10. Abstraction
11. Interfaces
12. Exception handling
13. Collections Framework

Try to understand concepts with small programs rather than memorizing definitions.`;
    }

    // DATABASE
    if (
        text.includes("dbms") ||
        text.includes("database") ||
        text.includes("sql")
    ) {
        return `Database preparation topics:

1. DBMS fundamentals
2. Tables, rows and columns
3. Primary and foreign keys
4. SQL queries
5. Joins
6. Aggregate functions
7. GROUP BY and HAVING
8. Normalization
9. Transactions
10. ACID properties
11. Indexes
12. Database design

Practice SQL using sample student, employee and product tables.`;
    }

    // WEB DEVELOPMENT
    if (
        text.includes("web development") ||
        text.includes("frontend") ||
        text.includes("backend") ||
        text.includes("html") ||
        text.includes("website")
    ) {
        return `Web Development learning path:

Frontend:
• HTML
• CSS
• Bootstrap
• JavaScript
• React

Backend:
• Python
• Flask
• REST APIs

Database:
• PostgreSQL
• SQL

Tools:
• Git
• GitHub
• VS Code

Build projects that connect the frontend, backend and database.`;
    }

    // CLOUD
    if (
        text.includes("cloud") ||
        text.includes("aws") ||
        text.includes("azure")
    ) {
        return `Cloud Computing learning roadmap:

1. Understand cloud computing concepts.
2. Learn IaaS, PaaS and SaaS.
3. Learn virtualization.
4. Understand Linux basics.
5. Learn networking fundamentals.
6. Learn cloud storage.
7. Learn cloud databases.
8. Learn IAM and cloud security.
9. Explore AWS, Azure or Google Cloud.
10. Deploy a web application.
11. Learn CI/CD and DevOps fundamentals.

Start by deploying a small web application before moving to advanced cloud architecture.`;
    }

    // ENGLISH
    if (
        text.includes("english") ||
        text.includes("communication") ||
        text.includes("speaking")
    ) {
        return `To improve your English communication:

1. Speak for 5 to 10 minutes every day.
2. Describe your daily activities in English.
3. Learn 5 useful words daily.
4. Learn common action verbs.
5. Listen to English conversations.
6. Speak without worrying too much about mistakes.
7. Practice introducing yourself.
8. Explain technical topics in simple English.

Try this activity:

Describe what you did today in 5 English sentences.`;
    }

    // STUDY
    if (
        text.includes("study") ||
        text.includes("learn") ||
        text.includes("motivation")
    ) {
        return `Here is a simple study strategy:

• Choose one topic.
• Study it for 25 minutes.
• Take a 5-minute break.
• Write a short summary.
• Solve 2 or 3 questions.
• Review the topic the next day.

Avoid trying to learn too many subjects in one sitting.

Small daily progress builds strong skills over time.`;
    }

    // DEFAULT
    return `I can help you with:

• DSA and coding
• Java and Python
• DBMS and SQL
• Web development
• Software engineering
• Cloud computing
• Career roadmaps
• Interview preparation
• Study strategies
• English communication

Try asking a more specific question, such as:

"Explain binary search in simple English."

"Give me a software developer roadmap."

"Explain SQL joins with examples."`;
}


/* ==========================================
   SEND MESSAGE
========================================== */

function sendMessage(message) {

    message = message.trim();

    if (!message) return;

    history.push({
        role: "user",
        text: message
    });

    renderMessage(message, "user");

    saveHistory();

    chatInput.value = "";

    const response = getResponse(message);

    history.push({
        role: "assistant",
        text: response
    });

    renderMessage(response, "assistant");

    saveHistory();
}


/* ==========================================
   FORM SUBMISSION
========================================== */

chatForm.addEventListener("submit", function(event) {

    event.preventDefault();

    sendMessage(chatInput.value);
});


/* ==========================================
   QUICK PROMPTS
========================================== */

document.querySelectorAll(".assistant-prompt")
    .forEach(function(button) {

        button.addEventListener("click", function() {

            const prompt = button.dataset.prompt;

            sendMessage(prompt);
        });
    });


/* ==========================================
   CLEAR CHAT
========================================== */

document.getElementById("clearChatButton")
    .addEventListener("click", function() {

        if (confirm("Are you sure you want to clear this chat?")) {

            history = [];

            saveHistory();

            renderHistory();
        }
    });


/* ==========================================
   SIDEBAR
========================================== */

document.getElementById("sidebarToggle")
    .addEventListener("click", function() {

        document.getElementById("sidebar").classList.toggle("show");
    });


/* ==========================================
   USER NAME
========================================== */

try {

    const userData = JSON.parse(
        localStorage.getItem("user") || "{}"
    );

    document.getElementById("userName").textContent =
        userData.name ||
        userData.full_name ||
        userData.username ||
        "Student";

} catch (error) {

    document.getElementById("userName").textContent = "Student";
}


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

renderHistory();
