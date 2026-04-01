const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

// Elementos do Modo Científico
const toggleBtn = document.getElementById('toggleScientific');
const scientificKeypad = document.getElementById('scientificKeypad');

// Lógica do botão Liga/Desliga do Modo Científico
toggleBtn.addEventListener('click', () => {
    // Liga ou desliga a classe 'hidden' do teclado científico
    scientificKeypad.classList.toggle('hidden');
    
    // Muda o texto do botão de acordo com o estado
    if (scientificKeypad.classList.contains('hidden')) {
        toggleBtn.textContent = 'Modo Científico: OFF';
    } else {
        toggleBtn.textContent = 'Modo Científico: ON';
    }
});

// Lógica principal da Calculadora
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.getAttribute('data-value');
        const action = button.getAttribute('data-action');
        
        // Limpar o visor (Botão C)
        if (action === 'clear') {
            display.value = '';
            return;
        }

        // Calcular o resultado (Botão =)
        if (action === 'calculate') {
            try {
                // Se não tiver nada na tela, não faz nada
                if (display.value === '') return;

                // TRADUÇÃO MÁGICA: Troca os símbolos visuais por comandos reais do JavaScript
                let expressao = display.value
                    .replace(/sin\(/g, 'Math.sin(')
                    .replace(/cos\(/g, 'Math.cos(')
                    .replace(/tan\(/g, 'Math.tan(')
                    .replace(/log\(/g, 'Math.log10(')
                    .replace(/√\(/g, 'Math.sqrt(')
                    .replace(/\^/g, '**') // Potência no JS é **
                    .replace(/π/g, 'Math.PI')
                    .replace(/e/g, 'Math.E');

                // Avalia a expressão já traduzida para a linguagem do computador
                let result = eval(expressao);

                // Formatação: se o resultado for quebrado, limita a 6 casas decimais
                if (!Number.isInteger(result)) {
                    result = parseFloat(result.toFixed(6));
                }

                display.value = result;
            } catch (error) {
                // Em caso de erro matemático ou digitação incorreta, mostra a mensagem
                display.value = 'Erro';
                setTimeout(() => {
                    display.value = '';
                }, 1500);
            }
            return;
        }

        // Se o visor estiver mostrando 'Erro', limpa antes de o usuário digitar o próximo número
        if (display.value === 'Erro') {
            display.value = '';
        }

        // Adiciona o número ou símbolo na tela (se existir o data-value)
        if (value) {
            display.value += value;
        }
    });
});