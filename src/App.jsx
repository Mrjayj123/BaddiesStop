import {useState} from 'react'
import { products } from './product.js'
import './App.css'


function App(){
  const [cart, setCart] = useState([]);
  const totalAmount = cart.reduce((total, product) => total+product.price, 0);
  return (
    <div className = 'App'>
        <h1>Baddie's Stop</h1>
        <div className = 'Product-list'>
           {products.map((product) => (
            <div key={product.id}  className = 'Product-card'>
              <img src={product.image} alt={product.name} width='200px' />
              <h3>{product.name}</h3>
              <p>${product.price}</p>
              <button onClick={() => setCart([...cart, product])}>Add to cart</button>
            </div>
          ))}
        </div>
        {/* 1. The Condition: Only show this if cart.length is greater than 0 */}
{cart.length > 0 && (
  <section className="shopping-bag" style={{ marginTop: '50px', padding: '20px', borderTop: '2px solid black' }}>
    <h2>Your Shopping Bag 🛍️</h2>
    
    <ul>
      {/* 2. The Map: We loop through the 'cart' array just like we did with products */}
      {cart.map((item, index) => (
        <li key={index} style={{ marginBottom: '10px', listStyle: 'none' }}>
          {item.name} — <strong>${item.price}</strong>
        </li>
      ))}
    </ul>

    {/* 3. The Summary: Showing the final count and price */}
    <div className="bag-summary" style={{ fontWeight: 'bold', fontSize: '20px' }}>
      <p>Total Items: {cart.length}</p>
      <p>Grand Total: ${totalAmount}</p>
    </div>

    {/* 4. The Reset: A button to dump the bag (Clear State) */}
    <button 
      onClick={() => setCart([])} 
      style={{ backgroundColor: 'red', color: 'white', padding: '10px', cursor: 'pointer' }}
    >
      Empty Bag
    </button>
  </section>
)}
 <p> Items in cart: {cart.length}</p>
 </div>
  )
}
export default App;
