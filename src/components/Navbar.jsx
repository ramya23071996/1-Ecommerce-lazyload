import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" end className={({ isActive }) => isActive ? "active" : ""}>Product Details</NavLink>
      <NavLink to="/reviews" className={({ isActive }) => isActive ? "active" : ""}>Reviews</NavLink>
      <NavLink to="/suggestions" className={({ isActive }) => isActive ? "active" : ""}>Suggestions</NavLink>
    </nav>
  );
}
