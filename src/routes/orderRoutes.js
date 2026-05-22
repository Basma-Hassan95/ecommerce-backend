const express = require('express');
const authMiddleware = require('../middleware/auth');
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const router = express.Router();

// place order (cart sy order create karo)

router.post('/place', authMiddleware, async(req,res)=>{
    try{
        const {address,paymentMethod} = req.body;

        //GET  user's cart

        const cart = await Cart.findOne({userId: req.userId});
        if(!cart || cart.items.length === 0){
            return res.status(400).json({msg:'Cart is empty'});
        }

        // calculate total

        let total = 0;
        const items = cart.items.map(item =>{
            total += item.price * item.quantity;
            return{
                productId: item.productId,
                name: item.name,
                price: item.price,
                image: item.image,
                quantity : item.quantity,
                selectedSize:item.selectedSize,
                
            };
        });

        //create Order

        const order = new Order({
            userId:req.userId,
            items,
            total,
            address,
            paymentMethod,
            status: 'Processing'
        });

        await order.save();

        //clear cart after order

        cart.items = [];
        await cart.save();

        res.status(201).json(order);
    }catch(error){
        res.status(500).json({error:error.message});
    }
});

//Get user's order history

router.get('/history', authMiddleware, async(req,res)=>{
    try{
        const orders = await Order.find({userId: req.userId}).sort({ createdAt:-1});
        res.json(orders);

    }catch(error){
        res.status(500).json({error: error.message})
    }
});

// Get single order by ID

router.get('/:id', authMiddleware, async(req,res)=>{
    try{
        const order = await Order.findOne({_id: req.params.id, userId:req.userId});
        if(!order) return res.status(404).json({msg: 'Order not found'});
        res.json(order);
        
    }catch(error){
        res.status(500).json({error:error.mesage})
    }
});

module.exports = router;

