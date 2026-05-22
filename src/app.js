const express = require("express");
const app = express()
const authRoutes = require('../src/routes/authRoutes')
const cartRoutes = require('./routes/cartRoutes')
const productRoutes =  require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');


app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/cart',cartRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes)


app.get('/', (req,res)=>{
    res.send(
        "API IS RUNNING"
    )
});

module.exports = app;