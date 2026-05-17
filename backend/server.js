const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

require('dotenv').config();

const Product = require('./models/Product');

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('MongoDB Connected'))
.catch(err => console.log(err));


// GET PRODUCTS
app.get('/products', async (req, res) => {

  const products = await Product.find();

  res.json(products);

});


// ADD PRODUCT
app.post('/products', async (req, res) => {

  let image = '';

  if(req.body.category === 'Shoes') {

    image =
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff';

  }

  else if(req.body.category === 'Mobile') {

    image =
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9';

  }

  else if(req.body.category === 'Laptop') {

    image =
    'https://images.unsplash.com/photo-1496181133206-80ce9b88a853';

  }

  else if(req.body.category === 'Headphones') {

    image =
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e';

  }

  else {

    image =
    'https://via.placeholder.com/250';

  }

  const product = new Product({
    name: req.body.name,
    price: req.body.price,
    category: req.body.category,
    image
  });

  await product.save();

  res.json(product);

});


// UPDATE PRODUCT
app.put('/products/:id', async (req, res) => {

  let image = '';

  if(req.body.category === 'Shoes') {

    image =
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff';

  }

  else if(req.body.category === 'Mobile') {

    image =
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9';

  }

  else if(req.body.category === 'Laptop') {

    image =
    'https://images.unsplash.com/photo-1496181133206-80ce9b88a853';

  }

  else if(req.body.category === 'Headphones') {

    image =
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e';

  }

  else {

    image =
    'https://via.placeholder.com/250';

  }

  const updatedProduct = await Product.findByIdAndUpdate(
    req.params.id,
    {
      name: req.body.name,
      price: req.body.price,
      category: req.body.category,
      image
    },
    { new: true }
  );

  res.json(updatedProduct);

});


// DELETE PRODUCT
app.delete('/products/:id', async (req, res) => {

  await Product.findByIdAndDelete(req.params.id);

  res.json({
    message: 'Product Deleted'
  });

});


app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});