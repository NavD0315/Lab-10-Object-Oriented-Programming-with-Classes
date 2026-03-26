class Store {
    constructor() {
        // Inventory stores all Product and PerishableProduct objects
        this.inventory = [];
    }

    // Adds a product to the inventory array
    addProduct(product) {
        this.inventory.push(product);
    }

    // Returns the total value of all products in the inventory
    getInventoryValue() {
        let total = 0;

        for (let product of this.inventory) {
            total += product.getTotalValue();
        }

        return total;
    }

    // Finds a product by name and returns it, or null if not found
    findProductByName(name) {
        for (let product of this.inventory) {
            if (product.name === name) {
                return product;
            }
        }
        return null;
    }
}

export default Store;