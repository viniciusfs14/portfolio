// Efeito de digitação no título
const textElement = document.querySelector('.hero-content h1');
const text = textElement.innerHTML;
textElement.innerHTML = '';

let i = 0;
function typeWriter() {
    if (i < text.length) {
        textElement.innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
    }
}

// Iniciar o efeito quando a página carregar
window.onload = typeWriter;


// --- EFEITO MATRIX ---

const canvas = document.getElementById('matrix');
const ctx = canvas.getContext('2d');

// Define o tamanho do canvas igual ao da tela
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Caracteres que vão cair (binário + alguns símbolos de hack)
const letters = '0101010101ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const matrix = letters.split('');

const fontSize = 16;
const columns = canvas.width / fontSize; // Número de colunas

// Array para guardar a posição Y de cada coluna
const drops = [];
for(let x = 0; x < columns; x++) {
    drops[x] = 1;
}

function drawMatrix() {
    // Pinta o fundo de preto com opacidade baixa para dar efeito de rastro
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#007bff'; // Cor verde neon (mesma do seu CSS)
    ctx.font = fontSize + 'px monospace';

    for(let i = 0; i < drops.length; i++) {
        // Pega uma letra aleatória
        const text = matrix[Math.floor(Math.random() * matrix.length)];
        
        // Desenha a letra na posição x, y
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        // Reseta a gota para o topo aleatoriamente ou se sair da tela
        if(drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }

        // Incrementa a posição Y
        drops[i]++;
    }
}

// Roda a função a cada 33 milissegundos
setInterval(drawMatrix, 33);

// Ajusta o tamanho se a pessoa mudar o tamanho da janela
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});