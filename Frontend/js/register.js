
const API_URL = "http://127.0.0.1:5000/api/auth/register";

const form = document.getElementById("registerForm");

const message = document.getElementById("message");


form.addEventListener("submit", async function(event) {

    event.preventDefault();


    // Get values

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const password = document.getElementById("password").value;

    const confirmPassword = document.getElementById("confirmPassword").value;


    // Password comparison

    if (password !== confirmPassword) {

        message.className = "text-danger small";

        message.textContent = "Passwords do not match.";

        return;

    }


    if (password.length < 8) {

        message.className = "text-danger small";

        message.textContent = "Password must contain at least 8 characters.";

        return;

    }


    // Prepare JSON data

    const userData = {

        name: name,

        email: email,

        password: password

    };


    try {

        message.className = "text-muted small";

        message.textContent = "Creating your account...";


        // Send request to Flask

        const response = await fetch(API_URL, {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(userData)

        });


        const result = await response.json();


        if (!response.ok) {

            throw new Error(result.error || "Registration failed.");

        }


        message.className = "text-success small";

        message.textContent = "Account created successfully!";


        // Redirect

        setTimeout(function() {

            window.location.href = "login.html";

        }, 1500);


    }

    catch(error) {

        message.className = "text-danger small";

        message.textContent = error.message;

    }

});
