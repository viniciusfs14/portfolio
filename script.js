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