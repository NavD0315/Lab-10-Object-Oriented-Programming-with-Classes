import Product from "./product.js";

// Create a sample product
const product1 = new Product("Apple", 2.50, 50);

// Print product details
console.log(product1.toString());

// Print total value
console.log("Total Value:", product1.getTotalValue());