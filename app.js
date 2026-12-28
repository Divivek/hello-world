// Each greeting: language, text for a given name, default name, background, lang code.
const greetings = [
  { language: "English", say: (n) => `Hello, ${n}!`, world: "World", color: "#ffd84d", code: "en" },
  { language: "Spanish", say: (n) => `¡Hola, ${n}!`, world: "Mundo", color: "#ff9d76", code: "es" },
  { language: "Hindi", say: (n) => `नमस्ते, ${n}!`, world: "दुनिया", color: "#8fe3b0", code: "hi" },
  { language: "French", say: (n) => `Bonjour, ${n} !`, world: "le monde", color: "#9fc9ff", code: "fr" },
  { language: "Japanese", say: (n) => `こんにちは、${n}！`, world: "世界", color: "#ffb3cf", code: "ja" },
  { language: "Swahili", say: (n) => `Habari, ${n}!`, world: "Dunia", color: "#c8e86b", code: "sw" },
  { language: "German", say: (n) => `Hallo, ${n}!`, world: "Welt", color: "#d3b8ff", code: "de" },
  { language: "Portuguese", say: (n) => `Olá, ${n}!`, world: "Mundo", color: "#7fe0dc", code: "pt" },
];

const wave = document.getElementById("wave");
const greeting = document.getElementById("greeting");
const language = document.getElementById("language");
const nameInput = document.getElementById("name");
const count = document.getElementById("count");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let current = 0;
let waves = 0;

function render() {
  const g = greetings[current];
  greeting.textContent = g.say(nameInput.value.trim() || g.world);
  greeting.lang = g.code;
  language.textContent = g.language;
  nameInput.placeholder = g.world;
  document.body.style.setProperty("--bg", g.color);
}

function throwConfetti() {
  if (reducedMotion.matches) return;
  const box = wave.getBoundingClientRect();
  const emoji = ["🎉", "✨", "🌍", "💛", "🎈"];
  for (let i = 0; i < 18; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.setAttribute("aria-hidden", "true");
    piece.textContent = emoji[i % emoji.length];
    piece.style.left = `${box.left + box.width / 2}px`;
    piece.style.top = `${box.top + box.height / 2}px`;
    document.body.append(piece);

    const x = (Math.random() - 0.5) * 600;
    const y = -100 - Math.random() * 250;
    piece.animate(
      [
        { transform: "translate(-50%, -50%)", opacity: 1 },
        { transform: `translate(${x}px, ${y}px) rotate(${x}deg)`, opacity: 1, offset: 0.5 },
        { transform: `translate(${x * 1.3}px, ${y + 500}px) rotate(${x * 2}deg)`, opacity: 0 },
      ],
      { duration: 1400 + Math.random() * 600, easing: "ease-out" }
    ).onfinish = () => piece.remove();
  }
}

wave.addEventListener("click", () => {
  current = (current + 1) % greetings.length;
  waves += 1;
  count.textContent = `You've waved ${waves} ${waves === 1 ? "time" : "times"}.`;
  render();
  throwConfetti();

  // Restart the animation even on rapid taps.
  wave.classList.remove("waving");
  void wave.offsetWidth;
  wave.classList.add("waving");
});

nameInput.addEventListener("input", render);
render();
