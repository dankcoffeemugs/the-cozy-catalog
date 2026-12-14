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


const gamegrid = document.getElementById("game-grid");
const checkboxes = document.querySelectorAll(".filter-box");

function formatStars(rating) {
  return "★".repeat(rating);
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

  const selectedPlatforms = Array.from(
    document.querySelectorAll('input[data-filter="platform"]:checked')).map((cb) => cb.value);
  
  const selectedRatings = Array.from(
    document.querySelectorAll('input[data-filter="rating"]:checked')).map((cb) => Number(cb.value));

  const filteredGames = games.filter((game) => {
    const matchesGenre =
      selectedGenres.length === 0 || game.genre.some((g) => selectedGenres.includes(g));

    const matchesPlatform =
      selectedPlatforms.length === 0 || game.platforms.some((plat) => selectedPlatforms.includes(plat));

    const matchesRating =
      selectedRatings.length === 0 ||
      selectedRatings.includes(game.rating);

    return matchesGenre && matchesPlatform && matchesRating;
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
      <p class="game-meta"><strong>Platforms:</strong> ${game.platforms.join(", ")}</p>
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