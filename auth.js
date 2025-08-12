// // Switch between forms
document.getElementById("to-signup").onclick = () => {
    document.getElementById("signin-box").classList.add("hidden");
    document.getElementById("signup-box").classList.remove("hidden");
};
document.getElementById("to-signin").onclick = () => {
    document.getElementById("signup-box").classList.add("hidden");
    document.getElementById("signin-box").classList.remove("hidden");
};

// If already logged in → go to blog
if(localStorage.getItem("loggedInUser")){
    window.location.href = "blog.html";
}

// Sign Up
document.getElementById("signupForm").addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("signupName").value;
    let email = document.getElementById("signupEmail").value;
    let password = document.getElementById("signupPassword").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Check if email exists
    if(users.some(u => u.email === email)){
        alert("Email already registered. Please Sign In.");
        return;
    }

    users.push({name, email, password});
    localStorage.setItem("users", JSON.stringify(users));
    alert("Sign Up Successful! Please Sign In.");
    
    document.getElementById("signup-box").classList.add("hidden");
    document.getElementById("signin-box").classList.remove("hidden");
});

// Sign In
document.getElementById("signinForm").addEventListener("submit", function(e){
    e.preventDefault();

    let email = document.getElementById("signinEmail").value;
    let password = document.getElementById("signinPassword").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];
    let user = users.find(u => u.email === email && u.password === password);

    if(user){
        localStorage.setItem("loggedInUser", JSON.stringify(user));
        window.location.href = "blog.html";
    } else {
        alert("Invalid Email or Password.");
    }
});
