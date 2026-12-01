// The laptop and phone prices got entered into the wrong products.
// Swap them back.
let laptopPrice: number = 650;
let phonePrice: number = 1200;
let tabletPrice: number = 300;
let temporaryHolder: number = laptopPrice;
laptopPrice = tabletPrice;
tabletPrice = phonePrice;
phonePrice = temporaryHolder;
console.log("Laptop: $" + laptopPrice);
console.log("Phone: $" + phonePrice);
console.log("Tablet: $" + tabletPrice);
