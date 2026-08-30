const cl = console.log;

const showHideMovieModalBtn = document.getElementById("showHideMovieModalBtn");
const backdrop = document.getElementById("backdrop");
const movieModal = document.getElementById("movieModal");
const movieModalCloseIcon = document.getElementById("movieModalCloseIcon");
const movieModalCloseBtn = document.getElementById("movieModalCloseBtn");
const movieContainer = document.getElementById("movieContainer");

// Database

let jsonArr = localStorage.getItem("movieArray");

let movieArray = jsonArr ? JSON.parse(jsonArr) : [];

// functions

// Rating

function setRating(rating) {
  if (rating > 7) {
    return "badge-success";
  } else if (rating > 5 && rating <= 7) {
    return "badge-warning";
  } else {
    return "badge-danger";
  }
}

// Read

function showOnUI(arr) {
  let result = "";

  arr.forEach((ele) => {
    result += `
                <div class="col-md-3 mb-3">
                <div class="card movieCard" id="${ele.id}">

                    <div class="card-header d-flex justify-content-between">
                        <h4 class="m-0">${ele.original_title}</h4>
                        <h5 class="m-0"><span class="badge ${setRating(ele.vote_average)}">${ele.vote_average}</span></h5>
                    </div>

                    <div class="card-body py-0">
                        <figure class="m-0">
                            <img src="https://image.tmdb.org/t/p/w500${
                              ele.poster_path || ele.backdrop_path
                            }" alt="${ele.original_title}">
                            <figcaption>
                                <h4 class="m-0">${ele.original_title}</h4>
                                <p>${ele.overview}</p>
                            </figcaption>
                        </figure>
                    </div>

                    <div class="card-footer d-flex justify-content-between">
                        <button class="btn btn-sm net-pri-btn">Edit</button>
                        <button class="btn btn-sm net-sec-btn">Remove</button>
                    </div>
                </div>
            </div>
        `;
  });

  movieContainer.innerHTML = result;
}

showOnUI(movieArray);

// Show Hide Movie Modal & backdrop
function showhideMovieModal() {
  backdrop.classList.toggle("active");
  movieModal.classList.toggle("active");
}

showHideMovieModalBtn.addEventListener("click", showhideMovieModal);
movieModalCloseIcon.addEventListener("click", showhideMovieModal);
movieModalCloseBtn.addEventListener("click", showhideMovieModal);
backdrop.addEventListener("click", showhideMovieModal);
