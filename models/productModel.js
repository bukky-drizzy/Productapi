let products = [];
let currentid = 1;

const getProducts = () => products;

const getProductsByid = (id) => {
    return products.find(p => p.id === id);
};

const createProduct = (name, price, category) => {
    const product = {
        id: currentid++,
        name,
        price,
        category
    };

    products.push(product);
    return product;
};

const updateProduct = (id, data) => {
    const product = products.find(p => p.id === id);

    if (!product) return null;

    product.name = data.name || product.name;
    product.price = data.price || product.price;
    product.category = data.category || product.category;

    return product;
};

const deleteProduct = (id) => {
    const index = products.findIndex(p => p.id === id);

    if (index === -1) return null;

    return products.splice(index, 1);
};

module.exports = {
    getProducts,
    getProductsByid,
    createProduct,
    deleteProduct,
    updateProduct
};