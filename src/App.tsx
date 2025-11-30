// import { useProductsQuery } from './hooks/useProductsQuery'
import { Routes, Route, Link } from "react-router-dom"
import ProductsPage from "./pages/ProductsPage"
import ProductDetailPage from "./pages/ProductDetailPage"
import CategoriesPage from "./pages/CategoriesPage"
import './App.css'

function App() {

  return (
    <div style={{ padding: "1.5rem" }}>
      <nav style={{ marginBottom: "1rem" }}>
        <Link to="/products" style={{ marginRight: "1rem" }}>Products</Link>
        <Link to="/products/categories">Categories</Link>

        <Routes>
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:id" element={<ProductDetailPage />} />
          <Route path="/products/categories" element={<CategoriesPage />} />
        </Routes>
      </nav>
    </div>
  );
}

export default App
