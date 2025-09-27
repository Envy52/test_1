import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import HomePage from "./pages/HomePage.jsx";
import AquaboxShop from "./pages/AquaboxShop.jsx";
import ProductPage from "./pages/ProductPage.jsx";
import CareerPage from "./pages/CareerPage.jsx";
import JobDetailPage from "./pages/JobDetailPage.jsx";
import BlogPage from "./pages/BlogPage.jsx";
import "./i18n.js";
import ScrollToTop from "./components/ScrollToTop.jsx";
import { CartProvider } from "./contexts/CartContext.jsx";
import CartPage from "./pages/CartPage.jsx"; 
import Login from "./pages/Login.jsx"; 

// 1. Импортируйте компонент Register
// (Убедитесь, что путь к файлу верный, например "./pages/Register.jsx")
import Register from "./pages/Register.jsx";

function App() {
  return (
    <CartProvider>
      <Router>
        <ScrollToTop />
        <Routes>
          {/* Маршруты с общим Layout (шапка, подвал) */}
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="shop" element={<AquaboxShop />} />
            <Route path="product" element={<ProductPage />} />
            <Route path="product/:id" element={<ProductPage />} />
            <Route path="career" element={<CareerPage />} />
            <Route path="career/:jobId" element={<JobDetailPage />} />
            <Route path="blog" element={<BlogPage />} />
            <Route path="blog/:postId" element={<BlogPage />} />
            <Route path="cart" element={<CartPage />} />
          </Route>

          {/* Отдельные маршруты для страниц без Layout */}
          <Route path="/login" element={<Login />} />
          
          {/* 2. Добавьте новый маршрут для страницы регистрации */}
          <Route path="/register" element={<Register />} />

        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;