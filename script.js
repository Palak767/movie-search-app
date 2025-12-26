// --- Configuration ---
const API_KEY = 'd87766f2'; 
const API_URL = `https://www.omdbapi.com/?apikey=${API_KEY}&s=`; // &s= is for search by title

// --- DOM Elements ---
const searchInput = document.getElementById('search-input');
const searchButton = document.getElementById('search-button');
const movieResultsDiv = document.getElementById('movie-results');

// --- Helper Functions ---

// 1. Function to create the HTML for a single movie card
function createMovieCard(movie) {
    const posterUrl = movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/250x350?text=No+Poster';
    
    // Create the movie card HTML string
    return `
        <div class="movie-card">
            <img src="${posterUrl}" alt="${movie.Title} Poster">
            <div class="movie-card-info">
                <h3>${movie.Title}</h3>
                <p>Year: ${movie.Year}</p>
                <p>Type: ${movie.Type}</p>
            </div>
        </div>
    `;
}

// 2. Function to display the search results
function displayMovies(movies) {
    movieResultsDiv.innerHTML = ''; // Clear previous results

    if (movies && movies.length > 0) {
        const movieCardsHtml = movies.map(createMovieCard).join('');
        movieResultsDiv.innerHTML = movieCardsHtml;
    } else {
        movieResultsDiv.innerHTML = '<p class="initial-message">No movies found. Try a different search term!</p>';
    }
}

// 3. The main function to fetch data from OMDb
async function searchMovies(searchTerm) {
    if (!searchTerm) return;

    movieResultsDiv.innerHTML = '<p class="initial-message">Loading...</p>'; // Show loading message

    try {
        const response = await fetch(API_URL + searchTerm);
        const data = await response.json();

        // Check if the API returned an error or no results
        if (data.Response === 'True') {
            displayMovies(data.Search); // data.Search is the array of movies
        } else {
            // data.Error contains the error message
            movieResultsDiv.innerHTML = `<p class="initial-message">Error: ${data.Error || 'Could not fetch data.'}</p>`;
        }
    } catch (error) {
        console.error('Fetch error:', error);
        movieResultsDiv.innerHTML = '<p class="initial-message">Something went wrong while fetching movies. Check your network or API key.</p>';
    }
}

// --- Event Listeners ---

// 1. Search button click handler
searchButton.addEventListener('click', () => {
    const searchTerm = searchInput.value.trim();
    searchMovies(searchTerm);
});

// 2. Enter key press handler in the input field
searchInput.addEventListener('keypress', (event) => {
    // Check if the key pressed is the 'Enter' key
    if (event.key === 'Enter') {
        const searchTerm = searchInput.value.trim();
        searchMovies(searchTerm);
    }
});