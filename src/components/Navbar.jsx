import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "15px", background: "#4b1d87" }}>
      <Link to="/" style={{ marginRight: "20px", color: "white" }}>Home</Link>
      <Link to="/book" style={{ marginRight: "20px", color: "white" }}>Book Seat</Link>
      <Link to="/mybooking" style={{ marginRight: "20px", color: "white" }}>My Booking</Link>
      <Link to="/admin" style={{ color: "white" }}>Admin</Link>
    </nav>
  );
}

export default Navbar;