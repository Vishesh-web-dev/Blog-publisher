const signUpForm = document.getElementById('signUpForm');
const usernameInput = document.getElementById('username');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');
const error = document.getElementById("error");
const errorMessage = document.getElementById("errorMessage");
let timer;
function removeError() {
    if (timer)
        clearInterval(timer);

    timer = setInterval(() => {
        error.hidden = true;
    }, 10000);
}

function showError(message) {
    error.hidden = false;
    errorMessage.innerText = message;
    removeError();
}
function validateUserName() {
    let name = usernameInput.value.trim();
    if ((!name) || name.includes(" ") || !((name[0] >= 'a' && name[0] <= 'z') || (name[0] >= 'A' && name[0] <= 'Z'))) {
        showError("User Name can't be empty or have space and can only start with alphabets.");
        return false;
    }
    return true;
}
function validateEmail() {
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    if (!emailRegex.test(emailInput.value)) {
        showError("Invalid Email");
        return false;
    }
    return true;
}
function validatePassword() {
    if (!passwordInput.value) {
        showError("Password Can't be Empty");
        return false;
    }
    return true;
}
function validateConfirmPassword() {
    if (!confirmPasswordInput.value) {
        showError("Confirm Password Can't be Empty");
        return false;
    }
    if ((confirmPasswordInput.value !== passwordInput.value)) {
        showError("Wrong Confirm Password");
        return false;
    }
    return true;
}
async function postData(formData) {
    const res = await fetch("http://localhost:4000/api/v1/user/signUp", {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
    });

    if (res.status === 409 || res.status === 500) {
        const data = await res.json();
        showError("User Already Exist", data);
        return false;
    }
    return true;
}

signUpForm.addEventListener('submit', async function (event) {
    event.preventDefault();
    const formData = {
        userName: usernameInput.value,
        email: emailInput.value,
        password: passwordInput.value
    };
    if (!(validateUserName() && validateEmail() && validatePassword() && validateConfirmPassword())) {
        return;
    }
    let signedIn = await postData(formData)
    if (signedIn) {
        window.location.href = "./login.html";
    }
});
window.addEventListener("load", function () {
    emailInput.value = "";
    usernameInput.value = "";
})