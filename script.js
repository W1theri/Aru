const form = document.querySelector("#lesson-form");
const statusText = document.querySelector("#form-status");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const name = data.get("name").trim();
    const goal = data.get("goal");
    const contact = data.get("contact").trim();

    if (!name || !contact) {
        statusText.textContent = "Пожалуйста, заполните имя и телефон или email.";
        statusText.className = "form-status error";
        return;
    }

    const subject = encodeURIComponent("Заявка на пробный урок английского");
    const body = encodeURIComponent(
        `Имя: ${name}\nЦель обучения: ${goal}\nКонтакт: ${contact}`
    );

    statusText.textContent = "Заявка готова. Сейчас откроется почта для отправки сообщения.";
    statusText.className = "form-status success";
    window.location.href = `mailto:teacher@example.com?subject=${subject}&body=${body}`;
});
