const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    userId:{type:mongoose.Schema.Types.ObjectId, ref: 'User', required: true},
    items:[
        {
            productId:{type:mongoose.Schema.Types.ObjectId, ref:'Product'},
            name:String,
            price:Number,
            image:String,
            quantity:Number,
            selectedSize:String,
            

        }
    ],
    total:{
        type:Number,
        required:true,
    },
    address:{
        name:String,
        street:String,
        city:String,
        pincode:String,

    },
    paymentMethod:{type:String, default:'COD'},
    status:{type:String,default:'Processing'},
    createdAt:{type:Date,default:Date.now}
});

module.exports = mongoose.model('Order', orderSchema)