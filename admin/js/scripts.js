const barMenuBtn = document.querySelector("#bar-menu");
const logged = sessionStorage.getItem("logged");
const logOutBtn = document.querySelector("#loged-out");

if(logged) {
    if (logged === "false") {
        window.location = "login.html";
    }
} else {
    window.location = "login.html";
}

barMenuBtn.addEventListener("click", function() {
    document.querySelector("#aside-bar-menu").classList.toggle("hidden");
})


logOutBtn.addEventListener("click", function(){
    sessionStorage.setItem("logged", "false")
    window.location = "login.html";
})