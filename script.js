document.getElementById("username").addEventListener("input", checkLogin);
document.getElementById("password").addEventListener("input", checkLogin);

function checkLogin() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    let msg = document.getElementById("loginMsg");

    if (user === "admin" && pass === "12345") {
        msg.innerHTML = "Valid Login";
        msg.style.color = "green";
    } else {
        msg.innerHTML = "Invalid Login";
        msg.style.color = "red";
    }
}

document.getElementById("myForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let age = document.getElementById("age").value;
    let phone = document.getElementById("phone").value;
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user !== "admin" || pass !== "12345") {
        alert("Invalid Username or Password");
        return;
    }

    if (age <= 0 || age >= 30) {
        alert("Age must be below 30");
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Phone number must contain exactly 10 digits");
        return;
    }

    document.getElementById("result").innerHTML =
        "Registered Successfully!";
});