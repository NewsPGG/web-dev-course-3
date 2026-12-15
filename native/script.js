const form = document.querySelector("#login-form");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const rememberInput = document.querySelector("#remember");
const message = document.querySelector("#message");

const correctEmail = "aaa@mail.ru";
const correctPassword = "aaabbb123";

const showMessage = (text, type) => {
    message.textContent = text;
    message.className = `message ${type}`;
};

const savedEmail = localStorage.getItem("savedEmail");

if (savedEmail) {
    emailInput.value = savedEmail;
    rememberInput.checked = true;
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!emailInput.validity.valid) {
        showMessage("Введите корректный адрес электронной почты", "error");
        emailInput.focus();
        return;
    }

    if (passwordInput.value.length < 8) {
        showMessage("Пароль должен содержать не менее 8 символов", "error");
        passwordInput.focus();
        return;
    }

    if (emailInput.value === correctEmail && passwordInput.value === correctPassword) {
        if (rememberInput.checked) {
            localStorage.setItem("savedEmail", emailInput.value);
        } else {
            localStorage.removeItem("savedEmail");
        }

        showMessage("Вход выполнен!!!", "success");
    } else {
        showMessage("Неверная почта или пароль", "error");
    }
});
