import "./Navbar.css";
import { FaStore, FaHome, FaInfoCircle } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg custom-nav">
      <div className="container-fluid">

        <a className="navbar-brand text-white" href="/">
          <FaStore /> Product Store
        </a>

        <div className="ms-auto d-flex gap-4">

          <a href="/" className="nav-link text-white">
            <FaHome /> Home
          </a>

          <a href="/" className="nav-link text-white active-link">
            Products
          </a>

          <a href="/" className="nav-link text-white">
            <FaInfoCircle /> About
          </a>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;