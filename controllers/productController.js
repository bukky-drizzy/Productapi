const productModel = require("../models/productModel");

const getAllProducts = (req, res) => {
    res.json(productModel.getProducts());
};

const getSingleProduct = (req, res) => {
    const id = parseInt(req.params.id);

    const product = productModel.getProductsByid(id);

    if (!product) {
        return res.status(404).json({message: 'Product Not Found'});
        
    }

    res.json(product);
};

const createProduct = (req, res) => {
    const {name, price, category} = req.body;

    const product = productModel.createProduct(name, price, category);

    res.status(201).json(product);
};

const updateproduct = (req, res) => {
    const id = parseInt(req.params.id);

    const updated = productModel.updateProduct(id, req.body);

    if (!updated) {
        return res.status(404).json({message: 'Product Not Found'});

    }

     res.json({
            message: 'Product updated',
            product: updated
        });
};

const deleteProduct = (req, res) => {
    const id = parseInt(req.params.id);

    const deleted = productModel.deleteProduct(id);

    if (!deleted) {
        return res.status(404).json({message: 'Product Not Found'});
    }

    res.json({message: 'Product Deleted'});
};

module.exports = {
    getAllProducts,
    getSingleProduct,
    createProduct,
    deleteProduct,
    updateproduct
};