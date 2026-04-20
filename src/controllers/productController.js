let products = [
    { id: 1, name: "Product 1", price: 100 },
    { id: 2, name: "Product 2", price: 200 }
];

// 1. Get All Products
exports.getAllProducts = (req, res) => {
    res.json(products);
};

// 2. Get Single Product
exports.getSingleProduct = (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) return res.status(404).send("Product not found");
    res.json(product);
};

// 3. Create Product
exports.createProduct = (req, res) => {
    const newProduct = {
        id: products.length + 1,
        name: req.body.name,
        price: req.body.price
    };
    products.push(newProduct);
    res.status(201).json(newProduct);
};

// 4. Update Product
exports.updateProduct = (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) return res.status(404).send("Product not found");

    product.name = req.body.name || product.name;
    product.price = req.body.price || product.price;
    res.json(product);
};

// 5. Delete Product
exports.deleteProduct = (req, res) => {
    const index = products.findIndex(p => p.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).send("Product not found");

    const deletedProduct = products.splice(index, 1);
    res.json(deletedProduct);
};
