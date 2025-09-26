const movieList = document.querySelector(".movie-container ul");
const form = document.getElementById("myForm");
const filterSelect = document.getElementById("filter");
const saveToJson = document.getElementById("saveFormToJson");

let movies = [];

function renderMovies(filter = "all") {
    movieList.innerHTML = "";

    const filtered = filter === "all"
        ? movies
        : movies.filter(m => m.genre.toLowerCase() === filter.toLowerCase());

    filtered.forEach(movie => {
        const li = document.createElement("li");
        li.textContent = `${movie.name} (${movie.year}) - ${movie.director} [${movie.genre}]`;
        movieList.appendChild(li);
    });
}

function updateGenres() {
    const genres = [...new Set(movies.map(m => m.genre))];
    filterSelect.innerHTML = `<option value="all">All</option>`;
    genres.forEach(g => {
        const option = document.createElement("option");
        option.value = g;
        option.textContent = g;
        filterSelect.appendChild(option);
    });
}

async function loadMovies() {
    try {
        const response = await fetch("movie.json");
        if (!response.ok) {
            throw new Error(`Error status: ${response.status}`);
        }
        const data = await response.json();
        movies = data.movies;
        renderMovies();
        updateGenres();
    } catch (error) {
        console.log("Error loading movies:", error);
    }
}
loadMovies();

form.addEventListener("submit", e => {
    e.preventDefault();

    const name = document.getElementById("movieInput").value.trim();
    const director = document.getElementById("directorInput").value.trim();
    const genre = document.getElementById("genreInput").value.trim();
    const year = document.getElementById("yearInput").value.trim();

    if (!name || !director || !genre || !year) return;

    const newMovie = { name, director, genre, year };
    movies.push(newMovie);

    renderMovies(filterSelect.value);
    updateGenres();

    form.reset();
});

filterSelect.addEventListener("change", () => {
    renderMovies(filterSelect.value);
});
