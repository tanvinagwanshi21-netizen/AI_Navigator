// ==========================================
// SUBJECT TRACKER - STORAGE
// ==========================================

const SUBJECT_STORAGE_KEY = "careerNavigatorSubjects";

let subjects = [];

try {
    subjects = JSON.parse(localStorage.getItem(SUBJECT_STORAGE_KEY) || "[]");

    if (!Array.isArray(subjects)) {
        subjects = [];
    }
} catch (error) {
    subjects = [];
}

function saveSubjects() {
    localStorage.setItem(SUBJECT_STORAGE_KEY, JSON.stringify(subjects));
}

// ==========================================
// HTML ESCAPING
// ==========================================

function escapeHTML(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

// ==========================================
// ADD SUBJECT
// ==========================================

document.getElementById("subjectForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("subjectName").value.trim();
    const semester = document.getElementById("subjectSemester").value;
    const chaptersInput = document.getElementById("subjectChapters").value.trim();

    if (!name || !chaptersInput) {
        showSubjectMessage("Please fill in the required fields.", "danger");
        return;
    }

    const chapterNames = chaptersInput
        .split(",")
        .map(function(chapter) {
            return chapter.trim();
        })
        .filter(function(chapter) {
            return chapter.length > 0;
        });

    if (chapterNames.length === 0) {
        showSubjectMessage("Please enter at least one chapter.", "danger");
        return;
    }

    const subject = {
        id: Date.now().toString() + Math.random().toString(36).slice(2),
        name: name,
        semester: semester,
        chapters: chapterNames.map(function(chapter, index) {
            return {
                id: Date.now().toString() + "_" + index + "_" + Math.random().toString(36).slice(2),
                name: chapter,
                status: "Not Started",
                hours: 0
            };
        })
    };

    subjects.unshift(subject);

    saveSubjects();
    renderSubjects();

    document.getElementById("subjectForm").reset();

    showSubjectMessage("Subject added successfully!", "success");
});

// ==========================================
// MESSAGES
// ==========================================

function showSubjectMessage(message, type) {

    const messageBox = document.getElementById("subjectMessage");

    messageBox.textContent = message;
    messageBox.className = "mt-3 alert alert-" + type;

    setTimeout(function() {
        messageBox.textContent = "";
        messageBox.className = "mt-3";
    }, 3000);
}

// ==========================================
// SUBJECT CALCULATIONS
// ==========================================

function getCompletedCount(subject) {

    return subject.chapters.filter(function(chapter) {
        return chapter.status === "Completed";
    }).length;
}

function getSubjectPercentage(subject) {

    if (subject.chapters.length === 0) {
        return 0;
    }

    return Math.round((getCompletedCount(subject) / subject.chapters.length) * 100);
}

function getSubjectHours(subject) {

    return subject.chapters.reduce(function(total, chapter) {
        return total + (Number(chapter.hours) || 0);
    }, 0);
}

// ==========================================
// RENDER SUBJECTS
// ==========================================

function renderSubjects() {

    renderStatistics();

    const container = document.getElementById("subjectCardsContainer");
    const emptyState = document.getElementById("subjectEmptyState");

    container.innerHTML = "";

    if (subjects.length === 0) {
        emptyState.style.display = "block";
        return;
    }

    emptyState.style.display = "none";

    subjects.forEach(function(subject) {

        const completed = getCompletedCount(subject);
        const percentage = getSubjectPercentage(subject);
        const hours = getSubjectHours(subject);

        const card = document.createElement("div");

        card.className = "subject-card";

        card.innerHTML = `
            <div class="subject-card-top">

                <div class="d-flex gap-3 align-items-start">

                    <div class="subject-card-icon">
                        <i class="bi bi-journal-bookmark"></i>
                    </div>

                    <div>
                        <h5>${escapeHTML(subject.name)}</h5>

                        <span class="subject-semester-badge">
                            ${escapeHTML(subject.semester)}
                        </span>
                    </div>

                </div>

                <div class="subject-card-actions">

                    <button class="subject-manage-button manage-subject">
                        <i class="bi bi-pencil-square"></i> Manage Chapters
                    </button>

                    <button class="subject-delete-button delete-subject" title="Delete subject">
                        <i class="bi bi-trash"></i>
                    </button>

                </div>

            </div>

            <div class="subject-card-progress">

                <div class="subject-card-progress-info">
                    <span>Chapter Progress</span>
                    <span>${percentage}%</span>
                </div>

                <div class="subject-card-progress-track">
                    <div class="subject-card-progress-fill" style="width:${percentage}%"></div>
                </div>

            </div>

            <div class="subject-card-bottom">

                <span>
                    <i class="bi bi-check-circle"></i>
                    ${completed}/${subject.chapters.length} chapters
                </span>

                <span>
                    <i class="bi bi-clock"></i>
                    ${hours.toFixed(1)} hours
                </span>

            </div>
        `;

        card.querySelector(".manage-subject").addEventListener("click", function() {
            openChapterModal(subject.id);
        });

        card.querySelector(".delete-subject").addEventListener("click", function() {
            deleteSubject(subject.id);
        });

        container.appendChild(card);
    });
}

