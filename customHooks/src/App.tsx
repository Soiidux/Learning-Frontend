import { useState } from 'react'
import { useCart } from './hooks/useCart.ts'
import {products} from './data/products.js'
import type { Product } from './types.ts'
import ProductCard from './components/ProductCard.tsx';
import Cart from './components/Cart.tsx';
import CartItem from './components/Cart.tsx';

import './App.css'
function App() {
  const { cart, addToCart, removeFromCart, updateQuantity, total } = useCart();

  return (
    <>
      <div className='app'>
        <header>
          <h1>Shopping Cart</h1>
        </header>
        <main className='products'>
          <section>
            {products.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart} />
            ))}
          </section>
          <Cart cart={cart} onUpdateQuantity={updateQuantity} onRemove={removeFromCart} total={total} />
          
        </main>
      </div>
    </>
  )
}

export default App
