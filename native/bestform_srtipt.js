const dial = document.querySelector(".dial");
const handle = dial.querySelector('[role="application"]');
const wheel = document.querySelector(".dial-wheel");
const field = document.querySelector(".phone-display");
const [reset, confirm] = document.querySelectorAll(".form-actions button");

const digitAngles = {
    0: 59, 1: 293, 2: 267, 3: 241, 4: 215,
    5: 189, 6: 163, 7: 137, 8: 112, 9: 85
};

const EXTRA_TURN = 30;
let number = "";
let dragging = false;
let lastAngle = 0;
let rotation = 0;
let selectedDigit;
let stopAngle = 0;

function getAngle(event) {
    const rect = dial.getBoundingClientRect();

    return Math.atan2(
        event.clientY - rect.top - rect.height / 2,
        event.clientX - rect.left - rect.width / 2
    ) * 180 / Math.PI;
}

function update() {
    let i = 0;
    field.value = "+_ (___) ___ ____".replace(/_/g, () => number[i++] ?? "_");
    reset.disabled = number.length === 0;
    confirm.disabled = number.length !== 11;
}

function finishDial(addDigit) {
    if (!dragging) return;
    dragging = false;

    if (addDigit && number.length < 11) {
        number += selectedDigit;
        update();
    }

    wheel.style.transition = "transform 300ms ease-out";
    wheel.style.transform = "rotate(0deg)";
}

handle.addEventListener("pointerdown", event => {
    if (number.length === 11 || event.button !== 0) return;

    const rect = dial.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    const radius = Math.hypot(x, y) / (rect.width / 2);

    if (radius < 0.55 || radius > 0.98) return;

    const angle = (getAngle(event) + 360) % 360;

    selectedDigit = Number(Object.keys(digitAngles).reduce((best, digit) => {
        const difference = value =>
            Math.abs((angle - value + 540) % 360 - 180);

        return difference(digitAngles[digit]) < difference(digitAngles[best])
            ? digit
            : best;
    }, "0"));

    dragging = true;
    rotation = 0;
    lastAngle = angle;
    stopAngle = (360 - digitAngles[selectedDigit]) % 360 + EXTRA_TURN;

    wheel.style.transition = "none";
    handle.setPointerCapture(event.pointerId);
    event.preventDefault();
});

handle.addEventListener("pointermove", event => {
    if (!dragging) return;

    const angle = (getAngle(event) + 360) % 360;
    let change = angle - lastAngle;

    if (change < -180) change += 360;
    if (change > 180) change -= 360;

    rotation = Math.max(0, rotation + change);
    lastAngle = angle;
    wheel.style.transform = `rotate(${Math.min(rotation, stopAngle)}deg)`;

    if (rotation >= stopAngle) finishDial(true);
});

handle.addEventListener("pointerup", () => finishDial(rotation >= stopAngle));
handle.addEventListener("pointercancel", () => finishDial(false));

reset.addEventListener("click", () => {
    number = "";
    update();
});

confirm.addEventListener("click", () => {
    alert(`Ваш номер: ${field.value}`);
});

update();