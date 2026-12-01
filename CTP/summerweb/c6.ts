let bookHeights: number[] = [12, 8, 14, 9];
for (let shelfSpot = 0; shelfSpot < bookHeights.length; shelfSpot++) {
    let shortest: number = shelfSpot;
    for (let i = shelfSpot; i < bookHeights.length; i++){
        if (bookHeights[i] < bookHeights[shortest]){
            shortest = i;
        }
    }

    let temp: number = bookHeights[shelfSpot];
    bookHeights[shelfSpot] = bookHeights[shortest];
    bookHeights[shortest] = temp;
  }
console.log(bookHeights);


