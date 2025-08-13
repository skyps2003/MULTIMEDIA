
// === main.js (Pantalla de carga) ===
window.addEventListener("load", () => {
  const startBtn = document.getElementById("start-btn");
  const dog = document.getElementById("dog");
  const progressBar = document.getElementById("progress-bar");
  const progressText = document.getElementById("progress-text");

  let progress = 0;
  const interval = setInterval(() => {
    progress += 2; 
    if (progress > 100) progress = 100;

    progressBar.style.width = progress + "%";
    progressText.textContent = progress + "%";

    const trackWidth = document.querySelector(".race-track").offsetWidth;
    const dogMaxLeft = trackWidth - dog.offsetWidth - 80;
    dog.style.left = (progress / 100) * dogMaxLeft + "px";

    if (progress === 100) {
      clearInterval(interval);
      startBtn.classList.remove("hidden");
    }
  }, 100);

  startBtn.addEventListener("click", () => {
    window.location.href = "principal.html";
  });
});
const bubbles = document.getElementById('bubbles');
    for(let i=0; i<18; i++) {
      const b = document.createElement('div');
      b.className = 'bubble';
      b.style.left = Math.random()*100 + 'vw';
      b.style.width = b.style.height = (Math.random()*40+30) + 'px';
      b.style.animationDuration = (Math.random()*4+6) + 's';
      b.style.opacity = Math.random()*0.4+0.3;
      b.style.animationDelay = (Math.random()*8) + 's';
      bubbles.appendChild(b);
    }
function irAlJuego() {
  window.location.href = "juego.html"; 
}

function irAMultimedia() {
  window.location.href = "multimedia.html"; 
}
function irmp3() {
  window.location.href = "mp3.html"; 
}

function irmp4() {
  window.location.href = "mp4.html"; 
}
