const form = document.querySelector('#symptom-form');
const nameInput = document.querySelector('#name');
const symptomsInput = document.querySelector('#symptoms');
const resultDiv = document.querySelector('#result');
const errorDiv = document.querySelector('#error-message');

form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (nameInput.value === "" || symptomsInput.value === "") {
        errorDiv.textContent = "Заполните все поля";
        return;
    }

    errorDiv.textContent = "";

    let text = symptomsInput.value.toLowerCase();

    let urgency = "Low";
    let doctor = "Терапевт";

    if (text.includes("сильная боль") || text.includes("температура")) {
        urgency = "Medium";
    }

    if (text.includes("нога") || text.includes("спина")) {
        doctor = "Невролог";
    }

    resultDiv.innerHTML = `
        <h4>Результат анализа</h4>
        <p><strong>Пациент:</strong> ${nameInput.value}</p>
        <p><strong>Срочность:</strong> ${urgency}</p>
        <p><strong>Рекомендуемый врач:</strong> ${doctor}</p>
        <p><strong>Симптомы:</strong> ${symptomsInput.value}</p>
    `;
});