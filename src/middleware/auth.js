const jwt = require('jsonwebtoken');

const authMiddleware=(req,res, next)=>{

    // token get karo (header sy)

    const token = req.header('x-auth-token');

    // agr token nai hai tw error

    if(!token){
        return res.status(401).json({msg:"No token, authorization denied"})
    }

    try{
        // token verify karna

        const decoded =  jwt.verify(token,process.env.JWT_SECRET);
        req.userId = decoded.userId; // user ID request mai add kr do
        next(); // agle route handler per chalao

    }catch(error){
        res.status(401).json({msg:'Token is not valid'})
    }
};

module.exports = authMiddleware;