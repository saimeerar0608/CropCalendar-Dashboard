document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();
    let errorMsg = document.getElementById("errorMsg");

    // Check if fields are filled
    if (username !== "" && password !== "") {
        errorMsg.textContent = ""; // clear error
        window.location.href = "dashboard.html";
    } else {
        errorMsg.textContent = "Please fill all fields";
    }
});