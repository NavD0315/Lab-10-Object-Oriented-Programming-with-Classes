class Store {
    constructor() {
        // Inventory stores all Product and PerishableProduct objects
        this.inventory = [];
    }

    // Adds a product to the inventory array
    addProduct(product) {
        this.inventory.push(product);
    }
}

export default Store;