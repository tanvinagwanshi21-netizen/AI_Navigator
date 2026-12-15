
/* ==========================================
   AI CAREER NAVIGATOR
   JOB ANALYZER
========================================== */


// ==========================================
// 1. DOM ELEMENTS
// ==========================================

const jobAnalyzerForm = document.getElementById("jobAnalyzerForm");

const jobTitleInput = document.getElementById("jobTitle");

const companyNameInput = document.getElementById("companyName");

const jobDescriptionInput = document.getElementById("jobDescription");

const studentSkillsInput = document.getElementById("studentSkills");

const analyzerMessage = document.getElementById("analyzerMessage");

const analyzeButton = document.getElementById("analyzeButton");

const analysisResults = document.getElementById("analysisResults");

const analyzerEmptyState = document.getElementById("analyzerEmptyState");

const characterCount = document.getElementById("characterCount");


// ==========================================
// 2. USER INFORMATION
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
// 3. CHARACTER COUNTER
// ==========================================

jobDescriptionInput.addEventListener("input", function () {

    characterCount.textContent =
        jobDescriptionInput.value.length + " characters";

});


// ==========================================
// 4. SKILL DATABASE
// ==========================================

const skillDatabase = [

    "Python",
    "Java",
    "C",
    "C++",
    "JavaScript",
    "TypeScript",
    "HTML",
    "CSS",
    "Bootstrap",
    "React",
    "Angular",
    "Vue",
    "Node.js",
    "Express",
    "Flask",
    "Django",
    "FastAPI",
    "REST API",
    "SQL",
    "PostgreSQL",
    "MySQL",
    "MongoDB",
    "SQLite",
    "Git",
    "GitHub",
    "Docker",
    "Kubernetes",
    "AWS",
    "Azure",
    "Google Cloud",
    "Linux",
    "Machine Learning",
    "Deep Learning",
    "Artificial Intelligence",
    "Data Analysis",
    "Pandas",
    "NumPy",
    "Matplotlib",
    "Power BI",
    "Tableau",
    "Data Structures",
    "Algorithms",
    "Problem Solving",
    "OOP",
    "Object-Oriented Programming",
    "Testing",
    "Unit Testing",
    "Communication",
    "Agile",
    "CI/CD",
    "Jenkins",
    "Redis",
    "PHP",
    "Spring Boot",
    "Java Spring",
    "Networking",
    "Cybersecurity",
    "Computer Networks",
    "Operating Systems",
    "Cloud Computing",
    "Figma",
    "Selenium",
    "Jira",
    "Tailwind CSS",
    "Next.js",
    "GraphQL",
    "Web Development",
    "Software Development",
    "Data Science",
    "Pytorch",
    "TensorFlow",
    "Scikit-learn"

];


// ==========================================
// 5. NORMALIZE SKILL TEXT
// ==========================================

