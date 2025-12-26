import { BrowserRouter, Routes, Route } from "react-router-dom";
import HeaderLayout from "./layout/HeaderLayout.jsx";
import Home from "./Screen/Home/Home.jsx";
import Products from "./Screen/Products/products.jsx";

function App() {
  return (
    <Routes>

      <Route element={<HeaderLayout/>}>
        <Route path="/" element={<Home/>} />
        <Route path="/products" element={<Products/>} />
        <Route path="/cart" element={<h1>Cart PGAE</h1>} />
        <Route path="/wishlist" element={<h1>Wishlist PGAE</h1>} />
      </Route>
       
    </Routes>
  );
}

export default App;
