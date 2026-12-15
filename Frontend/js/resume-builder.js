
/* ===================================
   RESUME BUILDER JAVASCRIPT
=================================== */

document.addEventListener("DOMContentLoaded", function () {

    // USER NAME
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
        try {
            const user = JSON.parse(storedUser);
            const userNameElement = document.getElementById("userName");

            if (userNameElement) {
                userNameElement.textContent =
                    user.name || user.full_name || "Student";
            }
        } catch (error) {
            console.error("Unable to read user information.");
        }
    }

    // FORM
    const resumeForm = document.getElementById("resumeForm");
    const preview = document.getElementById("resumePreview");
    const previewSection = document.getElementById("generatedResumeSection");

    // GET FORM VALUES
    function getValue(id) {
        const element = document.getElementById(id);
        return element ? element.value.trim() : "";
    }

    // HTML ESCAPE - prevents entered text from being interpreted as HTML
    function escapeHTML(value) {
        return value.replace(/[&<>"']/g, function (character) {
            const replacements = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            };

            return replacements[character];
        });
    }

    // ESCAPE AND FORMAT MULTILINE TEXT
    function formatText(value) {
        return escapeHTML(value).replace(/\n/g, "<br>");
    }

    // VALIDATE URL BEFORE USING IT
    function safeURL(value) {
        try {
            const url = new URL(value);

            if (url.protocol === "https:" || url.protocol === "http:") {
                return url.href;
            }
        } catch (error) {
            return "";
        }

        return "";
    }

    // CREATE RESUME
    function generateResume() {

        const fullName = getValue("resumeFullName");
        const title = getValue("resumeTitle");
        const email = getValue("resumeEmail");
        const phone = getValue("resumePhone");
        const location = getValue("resumeLocation");
        const linkedIn = getValue("resumeLinkedIn");
        const github = getValue("resumeGitHub");
        const summary = getValue("resumeSummary");

        const degree = getValue("resumeDegree");
        const college = getValue("resumeCollege");
        const graduation = getValue("resumeGraduation");
        const cgpa = getValue("resumeCGPA");
        const previousDegree = getValue("resumePreviousDegree");

        const skills = getValue("resumeSkills")
            .split(",")
            .map(skill => skill.trim())
            .filter(skill => skill.length > 0);

        const projectName = getValue("resumeProjectName");
        const projectDescription = getValue("resumeProjectDescription");
        const projectTech = getValue("resumeProjectTech");

        const experienceTitle = getValue("resumeExperienceTitle");
        const experienceOrganization = getValue("resumeExperienceOrganization");
        const experienceDescription = getValue("resumeExperienceDescription");

        const certificates = getValue("resumeCertificates");

        // CONTACT DETAILS
        const contactDetails = [];

        if (email) contactDetails.push(escapeHTML(email));
        if (phone) contactDetails.push(escapeHTML(phone));
        if (location) contactDetails.push(escapeHTML(location));

        const profileLinks = [];

        const linkedInURL = safeURL(linkedIn);
        const githubURL = safeURL(github);

        if (linkedInURL) {
            profileLinks.push(
                `<a href="${escapeHTML(linkedInURL)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>`
            );
        }

        if (githubURL) {
            profileLinks.push(
                `<a href="${escapeHTML(githubURL)}" target="_blank" rel="noopener noreferrer">GitHub</a>`
            );
        }

        // SKILLS
        let skillsHTML = "";

        if (skills.length > 0) {
            skillsHTML = `
                <h2>Technical Skills</h2>
                <div class="resume-skill-list">
                    ${skills.map(skill =>
                        `<span class="resume-skill-chip">${escapeHTML(skill)}</span>`
                    ).join("")}
                </div>
            `;
        }

        // EDUCATION
        let educationHTML = "";

        if (degree || college || graduation || cgpa || previousDegree) {

            educationHTML = `
                <h2>Education</h2>
                <div class="resume-entry">
                    ${degree ? `<h3>${escapeHTML(degree)}</h3>` : ""}
                    ${college ? `<p>${escapeHTML(college)}</p>` : ""}
                    ${graduation || cgpa ?
                        `<p class="resume-muted">${escapeHTML([graduation, cgpa].filter(Boolean).join(" | "))}</p>` : ""}
                    ${previousDegree ?
                        `<p><strong>Previous Qualification:</strong> ${escapeHTML(previousDegree)}</p>` : ""}
                </div>
            `;
        }

        // PROJECT
        let projectHTML = "";

        if (projectName || projectDescription || projectTech) {
            projectHTML = `
                <h2>Projects</h2>
                <div class="resume-entry">
                    ${projectName ? `<h3>${escapeHTML(projectName)}</h3>` : ""}
                    ${projectDescription ? `<p>${formatText(projectDescription)}</p>` : ""}
                    ${projectTech ? `<p><strong>Technologies:</strong> ${escapeHTML(projectTech)}</p>` : ""}
                </div>
            `;
        }

        // EXPERIENCE
        let experienceHTML = "";

        if (experienceTitle || experienceOrganization || experienceDescription) {
            experienceHTML = `
                <h2>Experience & Activities</h2>
                <div class="resume-entry">
                    ${experienceTitle ? `<h3>${escapeHTML(experienceTitle)}</h3>` : ""}
                    ${experienceOrganization ? `<p class="resume-muted">${escapeHTML(experienceOrganization)}</p>` : ""}
                    ${experienceDescription ? `<p>${formatText(experienceDescription)}</p>` : ""}
                </div>
            `;
        }

        // CERTIFICATIONS
        let certificatesHTML = "";

        if (certificates) {
            certificatesHTML = `
                <h2>Certifications & Achievements</h2>
                <p>${formatText(certificates)}</p>
            `;
        }

        // FINAL HTML
        preview.innerHTML = `
            <div class="resume-header">
                <h1>${escapeHTML(fullName)}</h1>
                ${title ? `<h3>${escapeHTML(title)}</h3>` : ""}
                <div class="resume-contact-line">
                    ${contactDetails.join(" &nbsp; | &nbsp; ")}
                    ${profileLinks.length > 0 ?
                        `<br>${profileLinks.join(" &nbsp; | &nbsp; ")}` : ""}
                </div>
            </div>

            ${summary ? `
                <h2>Professional Summary</h2>
                <p>${formatText(summary)}</p>
            ` : ""}

            ${educationHTML}
            ${skillsHTML}
            ${projectHTML}
            ${experienceHTML}
            ${certificatesHTML}
        `;

        // SHOW PREVIEW
        previewSection.classList.add("show");

        // SCROLL TO PREVIEW
        previewSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    // FORM SUBMIT
    resumeForm.addEventListener("submit", function (event) {
        event.preventDefault();
        generateResume();
    });

    // PRINT / SAVE PDF
    document.getElementById("printResume").addEventListener("click", function () {
        window.print();
    });

    // CLEAR FORM
    document.getElementById("clearResume").addEventListener("click", function () {

        const confirmClear = confirm("Are you sure you want to clear all resume information?");

        if (confirmClear) {
            resumeForm.reset();
            preview.innerHTML = "";
            previewSection.classList.remove("show");
        }
    });

    // SIDEBAR
    const sidebar = document.getElementById("sidebar");
    const sidebarToggle = document.getElementById("sidebarToggle");

    if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener("click", function () {
            sidebar.classList.toggle("open");
        });
    }

    // LOGOUT
    const logoutButton = document.getElementById("logoutButton");

    if (logoutButton) {
        logoutButton.addEventListener("click", function () {
            localStorage.removeItem("access_token");
            localStorage.removeItem("user");
            window.location.href = "login.html";
        });
    }

});
