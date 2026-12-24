// Fondo decorativo: corazones rojos, celestes y copitos suaves
const decorLayer = document.getElementById("decorLayer");
const totalHearts = 28;
const totalFlakes = 18;

const heartColors = [
  "#e11d48", // rojo romántico
  "#f43f5e", // coral/rojo suave
  "#38bdf8", // celeste
  "#0ea5e9"  // celeste intenso
];

function createHeartSvg(color) {
  return `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="${color}" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
    </svg>
  `;
}

if (decorLayer) {
  for (let i = 0; i < totalHearts; i++) {
    const heart = document.createElement("span");
    heart.className = "decor-heart";
    const size = 16 + Math.random() * 22;
    const color = heartColors[i % heartColors.length];
    heart.innerHTML = createHeartSvg(color);
    heart.style.width = `${size}px`;
    heart.style.height = `${size}px`;
    heart.style.left = `${Math.random() * 100}vw`;
    heart.style.opacity = (0.22 + Math.random() * 0.36).toFixed(2);
    heart.style.animationDuration = `${11 + Math.random() * 13}s`;
    heart.style.animationDelay = `${-Math.random() * 18}s`;
    decorLayer.appendChild(heart);
  }

  for (let i = 0; i < totalFlakes; i++) {
    const flake = document.createElement("span");
    flake.className = "decor-flake";
    const size = 4 + Math.random() * 6;
    flake.style.width = `${size}px`;
    flake.style.height = `${size}px`;
    flake.style.left = `${Math.random() * 100}vw`;
    flake.style.opacity = (0.35 + Math.random() * 0.5).toFixed(2);
    flake.style.animationDuration = `${8 + Math.random() * 10}s`;
    flake.style.animationDelay = `${-Math.random() * 10}s`;
    decorLayer.appendChild(flake);
  }
}

// Aparición suave al hacer scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Revelar / ocultar tarjetas de recuerdos
const flipCards = document.querySelectorAll(".flip-card");
const revealAllBtn = document.getElementById("revealAllBtn");
const hideAllBtn = document.getElementById("hideAllBtn");

flipCards.forEach((card) => {
  card.addEventListener("click", () => {
    const revealed = card.classList.toggle("is-revealed");
    card.setAttribute("aria-pressed", String(revealed));
  });
});

revealAllBtn?.addEventListener("click", () => {
  flipCards.forEach((card) => {
    card.classList.add("is-revealed");
    card.setAttribute("aria-pressed", "true");
  });
});

hideAllBtn?.addEventListener("click", () => {
  flipCards.forEach((card) => {
    card.classList.remove("is-revealed");
    card.setAttribute("aria-pressed", "false");
  });
});