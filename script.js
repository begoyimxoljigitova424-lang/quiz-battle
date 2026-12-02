
function showJoin() {
    document.getElementById("joinModal").style.display = "flex";
    document.getElementById("joinMessage").textContent = "";
}

function showAdmin() {
    document.getElementById("adminModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("joinModal").style.display = "none";
    document.getElementById("adminModal").style.display = "none";
}

function joinGame() {
    const pin = document.getElementById("playerPin").value.trim();
    const name = document.getElementById("playerName").value.trim();
    const message = document.getElementById("joinMessage");

    if (pin.length !== 6 || !/^\d{6}$/.test(pin)) {
        message.style.color = "#ed5365";
        message.textContent = "PIN-kod 6 ta raqamdan iborat bo‘lishi kerak!";
        return;
    }

    if (name.length < 2) {
        message.style.color = "#ed5365";
        message.textContent = "Iltimos, ismingizni kiriting!";
        return;
    }

    message.style.color = "#7655e8";
    message.textContent = "Ma’lumotlar qabul qilindi! O‘yin xonasiga ulanish keyingi bosqichda sozlanadi.";
}

function openAdmin() {
    alert("O‘qituvchi paneli keyingi bosqichda ishga tushiriladi!");
}

window.addEventListener("click", function(event) {
    if (event.target.classList.contains("modal")) {
        closeModal();
    }
});
