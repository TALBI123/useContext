import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Products from "./components/Products";
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home  />} />
      <Route path="/about" element={<About />} />
      <Route path="/products" element={<Products />} />
      <Route path="*" element={<div>Not found</div>} />
    </Routes>
  );
}
