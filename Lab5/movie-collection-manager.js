/**
 * Movie Collection Manager
 * Manages a personal movie collection with search capabilities.
 */

// Array to store movie objects
let movies = [];

/**
 * Adds a new movie to the collection.
 * @param {string} title - Movie title
 * @param {string} director - Director name
 * @param {string} genre - Movie genre
 * @param {number} year - Release year
 */
function addMovie(title, director, genre, year) {
  const movie = {
    title: title,
    director: director,
    genre: genre,
    year: year
  };
  
  movies.push(movie);
}

/**
 * Displays all movies in a readable format (using map and join to create a formatted string).
 */
function listMovies() {
  if (movies.length === 0) {
    console.log("No movies in collection.");
    return;
  }
  
  const formattedList = movies.map((movie, index) => {
    return `${index + 1}. "${movie.title}" (${movie.year})\n   Director: ${movie.director}\n   Genre: ${movie.genre}`;
  }).join("\n\n");
  
  console.log("=== Movie Collection ===");
  console.log(formattedList);
}

/**
 * Returns an array of movies by a given director (using filter and string methods for case-insensitive comparison).
 * @param {string} director - Director name to search for
 * @returns {Object[]} - Array of movie objects
 */
function searchByDirector(director) {
  const searchTerm = director.toLowerCase().trim();
  return movies.filter(movie => 
    movie.director.toLowerCase().trim() === searchTerm
  );
}

/**
 * Returns an array of movies of a given genre (case-insensitive).
 * @param {string} genre - Genre to search for
 * @returns {Object[]} - Array of movie objects
 */
function searchByGenre(genre) {
  const searchTerm = genre.toLowerCase().trim();
  return movies.filter(movie => 
    movie.genre.toLowerCase().trim() === searchTerm
  );
}

// --- Demo / Test ---
console.log("Movie Collection Manager");
console.log("=======================\n");

// Add sample movies
addMovie("The Shawshank Redemption", "Frank Darabont", "Drama", 1994);
addMovie("The Godfather", "Francis Ford Coppola", "Crime", 1972);
addMovie("Pulp Fiction", "Quentin Tarantino", "Crime", 1994);
addMovie("The Dark Knight", "Christopher Nolan", "Action", 2008);
addMovie("Inception", "Christopher Nolan", "Sci-Fi", 2010);
addMovie("Interstellar", "Christopher Nolan", "Sci-Fi", 2014);
addMovie("Forrest Gump", "Robert Zemeckis", "Drama", 1994);

// List all movies
listMovies();

// Search by director (case-insensitive)
console.log("\n=== Search by Director: Christopher Nolan ===");
const nolanMovies = searchByDirector("christopher nolan");
nolanMovies.forEach(movie => {
  console.log(`- ${movie.title} (${movie.year})`);
});

// Search by genre (case-insensitive)
console.log("\n=== Search by Genre: Crime ===");
const crimeMovies = searchByGenre("crime");
crimeMovies.forEach(movie => {
  console.log(`- ${movie.title} by ${movie.director} (${movie.year})`);
});

console.log("\n=== Search by Genre: Drama ===");
const dramaMovies = searchByGenre("DRAMA"); // Testing case-insensitive
dramaMovies.forEach(movie => {
  console.log(`- ${movie.title} by ${movie.director} (${movie.year})`);
});
