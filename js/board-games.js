const games = [
  {
    name: "Pictionary",
    image: "images/boardpic/pictionary.jpg",
    url: "reviews/boardgames/pictionary.html",
    genre: ["Strategy", "Party", "Coop"],
    players: ["4", "5", "6", "7", "8+"],
    rating: 5
  },
  {
    name: "Poetry for Neanderthal's",
    image: "images/boardpic/poetry-for-neanderthals.jpg",
    url: "reviews/boardgames/poetry-for-neanderthals.html",
    genre: ["Party", "Coop", "Card"],
    players: ["2", "4", "6", "8+"],
    rating: 4
  },
  {
    name: "Ransom Notes",
    image: "images/boardpic/ransom-notes.jpg",
    url: "reviews/boardgames/ransom-notes.html",
    genre: ["Party", "Coop", "Card"],
    players: ["3", "4", "5", "6", "7", "8+"],
    rating: 4
  },
];


const gamegrid = document.getElementById("game-grid");
const checkboxes = document.querySelectorAll(".filter-box");

function formatStars(rating) {
  return "★".repeat(rating);
}

function formatPlayers(players) {
  if (!Array.isArray(players) || players.length === 0) return "";
  if (players.length === 1) return players[0];

  const first = players[0];
  const last = players[players.length - 1];
  return `${first}-${last}`;
}

function toggleDropdown(menuId) {
  const menuOpen = document.getElementById(menuId);
  document.querySelectorAll(".dropdown-menu").forEach((menu) => {
    if (menu.id !== menuId) {
      menu.classList.remove("open");
    }
  });
  menuOpen.classList.toggle("open");
}

document.addEventListener("click", (event) => {
  if (!event.target.closest(".dropdown")) {
    document.querySelectorAll(".dropdown-menu").forEach((menu) =>{
      menu.classList.remove("open");
    });
  }
});

function showGames() {
  const selectedGenres = Array.from(
    document.querySelectorAll('input[data-filter="genre"]:checked')).map((cb) => cb.value);

  const selectedPlayers = Array.from(
    document.querySelectorAll('input[data-filter="players"]:checked')).map((cb) => cb.value);
  
  const selectedRatings = Array.from(
    document.querySelectorAll('input[data-filter="rating"]:checked')).map((cb) => Number(cb.value));

  const filteredGames = games.filter((game) => {
    const matchesGenre =
      selectedGenres.length === 0 || game.genre.some((g) => selectedGenres.includes(g));

    const matchesPlayers =
      selectedPlayers.length === 0 || game.players.some((plat) => selectedPlayers.includes(plat));

    const matchesRating =
      selectedRatings.length === 0 ||
      selectedRatings.includes(game.rating);

    return matchesGenre && matchesPlayers && matchesRating;
  });

  gamegrid.innerHTML = "";

  if (filteredGames.length === 0) {
    gamegrid.innerHTML = "<p>No matches. Check back later for more reviews!</p>";
    return;
  }

  filteredGames.forEach((game) => {
    const pic = document.createElement("article");
    pic.className = "game-pic";

    pic.innerHTML = `
      <a href="${game.url}">
        <img src="${game.image}" alt="${game.name} cover art">
      </a>
      <a href="${game.url}" class="game-title">${game.name}</a>
      <p class="game-meta"><strong>Genre:</strong> ${game.genre.join(", ")}</p>
      <p class="game-meta"><strong>Number of Players:</strong> ${formatPlayers(game.players)}</p>
      <div class="game-stars" aria-label="${game.rating} out of 5 stars">
        ${formatStars(game.rating)}
      </div>
    `;

    gamegrid.appendChild(pic);
  });
}

checkboxes.forEach((checkbox) => {
  checkbox.addEventListener("change", showGames);
});

showGames();