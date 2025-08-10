const apiKey ="42df98dc";
const serchBtn = document.getElementById("serchBtn");
const movieInput = document.getElementById("movieInput");
const movieInfo = document.getElementById("movieInfo");
const errorMessage = document.getElementById("errorMessage");

searchBtn.addEventListener("click", fetchMovie);

function fetchMovie(){
      const title = movieInput.value.trim();

      if(!title){
        showError("Please enter a movie title.");
        return;

      }
  const url = `https://www.omdbapi.com/?t=${encodeURIComponent(title)}&apikey=${apiKey}`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      if (data.Response === "False") {
        showError("Movie not found. Please try another title.");
        return;
      }

      errorMessage.textContent = "";
      movieInfo.classList.remove("d-none");

      document.getElementById("movieTitle").textContent = data.Title;
      document.getElementById("movieYear").textContent = `Released: ${data.Year}`;
      document.getElementById("moviePlot").textContent = data.Plot;
      document.getElementById("moviePoster").src = data.Poster !== "N/A" ? data.Poster : "https://via.placeholder.com/400x600?text=No+Image";
    })
    .catch(error => {
      showError("Error fetching movie data. Try again later.");
      console.error("Error fetching movie:", error);
    });
}

function showError(message) {
  movieInfo.classList.add("d-none");
  errorMessage.textContent = message;
}