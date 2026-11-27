// Write your code here
function MoviePt(title, director, genre, releaseYear, rating){
    this.title = title;
    this.director = director;
    this.genre = genre;
    this.releaseYear = releaseYear;
    this.rating = rating;
}

MoviePt.prototype.getOverview =   function() {
      return `${this.title}, a ${this.genre} film directed by ${this.director} was released in ${this.releaseYear}
            It received a rating of ${this.rating}`;
}

class Movie {
  constructor (title, director, genre, releaseYear, rating){
    this.title = title;
    this.director = director;
    this.genre = genre;
    this.releaseYear = releaseYear;
    this.rating = rating;
  }

  getOverview(){
    return `${this.title}, a ${this.genre} film directed by ${this.director} was released in ${this.releaseYear}
            It received a rating of ${this.rating}`;
  }
  get overview(){
    return this.getOverview();
  }
}

// Create movie objects to test the prototype
const movie1 = new Movie(
    "The Dark Knight",
    "Christopher Nolan",
    "Action",
    2008,
    "9.0/10"
);

const movie2 = new Movie(
    "Inception",
    "Christopher Nolan",
    "Sci-Fi",
    2010,
    "8.8/10"
);

const movie3 = new Movie(
    "Interstellar",
    "Christopher Nolan",
    "Adventure",
    2014,
    "8.7/10"
);

// Display movie overviews
console.log(movie1.overview);
console.log(movie2.overview);
console.log(movie3.overview);