const express = require('express');
const authMiddleware = require('../middleware/auth');
const Cart = require('../models/Cart');
const router = express.Router();

// Get user's cart
router.get('/', authMiddleware, async (req, res) => {
    try {
        let cart = await Cart.findOne({ userId: req.userId });
        if (!cart) {
            return res.json({ userId: req.userId, items: [] }); // Fixed: item -> items
        }
        res.json(cart);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Add item to cart (Base Route Fix)
router.post('/', authMiddleware, async (req, res) => {
    try {
        const { productId, name, price, image, selectedSize, quantity } = req.body;

        let cart = await Cart.findOne({ userId: req.userId });
        if (!cart) {
            cart = new Cart({ userId: req.userId, items: [] }); // Fixed: item -> items
        }
        res.json(cart);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Add to item (Main Route)
router.post('/add', authMiddleware, async (req, res) => {
    try {
        const { productId, name, price, image, selectedSize, quantity } = req.body;

        let cart = await Cart.findOne({ userId: req.userId });
        if (!cart) {
            cart = new Cart({ userId: req.userId, items: [] }); // Fixed: item -> items
        }

        // Check if item already exists
        const existingIndex = cart.items.findIndex(
            item => item.productId.toString() === productId && item.selectedSize === selectedSize
        );

        if (existingIndex > -1) {
            cart.items[existingIndex].quantity += quantity; // Fixed: item -> items
        } else {
            // Image yahan bilkul sahi push ho rahi hai database mein
            cart.items.push({ productId, name, price, image, selectedSize, quantity });
        }

        await cart.save();
        res.json(cart);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update quantity
router.put('/update', authMiddleware, async (req, res) => {
    try {
        const { productId, selectedSize, quantity } = req.body;
        const cart = await Cart.findOne({ userId: req.userId });
        if (!cart) return res.status(404).json({ msg: 'Cart not found' });

        const item = cart.items.find( // Fixed: item -> items
            item => item.productId.toString() === productId && item.selectedSize === selectedSize
        );
        if (!item) return res.status(400).json({ msg: 'Item not found' });

        item.quantity = quantity;
        await cart.save();
        res.json(cart);
    } catch (error) {
        res.status(500).json({ error: error.message }); // Fixed: mesage -> error
    }
});

// Remove item from cart
router.delete('/remove', authMiddleware, async (req, res) => {
    try {
        const { productId, selectedSize } = req.body;

        const cart = await Cart.findOne({ userId: req.userId });
        if (!cart) return res.status(404).json({ msg: 'Cart not found' });

        cart.items = cart.items.filter(
            item => !(item.productId.toString() === productId && item.selectedSize === selectedSize)
        );
        await cart.save();
        res.json(cart);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Clear cart after order
router.delete('/clear', authMiddleware, async (req, res) => {
    try {
        const cart = await Cart.findOne({ userId: req.userId });
        if (!cart) {
            return res.json({ msg: 'Cart already empty' });
        }
        cart.items = [];
        await cart.save();
        res.json({ msg: 'Cart cleared successfully', cart });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
