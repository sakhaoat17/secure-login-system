import "./navBar.css";
import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <h3 className="logo">🔐 SecureAuth</h3>

      <ul className="nav-links">
        <li>
          <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
            Home
          </Link>
        </li>
        <li>
          <Link to="/insecure" className={location.pathname === '/insecure' ? 'active' : ''}>
            Insecure Login
          </Link>
        </li>
        <li>
          <Link to="/register" className={location.pathname === '/register' ? 'active' : ''}>
            Register
          </Link>
        </li>
        <li>
          <Link to="/secure" className={location.pathname === '/secure' ? 'active' : ''}>
            Secure Login
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar