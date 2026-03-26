class Product {
    constructor(name, price, quantity) {
        this.name = name;
        this.price = price;
        this.quantity = quantity;
    }

    // Returns the total value of this product in stock
    getTotalValue() {
        return this.price * this.quantity;
    }

    // Returns a string representation of the product
    toString() {
        return `Product: ${this.name}, Price: $${this.price.toFixed(2)}, Quantity: ${this.quantity}`;
    }

    // Applies a discount to all products in the array
    static applyDiscount(products, discount) {
        for (let product of products) {
            // Reduce the price by the given percentage
            product.price = product.price * (1 - discount);
        }
    }
}

export default Product;