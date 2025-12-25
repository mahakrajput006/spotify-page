// Sticky navbar shadow effect
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar');
  nav.style.boxShadow =
    window.scrollY > 10 ? "0 4px 16px 0 rgba(0,0,0,0.15)" : "0 4px 16px 0 rgba(0,0,0,0.05)";
});

// Play button toggle in hero section
const playBtn = document.getElementById('playBtn');
const playPauseBtn = document.getElementById('playPauseBtn');

let isPlaying = false;

playBtn.addEventListener('click', () => {
  alert("Music Playing... (Demo Only 🎵)");
});

// Toggle play/pause in footer
playPauseBtn.addEventListener('click', () => {
  if (isPlaying) {
    playPauseBtn.textContent = "▶";
  } else {
    playPauseBtn.textContent = "⏸";
  }
  isPlaying = !isPlaying;
});

// Optional: Card ripple click animation
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('click', function(e) {
    const circle = document.createElement('span');
    circle.classList.add('ripple');
    circle.style.left = e.offsetX + 'px';
    circle.style.top = e.offsetY + 'px';
    this.appendChild(circle);
    setTimeout(() => circle.remove(), 400);
  });
});

// Add this to your CSS for ripple:
`
.ripple {
  position: absolute;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: rgba(29,185,84,0.15);
  pointer-events: none;
  transform: translate(-50%, -50%) scale(0.6);
  animation: ripple-effect 0.4s ease;
}

@keyframes ripple-effect {
  to { transform: translate(-50%, -50%) scale(1.5); opacity: 0;}
}
`