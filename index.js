document.getElementById("loginForm").addEventListener("submit", function(e){
    e.preventDefault();

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    let storedData = JSON.parse(localStorage.getItem("trelloUser"));

    if(!storedData){
        alert("No user found. Please register first.");
        return;
    }

    if(email === storedData.user && password === storedData.pass){
        alert("Login successful");
        window.location.href = "Project.html";
    } else {
        alert("Wrong email or password");
    }
});
