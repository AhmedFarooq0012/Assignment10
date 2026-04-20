const express = require('express');
const app = express();
const productRoutes = require('./src/routes/productRoutes');

app.use(express.json()); // Added parentheses

// Use app.use to mount the router
app.use('/api', productRoutes); 

app.listen(3000, () => {
    console.log("Your app is running on port 3000");
});
