

// Login
function login() {
    let username = document.getElementById("loginUser").value;
    let password = document.getElementById("loginPass").value;

    let storedData = JSON.parse(localStorage.getItem("trelloUser"));

    if(!storedData){
        alert("No user found. Please signup first.");
        return;
    }

    if(username === storedData.user && password === storedData.pass){
        alert("Login successful");
        window.location.href = "board.html";
    } else {
        alert("Wrong username or password");
    }
}


