const express = require('express');
const product = require('../models/Product');
const Product = require('../models/Product');
const router = express.Router();

//GET ALL PRODUCTS

router.get('/', async(req,res)=>{

    try{
        const products = await Product.find();
        res.json(products);
    }catch(error){
        res.status(500).json({error:error.message})
    }
});

//GET single product by ID;

router.get('/:id', async(req,res)=>{

    try{
        const product = await Product.findById(req.params.id);
        if(!product) return res.status(404).json({msg:'Product not found'});
        res.json(product);
    }catch(error){
        res.status(500).json({error:error.message})
    }
});

//POSY add new product(optional - admin ky lye, abhi test ky lye)

router.post('/', async(req,res)=>{
    try{
        const product = new Product(req.body);
        await product.save();
        res.status(201).json(product);
    } catch(error){
        res.status(500).json({error: error.message})
    }
});

module.exports =  router;