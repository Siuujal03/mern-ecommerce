import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {

  const [products, setProducts] = useState([]);

  const [cart, setCart] = useState([]);

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Shoes');

  const [editId, setEditId] = useState(null);

  const API = 'http://localhost:5000/products';

  const fetchProducts = async () => {

    const res = await axios.get(API);

    setProducts(res.data);

  };

  useEffect(() => {
    fetchProducts();
  }, []);


  // SAVE PRODUCT
  const saveProduct = async () => {

    if(!name || !price || !category) {
      alert('All fields required');
      return;
    }

    const productData = {
      name,
      price,
      category
    };

    // UPDATE
    if(editId) {

      await axios.put(`${API}/${editId}`, productData);

      setEditId(null);

    }

    // CREATE
    else {

      await axios.post(API, productData);

    }

    setName('');
    setPrice('');
    setCategory('Shoes');

    fetchProducts();

  };


  // DELETE PRODUCT
  const deleteProduct = async (id) => {

    await axios.delete(`${API}/${id}`);

    fetchProducts();

  };


  // EDIT PRODUCT
  const editProduct = (product) => {

    setName(product.name);
    setPrice(product.price);
    setCategory(product.category);

    setEditId(product._id);

  };


  // ADD TO CART
  const addToCart = (product) => {

    setCart([...cart, product]);

  };


  // REMOVE FROM CART
  const removeFromCart = (index) => {

    const updatedCart = [...cart];

    updatedCart.splice(index, 1);

    setCart(updatedCart);

  };


  // TOTAL PRICE
  const totalPrice = cart.reduce(
    (total, item) => total + Number(item.price),
    0
  );


  return (

    <div>

      <div className='navbar'>

        <h1>ShopEase</h1>

        <div className='nav-links'>

          <span>Home</span>
          <span>Products</span>
          <span>Cart ({cart.length})</span>

        </div>

      </div>


      <div className='hero'>

        <h2>Latest Electronics Collection</h2>

        <p>Best Deals Available Today</p>

      </div>


      <div className='admin-panel'>

        <h2>Manage Products</h2>

        <div className='form'>

          <input
            type='text'
            placeholder='Product Name'
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type='number'
            placeholder='Price'
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>Shoes</option>
            <option>Mobile</option>
            <option>Laptop</option>
            <option>Headphones</option>
          </select>

          <button onClick={saveProduct}>

            {
              editId
              ? 'Update Product'
              : 'Add Product'
            }

          </button>

        </div>

      </div>


      <div className='main-layout'>

        <div className='products-section'>

          <h2>Products</h2>

          <div className='products-grid'>

            {
              products.map(product => (

                <div className='product-card' key={product._id}>

                  <img
                    src={product.image}
                    alt='product'
                  />

                  <h3>{product.name}</h3>

                  <p>{product.category}</p>

                  <h2>₹{product.price}</h2>

                  <div className='buttons'>

                    <button
                      onClick={() => addToCart(product)}
                    >
                      Add To Cart
                    </button>

                    <button
                      onClick={() => editProduct(product)}
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteProduct(product._id)}
                    >
                      Delete
                    </button>

                  </div>

                </div>

              ))
            }

          </div>

        </div>


        <div className='cart-section'>

          <h2>Shopping Cart</h2>

          {
            cart.map((item, index) => (

              <div className='cart-item' key={index}>

                <h4>{item.name}</h4>

                <p>₹{item.price}</p>

                <button
                  onClick={() => removeFromCart(index)}
                >
                  Remove
                </button>

              </div>

            ))
          }

          <h3>Total: ₹{totalPrice}</h3>

        </div>

      </div>

    </div>
  );
}

export default App;