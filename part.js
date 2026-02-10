const noBtn = document.getElementById('no');
const yesBtn = document.getElementById('yes');
const result = document.getElementById('result');
const noMessage = document.getElementById('noMessage');

function moveNoButton() {
  const x = Math.random() * 250 - 125;
  const y = Math.random() * 120 - 60;

  noBtn.style.transform = `translate(${x}px, ${y}px)`;

  // Mostrar mensaje debajo de la tarjeta
  noMessage.style.display = 'block';
}

// ================= BOTÓN NO =================

// PC (click)
noBtn.addEventListener('click', (e) => {
  e.preventDefault();
  moveNoButton();
});

// CELULAR (tap)
noBtn.addEventListener('touchstart', (e) => {
  e.preventDefault();
  moveNoButton();
});

// ================= BOTÓN SÍ =================
yesBtn.addEventListener('click', () => {

  // Mostrar mensaje bonito
  result.style.display = 'block';

  // Ocultar botones
  yesBtn.style.display = 'none';
  noBtn.style.display = 'none';

  // Ocultar mensaje troll
  noMessage.style.display = 'none';

  // Fondo romántico
  document.body.style.background =
    'linear-gradient(135deg, #ff4d6d, #ffd6e0)';
});
const restartBtn = document.getElementById('restart');

restartBtn.addEventListener('click', () => {
  location.reload(); // recarga la página
});
