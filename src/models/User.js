const mongoose = require("mongoose");
const bcrypt = require('bcryptjs')

const UserSchema = new mongoose.Schema({
   name:{
     type:String,
    required:true,
   },
   email:{
    type:String,
    required:true,
    unique:true,
   },
   password:{
    type:String,
    required:true,
   },
   avatar:{
    type:String,
    default: '',
   },
   createdAt:{
    type:Date,
    default: Date.now
   }

});


UserSchema.pre('save', async function(next){
    if(!this.isModified('password')) 
        return next(); // agar password already hash hai tw kuch mat karo

    this.password = await bcrypt.hash(this.password,10) // password ko hash kardu
    
})

module.exports = mongoose.model('User', UserSchema)