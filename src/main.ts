import "./style.css";

interface Pikachu {
  name: string;
  power: string;
  image: string;
  effect: string;
}

const pikachus: Pikachu[] = [
  {
    name: "Pikachu Éclair",
    power: "Éclair",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png",
    effect: "⚡⚡⚡ ÉCLAIR ! ⚡⚡⚡",
  },
  {
    name: "Pikachu Tonnerre",
    power: "Tonnerre",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png",
    effect: "🌩️ TONNERRE !!! 🌩️",
  },
  {
    name: "Pikachu Électacle",
    power: "Électacle",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png",
    effect: "⚡💥 ÉLECTACLE ! 💥⚡",
  },
  {
    name: "Pikachu Queue de Fer",
    power: "Queue de Fer",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png",
    effect: "💫 QUEUE DE FER ! 💫",
  },
  {
    name: "Pikachu Vive-Attaque",
    power: "Vive-Attaque",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png",
    effect: "💨 VIVE-ATTAQUE ! 💨",
  },
  {
    name: "Pikachu Charge",
    power: "Charge",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png",
    effect: "⚡ CHARGE ! ⚡",
  },
  {
    name: "Pikachu Cage-Éclair",
    power: "Cage-Éclair",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png",
    effect: "⚡🔒 CAGE-ÉCLAIR ! 🔒⚡",
  },
  {
    name: "Pikachu Boule Élek",
    power: "Boule Élek",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png",
    effect: "🟡⚡ BOULE ÉLEK ! ⚡🟡",
  },
  {
    name: "Pikachu Fatal-Foudre",
    power: "Fatal-Foudre",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png",
    effect: "🌩️⚡ FATAL-FOUDRE !!! ⚡🌩️",
  },
];

const app = document.querySelector<HTMLDivElement>("#app")!;

app.innerHTML = `
  <header>
    <h1>⚡ PIKACHU WORLD ⚡</h1>
    <p>Choisis ton Pikachu et découvre son pouvoir !</p>
  </header>

  <main>
    <section class="pokemon-grid">
      ${pikachus
        .map(
          (pikachu, index) => `
            <div class="pokemon-card" data-index="${index}">
              <span class="number">#${index + 1}</span>

              <img
                src="${pikachu.image}"
                alt="${pikachu.name}"
              />

              <h2>${pikachu.name}</h2>

              <p>⚡ ${pikachu.power}</p>

              <button>UTILISER LE POUVOIR</button>
            </div>
          `,
        )
        .join("")}
    </section>

    <div id="power-effect" class="power-effect">
      <div id="power-text"></div>
    </div>
  </main>
`;

const cards =
  document.querySelectorAll<HTMLDivElement>(".pokemon-card");

const powerEffect =
  document.querySelector<HTMLDivElement>("#power-effect")!;

const powerText =
  document.querySelector<HTMLDivElement>("#power-text")!;

cards.forEach((card) => {
  card.addEventListener("click", () => {
    const index = Number(card.dataset.index);
    const pikachu = pikachus[index];

    powerText.textContent = pikachu.effect;

    powerEffect.classList.remove("show");

    // Permet de relancer l'animation
    void powerEffect.offsetWidth;

    powerEffect.classList.add("show");

    card.classList.remove("attack");

    void card.offsetWidth;

    card.classList.add("attack");

    setTimeout(() => {
      powerEffect.classList.remove("show");
      card.classList.remove("attack");
    }, 1800);
  });
});