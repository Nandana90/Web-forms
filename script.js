document.getElementById("registrationForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let course = document.getElementById("course").value;

    let message = document.getElementById("message");

    if (name === "" || email === "" || password === "" || course === "") {
        message.style.color = "red";
        message.textContent = "Please fill all fields!";
        return;
    }

    if (password.length < 6) {
        message.style.color = "red";
        message.textContent = "Password must be at least 6 characters!";
        return;
    }

    message.style.color = "green";
    message.textContent = "Registration Successful!";
});