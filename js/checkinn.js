document.addEventListener("DOMContentLoaded", () => {
  const access_token = localStorage.getItem("access_token");
  const resultBox = document.getElementById("result");

  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${access_token}`,
  };

  document.getElementById("Check-in").addEventListener("click", async () => {
    try {
      const res = await fetch("http://localhost:5001/checkin", {
        method: "POST",
        headers: headers,
      });
      const data = await res.json();

      if (res.ok) {
        resultBox.textContent = data.message || "Checked in successfully";
        resultBox.style.color = "green";
      } else {
        resultBox.textContent = data.message || "Check-in failed";
        resultBox.style.color = "red";
      }
    } catch (error) {
      resultBox.textContent = "Network error: Check-in failed";
      resultBox.style.color = "red";
    }
  });

  document.getElementById("Check-out").addEventListener("click", async () => {
    try {
      const res = await fetch("http://localhost:5001/checkout", {
        method: "POST",
        headers: headers,
      });
      const data = await res.json();

      if (res.ok) {
        resultBox.textContent = data.message || "Checked out successfully";
        resultBox.style.color = "green";
        localStorage.removeItem("access_token");
       window.location.href = "/login.html";
      } else {
        resultBox.textContent = data.message || "Check-out failed";
        resultBox.style.color = "red";
      }
    } catch (error) {
      resultBox.textContent = "Network error: Check-out failed";
      resultBox.style.color = "red";
    }
  });

  


  document.getElementById("Profile").addEventListener("click", async () => {
    try {
      const res = await fetch("http://localhost:5001/profile", {
        method: "GET",
        headers: headers,
      });
      const data = await res.json();

      if (res.ok) {
        resultBox.textContent = `Name: ${data.full_name}, Email: ${data.email}, Check-in: ${data.check_in || "None"}, Check-out: ${data.check_out || "None"}`;
        resultBox.style.color = "green";
      } else {
        resultBox.textContent = data.message || "Unauthorized";
        resultBox.style.color = "red";
      }
    } catch (error) {
      resultBox.textContent = "Network error: Failed to fetch profile";
      resultBox.style.color = "red";
    }
  });
});
