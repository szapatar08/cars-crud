const barMenuBtn = document.querySelector("#bar-menu");
const logged = sessionStorage.getItem("logged");

if(logged) {
    if (logged === "false") {
        window.location = "login.html"
    }
} else {
    window.location = "login.html"
}

barMenuBtn.addEventListener("click", function() {
    document.querySelector("#aside-bar-menu").classList.toggle("hidden");
})