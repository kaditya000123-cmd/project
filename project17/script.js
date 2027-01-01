const API_KEY = "YOUR_API_KEY";

let searchForm = document.getElementById("searchForm");
let movieInput = document.getElementById("movieInput");
let searchBtn = document.getElementById("searchBtn");
let movieResults = document.getElementById("movieResults");
let message = document.getElementById("message");

// Form submit hone par movies search karo
searchForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  let movieName = movieInput.value.trim();

  if (movieName === "") {
    message.innerText = "Please enter a movie name.";
    return;
  }

  movieResults.innerHTML = "";
  message.innerText = "Searching for movies...";
  searchBtn.disabled = true;

  try {
    let searchUrl =
      "https://www.omdbapi.com/?apikey=" +
      API_KEY +
      "&s=" +
      encodeURIComponent(movieName);

    let response = await fetch(searchUrl);
    let data = await response.json();

    if (data.Response === "False") {
      throw new Error(data.Error);
    }

    // Har movie ki extra details bhi lao
    let detailedMovies = await Promise.all(
      data.Search.map(async function (movie) {
        let detailsUrl =
          "https://www.omdbapi.com/?apikey=" +
          API_KEY +
          "&i=" +
          movie.imdbID +
          "&plot=short";

        let detailsResponse = await fetch(detailsUrl);
        return await detailsResponse.json();
      }),
    );

    displayMovies(detailedMovies);
    message.innerText = "Found " + detailedMovies.length + " movie results.";
  } catch (error) {
    message.innerText =
      error.message === "Movie not found!"
        ? "No movies found. Try another name."
        : "Something went wrong. Check your API key and internet.";
  } finally {
    searchBtn.disabled = false;
  }
});

// Movies ko screen par show karo
function displayMovies(movies) {
  movieResults.innerHTML = "";

  movies.forEach(function (movie) {
    let card = document.createElement("article");
    card.className = "movie-card";

    let poster = document.createElement("img");
    poster.alt = movie.Title + " poster";
    poster.loading = "lazy";

    if (movie.Poster && movie.Poster !== "N/A") {
      poster.src = movie.Poster;
    } else {
      poster.alt = "Poster unavailable for " + movie.Title;
    }

    let info = document.createElement("div");
    info.className = "movie-info";

    let title = document.createElement("h2");
    title.innerText = movie.Title;

    let year = document.createElement("p");
    year.className = "year";
    year.innerText = "Year: " + movie.Year;

    let rating = document.createElement("p");
    rating.innerText =
      "IMDb Rating: " +
      (movie.imdbRating && movie.imdbRating !== "N/A"
        ? movie.imdbRating + "/10"
        : "Not available");

    let plot = document.createElement("p");
    plot.innerText =
      movie.Plot && movie.Plot !== "N/A"
        ? movie.Plot
        : "Description not available.";

    info.appendChild(title);
    info.appendChild(year);
    info.appendChild(rating);
    info.appendChild(plot);

    card.appendChild(poster);
    card.appendChild(info);

    movieResults.appendChild(card);
  });
}
