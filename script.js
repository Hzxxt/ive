const images = document.querySelectorAll('.carousel-images img');
let current = 0;
const song = new Audio('./assets/music.mp3');

document.querySelector('.btn-surprise').addEventListener('click', function() {
    document.querySelector('.surprise').style.display = 'none';
    song.loop = true;
    song.play();
})

function showImage(index) {
  images.forEach(img => img.classList.remove('active'));
  images[index].classList.add('active');
}

// Autoplay
setInterval(() => {
  current = (current + 1) % images.length;
  showImage(current);
}, 3000);

const dataInicio = new Date(2017, 7, 12, 0, 0, 0); // Exemplo: 21 de Junho de 2023 (mês 5 = Junho)

function atualizarContador() {
  const agora = new Date();
  const diferenca = agora - dataInicio; // diferença em milissegundos

  const segundosTotais = Math.floor(diferenca / 1000);
  const dias = Math.floor(segundosTotais / 86400);
  const horas = Math.floor((segundosTotais % 86400) / 3600);
  const minutos = Math.floor((segundosTotais % 3600) / 60);
  const segundos = segundosTotais % 60;

  document.getElementById('dias').textContent = dias;
  document.getElementById('horas').textContent = String(horas).padStart(2, '0');
  document.getElementById('minutos').textContent = String(minutos).padStart(2, '0');
  document.getElementById('segundos').textContent = String(segundos).padStart(2, '0');
}

// Atualiza a cada segundo
setInterval(atualizarContador, 1000);
atualizarContador(); // Atualiza imediatamente ao abrir a página