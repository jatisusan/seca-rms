import { Link } from "react-router"

const Navbar = () => {
  return (
    <div className="navbar">
        <h2>Logo</h2>

        <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/register">Register</Link></li>
            <li><Link to="/menu">Menu</Link></li>
            <li><Link to="/forgot-psd">Forgot Password</Link></li>
        </ul>
    </div>
  )
}

export default Navbar