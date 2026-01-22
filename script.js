function signup() {
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var user = document.getElementById("newUsername").value;
    var pass = document.getElementById("newPassword").value;
    var confirm = document.getElementById("confirmPassword").value;
    var role = document.getElementById("signupRole").value;

    if (name === "" || email === "" || user === "" || pass === "" || confirm === "" || role === "") {
        document.getElementById("signupError").innerHTML =
            "All fields are required";
        return;
    }

    if (pass !== confirm) {
        document.getElementById("signupError").innerHTML =
            "Passwords do not match";
        return;
    }

    var users = JSON.parse(localStorage.getItem("users")) || [];

    // duplicate username check
    for (var i = 0; i < users.length; i++) {
        if (users[i].username === user) {
            document.getElementById("signupError").innerHTML =
                "Username already exists";
            return;
        }
    }

    users.push({
        name: name,
        email: email,
        username: user,
        password: pass,
        role: role
    });

    localStorage.setItem("users", JSON.stringify(users));

    alert(role + " signup successful!");
    window.location.href = "login.html";
}


// ===== LOGIN =====
function login() {
    var role = document.getElementById("role").value;
    var user = document.getElementById("username").value;
    var pass = document.getElementById("password").value;

    var users = JSON.parse(localStorage.getItem("users")) || [];

    for (var i = 0; i < users.length; i++) {
        if (
            users[i].username === user &&
            users[i].password === pass &&
            users[i].role === role
        ) {
            sessionStorage.setItem("loggedIn", role);
            sessionStorage.setItem("studentName", users[i].name);

            if (role === "admin") {
                window.location.href = "admin-dashboard.html";
            } else {
                window.location.href = "student-dashboard.html";
            }
            return;
        }
    }

    document.getElementById("error").innerHTML = "Invalid login details";
}
function logout() {
    sessionStorage.clear();
    window.location.href = "login.html";
}
function checkAdmin() {
    if (sessionStorage.getItem("loggedIn") !== "admin") {
        window.location.href = "login.html";
    }
}

function toggleStudents() {
    var section = document.getElementById("studentSection");

    if (section.style.display === "none") {
        showStudents();
        section.style.display = "block";
    } else {
        section.style.display = "none";
    }
}

function showStudents() {
    var users = JSON.parse(localStorage.getItem("users")) || [];
    var list = document.getElementById("studentList");

    list.innerHTML = "";

    for (var i = 0; i < users.length; i++) {
        if (users[i].role === "student") {
            var li = document.createElement("li");
            li.innerHTML =
                "<b>" + users[i].name + "</b><br>" +
                "Username: " + users[i].username + "<br>" +
                "Email: " + users[i].email;
            list.appendChild(li);
        }
    }

    if (list.innerHTML === "") {
        list.innerHTML = "<li>No students registered</li>";
    }
}
function openStudents() {
    window.location.href = "registered-students.html";
}

function goBack() {
    window.location.href = "admin-dashboard.html";
}
