import { Link } from "react-router-dom";
import "../styles/layout.css";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://tse1.mm.bing.net/th/id/OIP.nXsC828hGvCb2Z5zNH0KLwHaEK?pid=Api')",
        backgroundSize: "cover",
      }}
    >
      <header className="header">
        <h1>BLOOMING FLOWERS MART</h1>

        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/login">Login</Link>
          <Link to="/signup">Sign Up</Link>
        </nav>
      </header>

      <div className="container">{children}</div>

      <footer className="footer">
        © 2026 Blooming Flowers Mart
      </footer>
    </div>
  );
}