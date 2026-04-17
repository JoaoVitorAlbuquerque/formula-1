// Array com as 5 frases solicitadas
const phrases = [
  "A emoção do automobilismo.",
  "Engenharia no limite da física.",
  "A categoria máxima do esporte a motor.",
  "Rivalidades que marcam a história.",
  "Velocidade, estratégia e paixão.",
];

let currentIndex = 0;
const textElement = document.getElementById("carousel-text");

// Função que troca o texto a cada 3 segundos
if (textElement) {
  // Verifica se o elemento existe (útil para não dar erro nas outras páginas)
  setInterval(() => {
    // 1. Esmaece o texto (opacidade vai a 0 via CSS)
    textElement.style.opacity = 0;

    // 2. Espera meio segundo (tempo da animação) para trocar a frase
    setTimeout(() => {
      currentIndex = (currentIndex + 1) % phrases.length; // Volta ao 0 quando chegar na última
      textElement.innerText = phrases[currentIndex];

      // 3. Acende o texto novamente
      textElement.style.opacity = 1;
    }, 500); // 500ms é o tempo exato da nossa transição no CSS
  }, 3000); // Executa a cada 3 segundos
}

// Função para scroll suave até a tabela
function scrollToStandings() {
  const tableSection = document.querySelector(".standings-section");
  tableSection.scrollIntoView({ behavior: "smooth" });
}

// Carrousel de equipes
let slideIndex = 0;

function moveSlide(step) {
  const track = document.getElementById("track");
  const slides = document.querySelectorAll(".slide");
  const totalSlides = slides.length;

  slideIndex += step;

  // Lógica para carrossel infinito (voltar ao início ou fim)
  if (slideIndex >= totalSlides) {
    slideIndex = 0;
  }
  if (slideIndex < 0) {
    slideIndex = totalSlides - 1;
  }

  // Move o track lateralmente
  const offset = slideIndex * -100;
  track.style.transform = `translateX(${offset}%)`;
}
