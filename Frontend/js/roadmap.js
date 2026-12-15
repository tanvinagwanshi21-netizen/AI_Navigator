
/* ==========================================
   AI CAREER NAVIGATOR
   CAREER ROADMAP JAVASCRIPT
========================================== */


// ==========================================
// 1. USER INFORMATION
// ==========================================

const savedUser = localStorage.getItem("user");

let userName = "Student";

if (savedUser) {

    try {

        const userData = JSON.parse(savedUser);

        if (userData.name) {
            userName = userData.name;
        }

    } catch (error) {

        console.error("Unable to read user information.");

    }

}

const userNameElement = document.getElementById("userName");

if (userNameElement) {
    userNameElement.textContent = userName;
}


// ==========================================
// 2. CAREER ROADMAP DATA
// ==========================================

const roadmapData = {

    "Software Developer": [

        {
            title: "Programming Foundations",
            description: "Build a strong foundation in programming.",
            skills: [

                {
                    name: "Programming Basics",
                    description: "Learn variables, data types, operators, conditions and loops.",
                    resource: "https://www.w3schools.com/",
                    resourceName: "W3Schools"
                },

                {
                    name: "Functions",
                    description: "Understand functions, parameters, return values and modular programming.",
                    resource: "https://www.w3schools.com/js/js_functions.asp",
                    resourceName: "Functions Tutorial"
                },

                {
                    name: "Object-Oriented Programming",
                    description: "Learn classes, objects, inheritance, encapsulation and polymorphism.",
                    resource: "https://www.w3schools.com/java/java_oop.asp",
                    resourceName: "OOP Tutorial"
                },

                {
                    name: "Problem Solving",
                    description: "Practice logical thinking and solving beginner coding problems.",
                    resource: "https://www.hackerrank.com/",
                    resourceName: "HackerRank"
                }

            ]
        },

        {
            title: "Data Structures and Algorithms",
            description: "Develop coding and problem-solving skills.",
            skills: [

                {
                    name: "Arrays and Strings",
                    description: "Learn array operations, searching, sorting and string manipulation.",
                    resource: "https://leetcode.com/",
                    resourceName: "LeetCode"
                },

                {
                    name: "Linked Lists",
                    description: "Understand singly linked lists, doubly linked lists and operations.",
                    resource: "https://www.geeksforgeeks.org/data-structures/linked-list/",
                    resourceName: "Linked List Tutorial"
                },

                {
                    name: "Stacks and Queues",
                    description: "Learn stack, queue, circular queue and their applications.",
                    resource: "https://www.geeksforgeeks.org/stack-data-structure/",
                    resourceName: "Stack Tutorial"
                },

                {
                    name: "Trees and Graphs",
                    description: "Study binary trees, BSTs, graph traversal and basic graph algorithms.",
                    resource: "https://www.geeksforgeeks.org/",
                    resourceName: "DSA Resources"
                },

                {
                    name: "Algorithm Techniques",
                    description: "Learn searching, sorting, recursion and introductory dynamic programming.",
                    resource: "https://leetcode.com/",
                    resourceName: "Practice Problems"
                }

            ]
        },

        {
            title: "Web Development",
            description: "Learn to create websites and web applications.",
            skills: [

                {
                    name: "HTML",
                    description: "Learn elements, forms, tables, semantic HTML and page structure.",
                    resource: "https://www.w3schools.com/html/",
                    resourceName: "HTML Tutorial"
                },

                {
                    name: "CSS and Bootstrap",
                    description: "Learn styling, layouts, responsive design and Bootstrap components.",
                    resource: "https://www.w3schools.com/css/",
                    resourceName: "CSS Tutorial"
                },

                {
                    name: "JavaScript",
                    description: "Learn DOM, events, arrays, objects, asynchronous programming and APIs.",
                    resource: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
                    resourceName: "JavaScript Guide"
                },

                {
                    name: "React",
                    description: "Learn components, props, state, hooks and frontend application development.",
                    resource: "https://react.dev/learn",
                    resourceName: "React Documentation"
                }

            ]
        },

        {
            title: "Backend Development",
            description: "Build server-side logic and APIs.",
            skills: [

                {
                    name: "Python",
                    description: "Learn Python syntax, functions, collections, modules and OOP.",
                    resource: "https://docs.python.org/3/tutorial/",
                    resourceName: "Python Tutorial"
                },

                {
                    name: "Flask",
                    description: "Build web applications and REST API endpoints using Flask.",
                    resource: "https://flask.palletsprojects.com/",
                    resourceName: "Flask Documentation"
                },

                {
                    name: "REST APIs",
                    description: "Understand HTTP methods, JSON, API requests and responses.",
                    resource: "https://developer.mozilla.org/en-US/docs/Web/HTTP",
                    resourceName: "HTTP Documentation"
                },

                {
                    name: "Authentication",
                    description: "Learn user registration, login, password hashing and authentication.",
                    resource: "https://cheatsheetseries.owasp.org/",
                    resourceName: "OWASP Security"
                }

            ]
        },

        {
            title: "Database Management",
            description: "Learn how applications store and manage data.",
            skills: [

                {
                    name: "SQL",
                    description: "Learn SELECT, INSERT, UPDATE, DELETE and SQL queries.",
                    resource: "https://www.w3schools.com/sql/",
                    resourceName: "SQL Tutorial"
                },

                {
                    name: "PostgreSQL",
                    description: "Understand databases, tables, constraints and PostgreSQL tools.",
                    resource: "https://www.postgresql.org/docs/",
                    resourceName: "PostgreSQL Docs"
                },

                {
                    name: "Database Relationships",
                    description: "Learn primary keys, foreign keys and relational database design.",
                    resource: "https://www.w3schools.com/sql/sql_foreignkey.asp",
                    resourceName: "Database Relationships"
                },

                {
                    name: "ORM",
                    description: "Learn how SQLAlchemy connects Python applications with databases.",
                    resource: "https://docs.sqlalchemy.org/",
                    resourceName: "SQLAlchemy Docs"
                }

            ]
        },

        {
            title: "Developer Tools",
            description: "Understand tools used in professional development.",
            skills: [

                {
                    name: "Git",
                    description: "Learn version control, commits, branches and merging.",
                    resource: "https://git-scm.com/doc",
                    resourceName: "Git Documentation"
                },

                {
                    name: "GitHub",
                    description: "Learn repositories, collaboration and project management.",
                    resource: "https://docs.github.com/",
                    resourceName: "GitHub Docs"
                },

                {
                    name: "Linux Basics",
                    description: "Understand terminal commands, directories and basic Linux operations.",
                    resource: "https://ubuntu.com/tutorials/command-line-for-beginners",
                    resourceName: "Linux Tutorial"
                },

                {
                    name: "Testing and Debugging",
                    description: "Learn to identify errors, test code and debug applications.",
                    resource: "https://docs.python.org/3/library/unittest.html",
                    resourceName: "Testing Guide"
                }

            ]
        },

        {
            title: "Projects and Job Preparation",
            description: "Apply your skills and prepare for interviews.",
            skills: [

                {
                    name: "Build Projects",
                    description: "Build applications with frontend, backend and database integration.",
                    resource: "https://github.com/",
                    resourceName: "GitHub"
                },

                {
                    name: "Resume Preparation",
                    description: "Prepare a resume with technical skills and practical projects.",
                    resource: "https://www.linkedin.com/",
                    resourceName: "LinkedIn"
                },

                {
                    name: "Technical Interviews",
                    description: "Practice coding, technical concepts and problem-solving questions.",
                    resource: "https://www.hackerrank.com/",
                    resourceName: "HackerRank"
                },

                {
                    name: "Communication Skills",
                    description: "Practice explaining projects, technical ideas and interview answers.",
                    resource: "https://www.toastmasters.org/",
                    resourceName: "Communication Resources"
                }

            ]
        }

    ]

};


