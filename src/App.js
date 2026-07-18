import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Cart from './pages/Cart';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState } from 'react';

function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState(""); 
  return (
     <BrowserRouter>
       <Navbar cart={cart} search={search} setSearch={setSearch} />

      <Routes>
        <Route path="/" element={<Home cart={cart} setCart={setCart} search={search} />} />       
        <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
