// Signup
function signup() {
    let username = document.getElementById("signupUser").value;
    let password = document.getElementById("signupPass").value;

    if(username === "" || password === ""){
        alert("Fill all fields");
        return;
    }

    let userData = {
        user: username,
        pass: password
    };

    localStorage.setItem("trelloUser", JSON.stringify(userData));
    alert("Signup successful! Now login.");
    window.location.href = "index.html";
}