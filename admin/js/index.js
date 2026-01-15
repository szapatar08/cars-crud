const barMenuBtn = document.querySelector("#bar-menu");

barMenuBtn.addEventListener("click", function() {
    document.querySelector("#aside-bar-menu").classList.toggle("hidden");
})