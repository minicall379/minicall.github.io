// 1. Saudação baseada no horário
function updateGreeting() {
    const greetingElement = document.getElementById('greeting');
    const hours = new Date().getHours();
    let message = 'Olá,';

    if (hours >= 5 && hours < 12) {
        message = 'Bom dia,';
    } else if (hours >= 12 && hours < 18) {
        message = 'Boa tarde,';
    } else {
        message = 'Boa noite,';
    }

    greetingElement.innerText = message;
}

// Executa a função ao carregar a página
updateGreeting();


// 2. Alternância de Tema (Dark Mode)
const themeBtn = document.getElementById('theme-toggle');
const body = document.body;
const icon = themeBtn.querySelector('.material-icons');

themeBtn.addEventListener('click', () => {
    // Alterna a classe 'dark-mode' no body
    body.classList.toggle('dark-mode');

    // Troca o ícone
    if (body.classList.contains('dark-mode')) {
        icon.textContent = 'light_mode'; // Sol
    } else {
        icon.textContent = 'dark_mode'; // Lua
    }
});
