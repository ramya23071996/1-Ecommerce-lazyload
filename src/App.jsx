import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import "./styles.css";

const ProductDetails = lazy(() => import("./components/ProductDetails"));
const Reviews = lazy(() => import("./components/Reviews"));
const Suggestions = lazy(() => import("./components/Suggestions"));

export default function App() {
  return (
    <Router>
      <nav className="navbar">
        <NavLink to="/" end className={({ isActive }) => isActive ? "active" : ""}>Product Details</NavLink>
        <NavLink to="/reviews" className={({ isActive }) => isActive ? "active" : ""}>Reviews</NavLink>
        <NavLink to="/suggestions" className={({ isActive }) => isActive ? "active" : ""}>Suggestions</NavLink>
      </nav>
      <div className="container">
        <Suspense fallback={<p>Loading...</p>}>
          <Routes>
            <Route path="/" element={<ProductDetails />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/suggestions" element={<Suggestions />} />
          </Routes>
        </Suspense>
      </div>
    </Router>
  );
}
