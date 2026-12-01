type Item = {
  name: string;
  price: number;
  qty: number;
};
let cart: Item[] = [
  { name: "coffee", price: 12, qty: 2 },
  { name: "mug", price: 6, qty: 1 },
  { name: "filter", price: 5, qty: 4 },
];
function subtotal(items: Item[]): number {
  let sum = 0;
  for (let i = 0; i < items.length; i++) {
    sum = sum + items[i].price * items[i].qty;
  }
  return sum;
}
function itemCount(items: Item[]): number {
  let n = 0;
  for (let i = 0; i < items.length; i++) {
    n = n + items[i].qty;
  }
  return n;
}
let initialSubtotal: number = subtotal(cart);
console.log("Items in cart: " + itemCount(cart));
console.log("Subtotal: $" + initialSubtotal);
console.log("Final total: $" + (initialSubtotal > 40 ? initialSubtotal * 0.9 : initialSubtotal));
