type Book = {
  title: string;
  pages: number;
  finished: boolean;
};
let library: Book[] = [
  { title: "Dune", pages: 412, finished: true },
  { title: "Sapiens", pages: 443, finished: false },
  { title: "1984", pages: 328, finished: true },
  { title: "Hyperion", pages: 482, finished: false },
];
function countFinished(books: Book[]): number {
  let count = 0;
  for (let i = 0; i < books.length; i++) {
    if (books[i].finished) {
      count = count + 1;
    }
  }
  return count;
}
function totalPagesRead(books: Book[]): number {
  let total = 0;
  for (let i = 0; i < books.length; i++) {
    if (books[i].finished) {
      total = total + books[i].pages;
    }
  }
  return total;
}

function longestBook(books: Book[]): string {
    let book: Book = books[0];
    for (let i = 1; i < books.length; i++){
        if (books[i].pages > book.pages){
            book = books[i];
        }
    }
    return book.title;
}

console.log("Books finished: " + countFinished(library));
console.log("Pages read: " + totalPagesRead(library));
console.log("Longest book: " + longestBook(library));
