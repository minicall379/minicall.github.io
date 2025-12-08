// 1. Saudação Automática baseada na hora
function carregarSaudacao() {
    const elementoSaudacao = document.getElementById('saudacao');
    const hora = new Date().getHours();
    let texto = 'Olá,';

    if (hora >= 5 && hora < 12) {
        texto = 'Bom dia,';
    } else if (hora >= 12 && hora < 18) {
        texto = 'Boa tarde,';
    } else {
        texto = 'Boa noite,';
    }

    elementoSaudacao.innerText = texto;
}

// Chama a função assim que a página carrega
carregarSaudacao();


// 2. Alternar Tema (Claro / Escuro)
const botaoTema = document.getElementById('theme-toggle');
const body = document.body;
const icone = botaoTema.querySelector('span');

botaoTema.addEventListener('click', () => {
    // Adiciona ou remove a classe 'dark-mode'
    body.classList.toggle('dark-mode');

    // Troca o ícone do botão
    if (body.classList.contains('dark-mode')) {
        icone.innerText = 'light_mode'; // Ícone de Sol
    } else {
        icone.innerText = 'dark_mode'; // Ícone de Lua
    }
});