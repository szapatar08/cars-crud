const btn = document.querySelector("#btn");
const users = {
    username:"admin",
    password:"12345"
}
sessionStorage.setItem("logged", "false")

btn.addEventListener("click", function(e) {
    const username = document.querySelector("#username");
    const password = document.querySelector("#password");
    const errorMesage = document.querySelector("#error-message");
    const error = document.querySelector("#error")

    e.preventDefault()
    if(users.username === username.value) {
        if(users.password === password.value){
            window.location = "index.html";
            sessionStorage.setItem("logged", "true")
        } else {
            error.textContent = "password";
            errorMesage.style.display = "block";
        }
    } else {
        error.textContent = "username";
        errorMesage.style.display = "block";
    }
})