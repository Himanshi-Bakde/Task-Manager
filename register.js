document.getElementById("signupForm").addEventListener("submit", function(e){
    e.preventDefault();

    let email = document.getElementById("signupEmail").value.trim();
    let password = document.getElementById("signupPass").value.trim();

    let userData = {
        user: email,
        pass: password
    };

    localStorage.setItem("trelloUser", JSON.stringify(userData));

    alert("Signup successful! Now login.");
    window.location.href = "index.html";
});