// ==========================================
// STATISTICS
// ==========================================

function renderStatistics() {

    let totalChapters = 0;
    let completedChapters = 0;
    let totalHours = 0;

    subjects.forEach(function(subject) {

        totalChapters += subject.chapters.length;
        completedChapters += getCompletedCount(subject);
        totalHours += getSubjectHours(subject);
    });

    document.getElementById("totalSubjects").textContent = subjects.length;
    document.getElementById("totalChapters").textContent = totalChapters;
    document.getElementById("completedChapters").textContent = completedChapters;
    document.getElementById("totalStudyHours").textContent = totalHours.toFixed(1);
}

// ==========================================
// MANAGE CHAPTERS MODAL
// ==========================================

const chapterModalElement = document.getElementById("chapterModal");

const chapterModal = new bootstrap.Modal(chapterModalElement);

function openChapterModal(subjectId) {

    const subject = subjects.find(function(item) {
        return item.id === subjectId;
    });

    if (!subject) {
        return;
    }

    document.getElementById("chapterModalTitle").textContent =
        subject.name + " - Chapters";

    const modalContent = document.getElementById("chapterModalContent");

    modalContent.innerHTML = "";

    subject.chapters.forEach(function(chapter) {

        const chapterItem = document.createElement("div");

        chapterItem.className = "subject-chapter-item";

        chapterItem.innerHTML = `
            <div class="subject-chapter-header">

                <div class="subject-chapter-name">
                    ${escapeHTML(chapter.name)}
                </div>

                <select class="subject-chapter-status">

                    <option value="Not Started">Not Started</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>

                </select>

            </div>

            <div class="subject-chapter-hours">

                <label>Study hours</label>

                <input type="number" class="chapter-hours-input"
                       min="0" step="0.5" value="${Number(chapter.hours) || 0}">

            </div>
        `;

        const statusSelect = chapterItem.querySelector(".subject-chapter-status");
        const hoursInput = chapterItem.querySelector(".chapter-hours-input");

        statusSelect.value = chapter.status;

        statusSelect.addEventListener("change", function() {

            chapter.status = statusSelect.value;

            saveSubjects();
            renderSubjects();
        });

        hoursInput.addEventListener("change", function() {

            let hours = Number(hoursInput.value);

            if (!Number.isFinite(hours) || hours < 0) {
                hours = 0;
            }

            chapter.hours = hours;
            hoursInput.value = hours;

            saveSubjects();
            renderSubjects();
        });

        modalContent.appendChild(chapterItem);
    });

    chapterModal.show();
}

// ==========================================
// DELETE SUBJECT
// ==========================================

function deleteSubject(subjectId) {

    const confirmDelete = confirm("Delete this subject and all its chapters?");

    if (!confirmDelete) {
        return;
    }

    subjects = subjects.filter(function(subject) {
        return subject.id !== subjectId;
    });

    saveSubjects();
    renderSubjects();
}

// ==========================================
// USER NAME
// ==========================================

try {
    const storedUser = JSON.parse(localStorage.getItem("user") || "{}");

    if (storedUser && (storedUser.name || storedUser.full_name)) {
        document.getElementById("userName").textContent =
            storedUser.name || storedUser.full_name;
    }
} catch (error) {
    console.log("User information unavailable.");
}

// ==========================================
// SIDEBAR
// ==========================================

document.getElementById("sidebarToggle").addEventListener("click", function() {
    document.getElementById("sidebar").classList.toggle("open");
});

// ==========================================
// LOGOUT
// ==========================================

document.getElementById("logoutButton").addEventListener("click", function(event) {

    event.preventDefault();

    localStorage.removeItem("access_token");
    localStorage.removeItem("user");

    window.location.href = "login.html";
});

// ==========================================
// INITIAL LOAD
// ==========================================

renderSubjects();