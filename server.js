const express = require('express');

const app = express();

const productRoutes = require('./routes/productRoutes');

app.use(express.json());

app.use('/api', productRoutes);

app.get('/', (req, res) => {
    res.send('WELCOME TO MY PRODUCTAPI');
});

app.listen(7012, () => {
    console.log("server running on port 7012");
});