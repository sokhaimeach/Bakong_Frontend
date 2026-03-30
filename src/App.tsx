import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AdminLayout from './layouts/AdminLayout'
import Product from './pages/Product'
import AddToCart from './pages/AddToCart'
import CartProvider from './context/CartContext'

function App() {

  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<AdminLayout />} >
            <Route index element={<Product />} />
            <Route path='cart' element={<AddToCart />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </CartProvider>
  )
}

export default App
