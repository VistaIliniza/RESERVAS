// =========================================
// LOGIN.JS - CONTROL DE ACCESO SEGURO VÍA POST CON TOKEN
// =========================================

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const errorAlert = document.getElementById('error-alert');
    const btnSubmit = document.querySelector('.btn-login');

    // Nueva URL de la implementación configurada
    const API_URL = "https://script.google.com/macros/s/AKfycbz4pFHwCfKEhodnpHwDAe8ZiPjp6fTMKnD_0WWdV7aXKL7p8Zw_ruuxYP_0l_7HGEMsLw/exec";

    if (new URLSearchParams(window.location.search).get('expirada') === '1' && errorAlert) {
        errorAlert.textContent = "Tu sesión expiró. Vuelve a iniciar sesión.";
        errorAlert.style.display = "block";
    }

    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const userIn = document.getElementById('username').value.trim();
            const passIn = document.getElementById('password').value.trim();

            const originalText = btnSubmit.textContent;
            btnSubmit.textContent = "Verificando...";
            btnSubmit.disabled = true;
            errorAlert.style.display = "none";

            // Las credenciales viajan en el cuerpo de un POST, nunca en la URL.
            try {
                const response = await fetch(API_URL, {
                    method: "POST",
                    body: JSON.stringify({ action: "login", usuario: userIn, password: passIn })
                });

                const result = await response.json();

                if (result.status === "success" && result.token) {
                    sessionStorage.setItem('token_sesion', result.token);
                    window.location.href = "index.html";
                } else if (result.status === "bloqueado") {
                    errorAlert.textContent = "Demasiados intentos fallidos. Espera 15 minutos.";
                    errorAlert.style.display = "block";
                    document.getElementById('password').value = "";
                } else {
                    errorAlert.textContent = "Usuario o contraseña incorrectos.";
                    errorAlert.style.display = "block";
                    document.getElementById('password').value = "";
                }
            } catch (error) {
                console.error("Error en la conexión:", error);
                errorAlert.textContent = "Problema de conexión con el servidor. Intenta de nuevo.";
                errorAlert.style.display = "block";
            } finally {
                btnSubmit.textContent = originalText;
                btnSubmit.disabled = false;
            }
        });
    }
});
