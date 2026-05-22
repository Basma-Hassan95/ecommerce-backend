const mongoose = require('mongoose');
// Model ko 'Product' (Capital P) ke naam se import karein
const Product = require('./src/models/Product'); 
require('dotenv').config();

const productsData = [
    {
        name:"iphone 15 Pro",
        price:999,
        rating:4.8,
        image:"https://images.unsplash.com/photo-1703434123142-1b41a1b1055b?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        category:"Phones",
        description:"Latest Apple iPhone with A17 Pro chip, 48MP camera, and titanium design."
    },
    {
        name: "Samsung Galaxy S24",
        price: 899,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1705585175110-d25f92c183aa?q=80&w=432&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        category: "Phones",
        description: "AI powered Android flagship with Galaxy AI features."
    },
    {
        name: "Apple Watch Series 9",
        price: 499,
        rating: 4.9,
        image: "https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg",
        category: "Watches",
        description: "Smartwatch with health features, always-on display."
    },
    {
         name: "Google Pixel 8",
         price: 799,
         rating: 4.6,
         image: "https://images.unsplash.com/photo-1697355360151-2866de32ad4d?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
         category: "Phones",
         description: "Pure Android experience with amazing camera."
    },
    {
          name: "OnePlus 12",
          price: 749,
          rating: 4.7,
          image: "https://images.unsplash.com/photo-1614796740292-50ae67262ff0?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8b25lcGx1c3xlbnwwfHwwfHx8MA%3D%3D",
          category: "Phones",
          description: "Fast and smooth with Snapdragon 8 Gen 3."
    },
    {
         name: "Samsung Galaxy Watch 6",
         price: 349,
         rating: 4.5,
         image: "https://images.pexels.com/photos/267394/pexels-photo-267394.jpeg",
         category: "Watches",
         description: "Fitness tracker with advanced sleep coaching."
    },
    {
         name: "iPhone 15 Plus",
         price: 1099,
         rating: 4.8,
         image: "https://images.unsplash.com/photo-1704380895316-caa2e4d68a7e?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
         category: "Phones",
         description: "Bigger screen, longer battery life."
    },
    {
         name: "Xiaomi 14",
         price: 699,
         rating: 4.5,
         image: "https://images.unsplash.com/photo-1706669923923-e8ff18cd3310?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
         category: "Phones",
         description: "Compact flagship with Leica camera."
    }
];

mongoose.connect(process.env.MONGO_URI)
   .then(async () => {
     console.log("Connected to MongoDB");

     // Purana data delete karein
     await Product.deleteMany(); 
     console.log("Old products deleted");

     // Naya data insert karein
     await Product.insertMany(productsData); 
     console.log(`${productsData.length} products added to database`);

     process.exit(0);
   })
   .catch(err => {
     console.error('Connection Error:', err.message);
     process.exit(1);
   });
