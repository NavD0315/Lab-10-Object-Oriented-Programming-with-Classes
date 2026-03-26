import Product from "./product.js";
import PerishableProduct from "./perishableProduct.js";
import Store from "./store.js";

// Create a sample product
const product1 = new Product("Apple", 2.50, 50);
const rice = new Product("Rice", 8.99, 10);
const eggs = new Product("Eggs", 5.49, 12);

// Print product details
console.log(product1.toString());

// Print total value
console.log("Total Value:", product1.getTotalValue());

// Create perishable products
const milk = new PerishableProduct("Milk", 4.99, 20, "2026-04-01");
const bread = new PerishableProduct("Bread", 3.49, 15, "2026-03-30");

// Print their details
console.log(milk.toString());
console.log(bread.toString());

// Put all products into an array
const products = [product1, rice, eggs, milk, bread];

// Apply 15% discount
Product.applyDiscount(products, 0.15);

// Print updated products
console.log("After discount:");
for (let product of products) {
    console.log(product.toString());
}

// Create a store object
const store = new Store();

// Add products to the store inventory
store.addProduct(product1);
store.addProduct(rice);
store.addProduct(eggs);
store.addProduct(milk);
store.addProduct(bread);

// Print total inventory value
console.log("Total Inventory Value:", store.getInventoryValue());

// Search for a product by name
const foundProduct = store.findProductByName("Milk");

if (foundProduct) {
    console.log("Found Product:", foundProduct.toString());
} else {
    console.log("Product not found.");
}