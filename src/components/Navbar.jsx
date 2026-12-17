import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <header className="header">
      <Link to="/" className="logo">MyProject</Link>

      <ul className="nav">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/services">Services</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </header>
  )
}

export default Navbar
