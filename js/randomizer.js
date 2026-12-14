const games = [
  {
    name: "Cat Mail Co",
    image: "images/gamepic/cat-mail-co.jpg",
    url: "reviews/videogames/cat-mail-co.html",
    genre: ["Cute", "Simulation", "Coop", "Puzzle"],
    platforms: ["PC"],
    rating: 4
  },
  {
    name: "House Flipper",
    image: "images/gamepic/house-flipper.jpg",
    url: "reviews/videogames/house-flipper.html",
    genre: ["Simulation"],
    platforms: ["PC", "PS5", "Xbox", "Mobile", "Switch"],
    rating: 4
  },
  {
    name: "It Takes Two",
    image: "images/gamepic/it-takes-two.jpg",
    url: "reviews/videogames/it-takes-two.html",
    genre: ["Coop", "Adventure", "Puzzle"],
    platforms: ["PC", "PS5", "Xbox", "Switch"],
    rating: 5
  },
  {
    name: "Minecraft Dungeons",
    image: "images/gamepic/minecraft-dungeons.jpg",
    url: "reviews/videogames/minecraft-dungeons.html",
    genre: ["Adventure", "Coop"],
    platforms: ["PC", "PS5", "Switch", "Xbox"],
    rating: 5
  },
  {
    name: "Organized Inside",
    image: "images/gamepic/organized-inside.jpg",
    url: "reviews/videogames/organized-inside.html",
    genre: ["Cute", "Puzzle"],
    platforms: ["PC"],
    rating: 4
  }
];

const genreOptionsContainer = document.getElementById("genre-options");
const platformOptionsContainer = document.getElementById("platform-options");
const selectAllGenresCb = document.getElementById("select-all-genres");
const selectAllPlatformsCb = document.getElementById("select-all-platforms");
const clearFiltersBtn = document.getElementById("clear-filters-btn");
const pickGameBtn = document.getElementById("pick-game-btn");
const resultArea = document.getElementById("result-area");

function getUniqueValues(list, key) {
  const seen = new Set();
  list.forEach((item) => {
    item[key].forEach((val) => seen.add(val));
  });
  return Array.from(seen);
}

function renderCheckboxes(container, values, filterType) {
  container.innerHTML = "";
  values.forEach((value) => {
    const label = document.createElement("label");
    label.className = "filter-option";

    const input = document.createElement("input");
    input.type = "checkbox";
    input.className = "filter-checkbox";
    input.dataset.filterType = filterType;
    input.value = value;

    const span = document.createElement("span");
    span.textContent = value;

    label.appendChild(input);
    label.appendChild(span);
    container.appendChild(label);
  });
}

function syncSelectAll(selectAllCheckbox, itemSelector) {
  const boxes = Array.from(document.querySelectorAll(itemSelector));
  if (boxes.length === 0) return;
  selectAllCheckbox.checked = boxes.every((box) => box.checked);
}

function wireSelectAll(selectAllCheckbox, itemSelector) {
  selectAllCheckbox.addEventListener("change", () => {
    const boxes = document.querySelectorAll(itemSelector);
    boxes.forEach((box) => {
      box.checked = selectAllCheckbox.checked;
    });
  });

  document.addEventListener("change", (event) => {
    if (event.target.matches(itemSelector)) {
      syncSelectAll(selectAllCheckbox, itemSelector);
    }
  });
}

function getSelectedValues(filterType) {
  return Array.from(
    document.querySelectorAll(`.filter-checkbox[data-filter-type="${filterType}"]:checked`)
  ).map((cb) => cb.value);
}

function getMatchingGames() {
  const selectedGenres = getSelectedValues("genre");
  const selectedPlatforms = getSelectedValues("platform");

  return games.filter((game) => {
    const matchesGenre =
      selectedGenres.length === 0 ||
      game.genre.some((g) => selectedGenres.includes(g));

    const matchesPlatform =
      selectedPlatforms.length === 0 ||
      game.platforms.some((p) => selectedPlatforms.includes(p));

    return matchesGenre && matchesPlatform;
  });
}

function formatStars(rating) {
  return "★".repeat(rating);
}

function pickRandomGame() {
  const matching = getMatchingGames();

  if (matching.length === 0) {
    resultArea.innerHTML = `
      <p class="no-match-msg">Sorry, no games match these filters yet.</p>
    `;
    return;
  }

  const randomIndex = Math.floor(Math.random() * matching.length);
  const chosen = matching[randomIndex];

  resultArea.innerHTML = `
    <article class="picked-card">
      <a href="${chosen.url}" class="picked-img-link">
        <img src="${chosen.image}" alt="${chosen.name} cover art" class="picked-img">
      </a>
      <div class="picked-details">
        <a href="${chosen.url}" class="picked-title">${chosen.name}</a>
        <p class="picked-meta"><strong>Genre:</strong> ${chosen.genre.join(", ")}</p>
        <p class="picked-meta"><strong>Platforms:</strong> ${chosen.platforms.join(", ")}</p>
        <p class="picked-stars" aria-label="${chosen.rating} out of 5 stars">
          ${formatStars(chosen.rating)}
        </p>
      </div>
    </article>`;
}

clearFiltersBtn.addEventListener("click", () => {
  document.querySelectorAll(".filter-checkbox").forEach((cb) => {
    cb.checked = false;
  });
  selectAllGenresCb.checked = false;
  selectAllPlatformsCb.checked = false;
  resultArea.innerHTML = `<p class="result-placeholder">Your picked game will appear here.</p>`;
});

pickGameBtn.addEventListener("click", pickRandomGame);

const uniqueGenres = getUniqueValues(games, "genre");
const uniquePlatforms = getUniqueValues(games, "platforms");

renderCheckboxes(genreOptionsContainer, uniqueGenres, "genre");
renderCheckboxes(platformOptionsContainer, uniquePlatforms, "platform");
wireSelectAll(selectAllGenresCb, '.filter-checkbox[data-filter-type="genre"]');
wireSelectAll(selectAllPlatformsCb, '.filter-checkbox[data-filter-type="platform"]');