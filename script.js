const dataInicio = new Date('2025-03-08T00:00:00');
const audio = document.getElementById('meuAudio');
const btn = document.getElementById('play-trigger');
const slides = document.querySelectorAll('.slide');

let slideIndex = 0;

// 1. Contador de Tempo
function atualizarContador() {
    const agora = new Date();
    const dif = agora - dataInicio;

    const d = Math.floor(dif / (1000 * 60 * 60 * 24));
    const h = Math.floor((dif / (1000 * 60 * 60)) % 24);
    const m = Math.floor((dif / (1000 * 60)) % 60);
    const s = Math.floor((dif / 1000) % 60);

    const format = (num) => num.toString().padStart(2, '0');
    
    document.getElementById('timer-display').innerText = 
        `${d}d ${format(h)}h ${format(m)}m ${format(s)}s`;
}
setInterval(atualizarContador, 1000);
atualizarContador();

// 2. Iniciar Música e Fotos
btn.addEventListener('click', () => {
    // Tenta tocar a música
    audio.play().then(() => {
        console.log("Música iniciada!");
    }).catch(error => {
        console.log("Erro ao tocar:", error);
    });

    btn.style.display = 'none'; // Esconde botão
    
    // Inicia Carrossel (5 segundos)
    setInterval(() => {
        slides[slideIndex].classList.remove('active');
        slideIndex = (slideIndex + 1) % slides.length;
        slides[slideIndex].classList.add('active');
    }, 5000);
});