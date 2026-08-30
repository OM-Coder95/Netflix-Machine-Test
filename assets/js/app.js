const cl = console.log;

const showHideMovieModalBtn = document.getElementById("showHideMovieModalBtn");
const backdrop = document.getElementById("backdrop");
const movieModal = document.getElementById("movieModal");
const movieModalCloseIcon = document.getElementById("movieModalCloseIcon");
const movieModalCloseBtn = document.getElementById("movieModalCloseBtn");

// Database

let movieArray = movieArray1;

localStorage.setItem("movieArray", JSON.stringify(movieArray))


// functions

function showhideMovieModal() {
  backdrop.classList.toggle("active");
  movieModal.classList.toggle("active");
}






showHideMovieModalBtn.addEventListener("click", showhideMovieModal);
movieModalCloseIcon.addEventListener("click", showhideMovieModal);
movieModalCloseBtn.addEventListener("click", showhideMovieModal);
backdrop.addEventListener("click", showhideMovieModal);
