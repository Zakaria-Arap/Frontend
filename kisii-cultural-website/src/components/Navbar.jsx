
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>Kisii County Cultural Department</h2>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/events">Events</Link>
        <Link to="/gallery">Gallery</Link>
        <Link to="/registration">Registration</Link>
        <Link to="/about">About</Link>
      </div>
    </nav>
  );
}
