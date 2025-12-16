import React from 'react'
import { Route, Routes } from 'react-router'
import Home from './pages/HomePage'
import CartPage from './pages/CartPage'
import CheckoutPage from './pages/CheckoutPage'
import NotFoundPage from './pages/NotFoundPage'
import ProductPage from './pages/ProductPage'
import ProductsPage from './pages/ProductsPage'
import Login from './pages/LoginPage'
import Header from './components/layout/Header'

function App() {
  return (
    <>
      <Header/>
      <Routes>
        <Route index element={<Home/>}/>
        <Route path="cart" element={<CartPage/>}/>
        <Route path="checkout" element={<CheckoutPage/>}/>
        <Route path="notfound" element={<NotFoundPage/>}/>
        <Route path="product" element={<ProductPage/>}/>
        <Route path="products" element={<ProductsPage/>}/>
        <Route path="login" element={<Login/>}/>
        
      </Routes>
     
    </>
  )
}

export default App