
const API_URL = "http://127.0.0.1:5000/api/auth/login";

const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");
const loginButton = document.getElementById("loginButton");

loginForm.addEventListener("submit", async function (event) {

    // Prevent the browser from refreshing
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    loginMessage.textContent = "";
    loginMessage.className = "mb-3";

    loginButton.disabled = true;
    loginButton.textContent = "Logging in...";

    try {

        // Send login details to Python backend
        const response = await fetch(API_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                email: email,
                password: password
            })

        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || data.error || "Login failed.");
        }

        // Store the authentication token returned by backend
        if (data.access_token) {
            localStorage.setItem("access_token", data.access_token);
        }

        // Store the user information if returned
        if (data.user) {
            localStorage.setItem("user", JSON.stringify(data.user));
        }

        loginMessage.textContent = "Login successful!";
        loginMessage.classList.add("text-success");

        // Open dashboard after successful login
        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 1000);

    } catch (error) {

        loginMessage.textContent = error.message;
        loginMessage.classList.add("text-danger");

    } finally {

        loginButton.disabled = false;
        loginButton.textContent = "Login";

    }

});
