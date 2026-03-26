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
}

export default Product;