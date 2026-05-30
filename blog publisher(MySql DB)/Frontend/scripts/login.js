const loginForm = document.getElementById("loginForm");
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
loginForm.addEventListener('submit', async function (event) {
    event.preventDefault();
    const formData = {
        email: document.getElementById('email').value.toLowerCase().trim(),
        password: document.getElementById('password').value
    };

    try {
        const url = 'http://localhost:4000/api/v1/user/login';
        const response = await makeAjaxRequest(url, "POST", JSON.stringify(formData));
        console.log(response);

        document.cookie = `access_token=${response.data.access_token};`;
        window.location.href = "./dashboard.html"
    } catch (error) {
        console.log('Login failed:',);
        showError('Login failed. ' + error.responseJSON.message);
    }
});
if (document.cookie.includes("access_token")) {
    window.location.href = "./dashboard.html"
}