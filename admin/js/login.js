const btn = document.querySelector("#btn");
const users = {
    username:"admin",
    password:"12345"
}
localStorage.setItem("logged", "false")

btn.addEventListener("click", function(e) {
    const username = document.querySelector("#username");
    const password = document.querySelector("#password");
    const errorMesage = document.querySelector("#error-message");
    const error = document.querySelector("#error")

    e.preventDefault()
    if(users.username === username.value) {
        errorMesage.style.display = "none";
        if(users.password === password.value){
            window.location = "index.html";
            localStorage.setItem("logged", "true")
        } else {
            error.textContent = "password";
            errorMesage.style.display = "block";
        }
    } else {
        error.textContent = "username";
        errorMesage.style.display = "block";
    }
})