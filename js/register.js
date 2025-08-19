document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("registrationForm");
    const registerMessage = document.getElementById("registerMessage");

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const data = {
            full_name: document.getElementById("full_name").value,
            username: document.getElementById("username").value,
            email: document.getElementById("email").value,
            password: document.getElementById("password").value
        };

        try {
            const response = await fetch("http://127.0.0.1:5001/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (response.ok) {
                registerMessage.classList.remove("hidden");
                registerMessage.textContent = "Registration successful! Redirecting to login...";
                
                // Redirect to login after 2 seconds
                setTimeout(() => {
                    window.location.href = "./login.html";
                }, 2000);
            } else {
                alert(result.message || "Registration failed.");
            }
        } catch (error) {
            console.error("Error:", error);
            alert("Something went wrong. Please try again.");
        }
    });
});
