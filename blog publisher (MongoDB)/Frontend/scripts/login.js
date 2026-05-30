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
loginForm.addEventListener('submit', async function (event) {
    event.preventDefault();
    const formData = {
        email: document.getElementById('email').value.toLowerCase().trim(),
        password: document.getElementById('password').value
    };

    try {
        const url = 'http://localhost:4000/api/v1/user/login';
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        const responseData = await response.json();

        if (response.status === 200) {
            document.cookie = `access_token=${responseData.data.access_token};`;
            window.location.href = "./dashboard.html"
        } else {
            console.log('Login failed:', responseData.message);
            showError('Login failed. Please check your credentials and try again.');
        }
    } catch (error) {
        console.error('Error logging in:', error);
        showError('An unexpected error occurred. Please try again later.');
    }
});
if (document.cookie.includes("access_token")) {
    window.location.href = "./dashboard.html"
}