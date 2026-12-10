// check if password fields match

console.log("test")

const password = document.getElementById("password");
const confirmPassword = document.getElementById("password2");

function checkPasswords() {
    if (password.value !== confirmPassword.value) {
        confirmPassword.setCustomValidity("Password do not match.");
        console.log("Password do not match.")
    } else {
        confirmPassword.setCustomValidity("");
    }
};

password.addEventListener("input", checkPasswords);
confirmPassword.addEventListener("input", checkPasswords);

