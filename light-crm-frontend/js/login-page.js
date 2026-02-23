document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent default form submission

    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const errorMessage = document.getElementById('errorMessage');
    const loginBox = document.getElementById('loginBox');

    const username = usernameInput.value;
    const password = passwordInput.value;

    errorMessage.classList.remove('show');
    loginBox.classList.remove('shake-animation');

    // Call backend API for authentication
    fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username, password: password })
    })
    .then(async response => {
        if (!response.ok) {
            // Failed login: Show error and shake animation
            errorMessage.classList.add('show');
            loginBox.classList.add('shake-animation');
            setTimeout(() => { loginBox.classList.remove('shake-animation'); }, 500);
            passwordInput.value = '';
            return;
        }
        const data = await response.json();
        const token = data.token;
        if (token) {
            // store token and redirect to manager page
            localStorage.setItem('authToken', token);
            window.location.href = 'manager.html';
        } else {
            errorMessage.classList.add('show');
            passwordInput.value = '';
        }
    })
    .catch(err => {
        console.error('Login error', err);
        errorMessage.classList.add('show');
        passwordInput.value = '';
    });
});

// -------------------- Password Visibility Toggle --------------------

const togglePassword = document.getElementById('togglePassword');
const passwordInput = document.getElementById('password');

togglePassword.addEventListener('click', function() {
    // 1. Toggle input type between 'password' and 'text'
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);

    // 2. Toggle 'visible' class to update the icon style via CSS
    if (type === 'text') {
        this.classList.add('visible'); 
    } else {
        this.classList.remove('visible');
    }
    
    // 3. Keep focus on the input field
    passwordInput.focus();
});