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
function makeAjaxRequest(url, method, data, headers = null) {
    const options = {
        url: url,
        method: method,
    }

    if (headers) {
        options.headers = headers;
    } else {
        options.data = data;
        if (data instanceof FormData) {
            options.processData = false;
            options.contentType = false;
        } else {
            options.contentType = "application/json";
        }
    }

    return new Promise(function (resolve, reject) {
        options.success = function (response) {
            resolve(response);
        };
        options.error = function (error) {
            reject(error);
        };
        $.ajax(options);
    });
}
async function postData(formData) {
    let res;
    try {
        res = await makeAjaxRequest("http://localhost:4000/api/v1/user/signUp", "POST", JSON.stringify(formData));
        return true;
    } catch (error) {
        console.log(res);
        showError("User Already Exist");
        return false;
    }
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