function normalizeText(text) {

    return text
        .toLowerCase()
        .replace(/[^a-z0-9+#.]/g, " ")
        .replace(/\s+/g, " ")
        .trim();

}


// ==========================================
// 6. EXTRACT SKILLS
// ==========================================

function extractSkills(text) {

    const normalizedText = normalizeText(text);

    const extractedSkills = [];


    skillDatabase.forEach(function (skill) {

        const normalizedSkill = normalizeText(skill);

        const escapedSkill = normalizedSkill.replace(
            /[.*+?^${}()|[\]\\]/g,
            "\\$&"
        );

        const skillPattern = new RegExp(
            "(^|\\s)" + escapedSkill + "(?=\\s|$)",
            "i"
        );


        if (skillPattern.test(normalizedText)) {

            extractedSkills.push(skill);

        }

    });


    return extractedSkills;

}


// ==========================================
// 7. MESSAGE DISPLAY
// ==========================================

function showMessage(message, type) {

    analyzerMessage.textContent = message;

    analyzerMessage.className = "analyzer-message " + type;

    analyzerMessage.hidden = false;

}


function hideMessage() {

    analyzerMessage.hidden = true;

}


// ==========================================
// 8. DISPLAY SKILL CHIPS
// ==========================================

function displaySkillChips(skills, container, type) {

    container.innerHTML = "";


    if (skills.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.className = "analyzer-no-skills";

        emptyMessage.textContent = "No skills found in this category.";

        container.appendChild(emptyMessage);

        return;

    }


    skills.forEach(function (skill) {

        const chip = document.createElement("span");

        chip.className = "analyzer-skill-chip " + type;


        const icon = document.createElement("i");

        icon.className = type === "matched"

            ? "bi bi-check-circle"

            : "bi bi-exclamation-circle";


        const text = document.createElement("span");

        text.textContent = skill;


        chip.appendChild(icon);

        chip.appendChild(text);


        container.appendChild(chip);

    });

}


// ==========================================
// 9. DISPLAY RECOMMENDATIONS
// ==========================================

function displayRecommendations(missingSkills) {

    const recommendationContainer =
        document.getElementById("learningRecommendations");

    recommendationContainer.innerHTML = "";


    if (missingSkills.length === 0) {

        const message = document.createElement("p");

        message.className = "analyzer-no-skills";

        message.textContent =
            "Great! No missing skills were identified by this keyword analysis.";

        recommendationContainer.appendChild(message);

        return;

    }


    missingSkills.forEach(function (skill, index) {

        const item = document.createElement("div");

        item.className = "analyzer-recommendation-item";


        const number = document.createElement("div");

        number.className = "analyzer-recommendation-number";

        number.textContent = index + 1;


        const content = document.createElement("div");


        const heading = document.createElement("h4");

        heading.textContent = "Learn " + skill;


        const description = document.createElement("p");

        description.textContent =
            "Focus on understanding " + skill +
            " and practice it through small projects and exercises.";


        content.appendChild(heading);

        content.appendChild(description);


        item.appendChild(number);

        item.appendChild(content);


        recommendationContainer.appendChild(item);

    });

}


// ==========================================
// 10. GENERATE JOB SUMMARY
// ==========================================

function generateSummary(jobTitle, companyName, requiredSkills) {

    const role = jobTitle || "the advertised position";

    const company = companyName || "the hiring company";


    let summary = "This job opportunity is for " + role + ".";


    if (companyName) {

        summary += " The position is offered by " + company + ".";

    }


    if (requiredSkills.length > 0) {

        summary += "\n\nThe job description mentions the following skills: " +
            requiredSkills.join(", ") + ".";

        summary +=
            "\n\nThese skills may be important for performing the technical responsibilities of the role.";

    } else {

        summary +=
            "\n\nNo skills from our current keyword database were identified. " +
            "The job description may contain skills not included in our database.";

    }


    summary +=
        "\n\nThis report is based on keyword detection in the pasted job description. " +
        "It is not a full AI interpretation of the job posting.";


    return summary;

}


// ==========================================
// 11. UPDATE MATCH SCORE
// ==========================================

function updateMatchScore(matchedSkills, requiredSkills) {

    let percentage = 0;


    if (requiredSkills.length > 0) {

        percentage = Math.round(
            (matchedSkills.length / requiredSkills.length) * 100
        );

    }


    document.getElementById("matchPercentage").textContent =
        percentage + "%";


    let message = "";


    if (percentage >= 80) {

        message = "Strong keyword match. Review the job requirements carefully.";

    } else if (percentage >= 50) {

        message = "Moderate keyword match. Improve your missing skills.";

    } else if (percentage > 0) {

        message = "Some skills match. Focus on the missing technical skills.";

    } else {

        message = "No matching skills were detected. Review your skill list.";

    }


    document.getElementById("matchMessage").textContent = message;


    return percentage;

}


// ==========================================
// 12. ANALYZE JOB
// ==========================================

jobAnalyzerForm.addEventListener("submit", function (event) {

    event.preventDefault();


    const jobTitle = jobTitleInput.value.trim();

    const companyName = companyNameInput.value.trim();

    const jobDescription = jobDescriptionInput.value.trim();

    const studentSkillsText = studentSkillsInput.value.trim();


    // Validation

    if (jobDescription.length < 30) {

        showMessage(
            "Please paste a job description containing at least 30 characters.",
            "error"
        );

        return;

    }


    if (!studentSkillsText) {

        showMessage(
            "Please enter your current skills before analyzing the job.",
            "error"
        );

        return;

    }


    hideMessage();


    // Button state

    analyzeButton.disabled = true;

    analyzeButton.innerHTML =
        '<i class="bi bi-hourglass-split"></i> Analyzing...';


    try {


        // Extract required skills

        const requiredSkills = extractSkills(jobDescription);


        // Extract student skills

        const studentSkills = extractSkills(studentSkillsText);


        // Compare the skills

        const matchedSkills = requiredSkills.filter(function (skill) {

            return studentSkills.some(function (studentSkill) {

                return normalizeText(studentSkill) ===
                    normalizeText(skill);

            });

        });


        const missingSkills = requiredSkills.filter(function (skill) {

            return !matchedSkills.some(function (matchedSkill) {

                return normalizeText(matchedSkill) ===
                    normalizeText(skill);

            });

        });


        // Calculate score

        updateMatchScore(matchedSkills, requiredSkills);


        // Display counts

        document.getElementById("matchedSkillCount").textContent =
            matchedSkills.length + " skills";


        document.getElementById("missingSkillCount").textContent =
            missingSkills.length + " skills";


        // Display skills

        displaySkillChips(
            matchedSkills,
            document.getElementById("matchedSkillsList"),
            "matched"
        );


        displaySkillChips(
            missingSkills,
            document.getElementById("missingSkillsList"),
            "missing"
        );


        // Display job title

        document.getElementById("resultJobHeading").textContent =
            (jobTitle || "Job Position") +
            (companyName ? " | " + companyName : "");


        // Generate summary

        document.getElementById("jobSummary").textContent =
            generateSummary(jobTitle, companyName, requiredSkills);


        // Display recommendations

        displayRecommendations(missingSkills);


        // Show results

        analysisResults.hidden = false;

        analyzerEmptyState.hidden = true;


        // Success message

        showMessage(
            "Job analysis completed successfully!",
            "success"
        );


        // Scroll to results

        analysisResults.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });


    } catch (error) {

        console.error(error);

        showMessage(
            "Something went wrong while analyzing the job description.",
            "error"
        );

    } finally {

        analyzeButton.disabled = false;

        analyzeButton.innerHTML =
            '<i class="bi bi-stars"></i> Analyze Job Description';

    }

});


// ==========================================
// 13. SIDEBAR
// ==========================================

const sidebar = document.getElementById("sidebar");

const sidebarToggle = document.getElementById("sidebarToggle");

sidebarToggle.addEventListener("click", function () {

    sidebar.classList.toggle("show");

});


// ==========================================
// 14. LOGOUT
// ==========================================

document.getElementById("logoutButton").addEventListener(
    "click",
    function () {

        localStorage.removeItem("access_token");

        localStorage.removeItem("user");

        window.location.href = "login.html";

    }
);
