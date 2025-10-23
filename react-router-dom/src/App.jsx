import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Product from "./pages/Product";
import NotFound from "./pages/NotFound";

export default function App() {
  const activeStyle = { fontWeight: "700", textDecoration: "underline" };

  return (
    <Router>
      <header style={{ padding: 12, background: "#f2f2f2" }}>
        <nav style={{ display: "flex", gap: 16 }}>
          <NavLink to="/" end style={({ isActive }) => (isActive ? activeStyle : undefined)}>Home</NavLink>
          <NavLink to="/about" style={({ isActive }) => (isActive ? activeStyle : undefined)}>About</NavLink>
          <NavLink to="/contact" style={({ isActive }) => (isActive ? activeStyle : undefined)}>Contact</NavLink>
          <NavLink to="/product/123" style={({ isActive }) => (isActive ? activeStyle : undefined)}>Sample Product</NavLink>
        </nav>
      </header>

      <main style={{ padding: 20 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </Router>
  );
}
