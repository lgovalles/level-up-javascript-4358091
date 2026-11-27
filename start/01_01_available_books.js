// Write your code here
class Book {
  constructor(title, author, isbn, numCopias) {
    this.title = title;
    this.author = author;
    this.isbn = isbn;
    this.numCopias = numCopias;
  }
  get availavilty(){
    return this.getAvailavility();
  }
  getAvailavility() {
    if (this.numCopias === 0) {
      return ("Out of Stock")
    } else if (this.numCopias < 10) {
      return ("Low Stock")
    }
      return ("In Stock")
  }

  sell(numSold = 1) {
    (this.numCopias = this.numCopias - numSold);
    return this.numCopias;
  }

  restock(numCopias = 5 ){
    return (this.numCopias = this.numCopias + numCopias);
  }
}

const book = new Book(
  "Cien años de soledad",
  "Gabriel García Márquez",
  "123456",
  15
)
console.log(book.availavilty)
console.log(book.sell(2))