// ==========================================
// 3. ROLE SELECTION
// ==========================================

const careerRoleSelect = document.getElementById("careerRole");

const selectedRoleTitle = document.getElementById("selectedRoleTitle");


// ==========================================
// 4. STORAGE HELPERS
// ==========================================

function getStorageKey() {

    return "roadmapProgress_" + careerRoleSelect.value;

}


function getSavedProgress() {

    const savedProgress = localStorage.getItem(getStorageKey());

    if (savedProgress) {

        try {
            return JSON.parse(savedProgress);
        } catch (error) {
            return {};
        }

    }

    return {};

}


function saveProgress(progress) {

    localStorage.setItem(
        getStorageKey(),
        JSON.stringify(progress)
    );

}


// ==========================================
// 5. RENDER ROADMAP
// ==========================================

function renderRoadmap() {

    const selectedRole = careerRoleSelect.value;

    selectedRoleTitle.textContent = selectedRole;

    const stages = roadmapData["Software Developer"];

    const savedProgress = getSavedProgress();

    const stagesContainer = document.getElementById("roadmapStages");

    stagesContainer.innerHTML = "";

    let totalSkills = 0;

    let completedSkills = 0;


    // Create each learning stage

    stages.forEach(function (stage, stageIndex) {

        const stageElement = document.createElement("div");

        stageElement.className = "roadmap-stage";


        // Stage heading

        const stageHeader = document.createElement("div");

        stageHeader.className = "roadmap-stage-header";


        const stageNumber = document.createElement("div");

        stageNumber.className = "roadmap-stage-number";

        stageNumber.textContent = String(stageIndex + 1).padStart(2, "0");


        const stageTitle = document.createElement("div");

        stageTitle.className = "roadmap-stage-title";


        const titleElement = document.createElement("h3");

        titleElement.textContent = stage.title;


        const descriptionElement = document.createElement("p");

        descriptionElement.textContent = stage.description;


        stageTitle.appendChild(titleElement);

        stageTitle.appendChild(descriptionElement);


        const stageBadge = document.createElement("span");

        stageBadge.className = "roadmap-stage-badge";

        stageBadge.textContent = stage.skills.length + " Skills";


        stageHeader.appendChild(stageNumber);

        stageHeader.appendChild(stageTitle);

        stageHeader.appendChild(stageBadge);


        stageElement.appendChild(stageHeader);


        // Create skill items

        stage.skills.forEach(function (skill, skillIndex) {

            totalSkills++;


            const skillId = "stage_" + stageIndex + "_skill_" + skillIndex;

            const isCompleted = savedProgress[skillId] === true;


            if (isCompleted) {
                completedSkills++;
            }


            const skillCard = document.createElement("div");

            skillCard.className = "roadmap-skill";


            if (isCompleted) {
                skillCard.classList.add("completed");
            }


            const skillTop = document.createElement("div");

            skillTop.className = "roadmap-skill-top";


            const checkbox = document.createElement("input");

            checkbox.type = "checkbox";

            checkbox.className = "roadmap-skill-checkbox";

            checkbox.id = skillId;

            checkbox.checked = isCompleted;


            const skillContent = document.createElement("div");

            skillContent.className = "roadmap-skill-content";


            const skillName = document.createElement("h4");

            skillName.textContent = skill.name;


            const skillDescription = document.createElement("p");

            skillDescription.textContent = skill.description;


            const resourceLink = document.createElement("a");

            resourceLink.className = "roadmap-resource-link";

            resourceLink.href = skill.resource;

            resourceLink.target = "_blank";

            resourceLink.rel = "noopener noreferrer";

            resourceLink.innerHTML =
                '<i class="bi bi-box-arrow-up-right"></i> ' +
                skill.resourceName;


            skillContent.appendChild(skillName);

            skillContent.appendChild(skillDescription);

            skillContent.appendChild(resourceLink);


            skillTop.appendChild(checkbox);

            skillTop.appendChild(skillContent);


            skillCard.appendChild(skillTop);


            // Checkbox functionality

            checkbox.addEventListener("change", function () {

                const currentProgress = getSavedProgress();

                currentProgress[skillId] = checkbox.checked;

                saveProgress(currentProgress);

                renderRoadmap();

            });


            stageElement.appendChild(skillCard);

        });


        stagesContainer.appendChild(stageElement);

    });


    // Update statistics

    const percentage = totalSkills > 0

        ? Math.round((completedSkills / totalSkills) * 100)

        : 0;


    document.getElementById("completedSkills").textContent =
        completedSkills;


    document.getElementById("totalSkills").textContent =
        totalSkills;


    document.getElementById("overallPercentage").textContent =
        percentage + "%";


    document.getElementById("progressLabel").textContent =
        percentage + "% completed";


    const progressBar = document.getElementById("roadmapProgressBar");

    progressBar.style.width = percentage + "%";

    progressBar.setAttribute("aria-valuenow", percentage);

}


// ==========================================
// 6. ROLE CHANGE
// ==========================================

careerRoleSelect.addEventListener("change", function () {

    renderRoadmap();

});


// ==========================================
// 7. RESET ROADMAP
// ==========================================

document.getElementById("resetRoadmap").addEventListener(
    "click",
    function () {

        const confirmed = confirm(
            "Are you sure you want to reset your progress for this roadmap?"
        );

        if (!confirmed) {
            return;
        }

        localStorage.removeItem(getStorageKey());

        renderRoadmap();

    }
);


// ==========================================
// 8. SIDEBAR
// ==========================================

const sidebar = document.getElementById("sidebar");

const sidebarToggle = document.getElementById("sidebarToggle");

sidebarToggle.addEventListener("click", function () {

    sidebar.classList.toggle("show");

});


// ==========================================
// 9. LOGOUT
// ==========================================

document.getElementById("logoutButton").addEventListener(
    "click",
    function () {

        localStorage.removeItem("access_token");

        localStorage.removeItem("user");

        window.location.href = "login.html";

    }
);


// ==========================================
// 10. INITIALIZATION
// ==========================================

renderRoadmap();
