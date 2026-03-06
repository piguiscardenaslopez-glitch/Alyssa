document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const btnSubmit = document.getElementById('btnSubmit');

    const USER_AUTH = "alumno_2026";
    const PASS_AUTH = "ingenieria";

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault(); 
        
        const userValue = usernameInput.value.trim();
        const passValue = passwordInput.value.trim();
        
        let hasError = false;

     
        usernameInput.classList.remove('error-border');
        passwordInput.classList.remove('error-border');

        if (userValue === "" || userValue !== USER_AUTH) {
            usernameInput.classList.add('error-border');
            hasError = true;
        }

        if (passValue === "" || passValue !== PASS_AUTH) {
            passwordInput.classList.add('error-border');
            hasError = true;
        }

        if (!hasError) {
            btnSubmit.innerText = "ACCESO CONCEDIDO...";
            btnSubmit.style.background = "linear-gradient(to bottom, #00ff00, #004400)";
            btnSubmit.style.color = "#fff";
            
            console.log("Bienvenido al sistema, Ingeniero.");
            
            setTimeout(() => {
                window.location.href = "dashboard.html"; 
            }, 1500);

        } else {
            console.error("Credenciales incorrectas o campos vacíos.");
            
            loginForm.style.animation = "shake 0.2s ease-in-out 0s 2";
            setTimeout(() => loginForm.style.animation = "", 400);
        }
    });

    [usernameInput, passwordInput].forEach(input => {
        input.addEventListener('input', () => {
            input.classList.remove('error-border');
        });
    });
});
document.addEventListener("click", function() {
    const music = document.getElementById("bgMusic");
    music.play();
});