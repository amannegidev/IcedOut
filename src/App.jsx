import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Products from "./Pages/Products";
import ProductDetails from "./Pages/ProductDetails";
import About from "./Pages/About";
import Navbar from "./Components/Navbar/Navbar";
import Footer from "./Components/Footer/Footer";


const App =() => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<div className="p-6 mt-16"><h1 className="text-3xl font-bold">Contact Us</h1><p className="mt-4">Get in touch with us for any inquiries</p></div>} />
        <Route path="/login" element={<div className="p-6 mt-16"><h1 className="text-3xl font-bold">Login / Signup</h1><p className="mt-4">Authentication page coming soon</p></div>} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;

