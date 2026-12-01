// Books on a shelf, heights in inches. The librarian makes ONE
// left-to-right pass, swapping any neighbors that are out of order.
let bookHeights: number[] = [12, 8, 14, 9];
let bubbled: boolean;
for(let i = 0; i < bookHeights.length - 1; i++){
    bubbled = false;
    for (let shelfSpot = 0; shelfSpot < bookHeights.length - 1; shelfSpot++) {
      if (bookHeights[shelfSpot] > bookHeights[shelfSpot + 1]) {
        let tallerBook = bookHeights[shelfSpot];
        bookHeights[shelfSpot] = bookHeights[shelfSpot + 1];
        bookHeights[shelfSpot + 1] = tallerBook;
        bubbled = true;
      }
    }
    if (!bubbled) break
}
console.log(bookHeights);
